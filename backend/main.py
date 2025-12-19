import os
import sys
import traceback
from pathlib import Path
from contextlib import asynccontextmanager
from datetime import datetime, timedelta
from google import genai

import uuid
import numpy as np
import pandas as pd

from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    status,
    Header,
    UploadFile,
    File,
    Form,
)
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from google.auth.transport import requests
from google.oauth2 import id_token
from dotenv import load_dotenv
import jwt

from database import engine, Base, get_db, async_session_maker
from models import User

print("\n" + "=" * 70)
print("🚀 INFOSHARE BACKEND STARTUP")
print("=" * 70)

BACKEND_DIR = Path(__file__).resolve().parent
ENV_FILE = BACKEND_DIR / ".env"

print(f"📁 Backend directory: {BACKEND_DIR}")
print(f"🔍 Looking for .env at: {ENV_FILE}")
print(f"✅ .env file exists: {ENV_FILE.exists()}")

if ENV_FILE.exists():
    print("📖 Reading .env file...")
    with open(ENV_FILE, "r") as f:
        content = f.read()
        print("📄 .env content preview:")
        for line in content.split("\n")[:5]:
            if line.strip() and not line.startswith("#"):
                print(f"   ✓ {line[:50]}...")

load_dotenv(dotenv_path=str(ENV_FILE), override=True)

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID")
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
SECRET_KEY = os.getenv("SECRET_KEY", "infoshare-dev-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_DAYS = 7
PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
PINECONE_INDEX_NAME = os.getenv("PINECONE_INDEX_NAME", "hib-insurance-index")
OPENROUTER_KEY = os.getenv("OPENROUTER_KEY")

print(f"\n📋 API Keys Check:")
print(f"   OPENROUTER_KEY: {OPENROUTER_KEY[:30] + '...' if OPENROUTER_KEY else '❌ NOT FOUND'}")
print(f"   PINECONE_API_KEY: {PINECONE_API_KEY[:30] + '...' if PINECONE_API_KEY else '❌ NOT FOUND'}")

print("\n🔑 Environment Variables:")
print(f"   GOOGLE_CLIENT_ID: {GOOGLE_CLIENT_ID[:40] + '...' if GOOGLE_CLIENT_ID else '❌ NOT FOUND'}")
print(f"   GOOGLE_API_KEY: {GOOGLE_API_KEY[:30] + '...' if GOOGLE_API_KEY else '❌ NOT FOUND'}")
print(f"   SECRET_KEY length: {len(SECRET_KEY)} ({'✅ OK' if len(SECRET_KEY) >= 20 else '⚠️ TOO SHORT'})")
print(f"   PINECONE_INDEX_NAME: {PINECONE_INDEX_NAME}")

if not GOOGLE_CLIENT_ID:
    print("\n❌ CRITICAL ERROR: GOOGLE_CLIENT_ID is missing!")
    sys.exit(1)

if GOOGLE_API_KEY:
    os.environ["GOOGLE_API_KEY"] = GOOGLE_API_KEY

print("\n✅ Configuration loaded successfully!")
print("=" * 70 + "\n")

# ---------- RAG imports ----------
try:
    from pinecone import Pinecone
    from google import genai
    from google.genai import types as genai_types

    RAG_AVAILABLE = True
    print("✅ RAG dependencies loaded successfully")
except ImportError as e:
    RAG_AVAILABLE = False
    print(f"⚠️ RAG dependencies not installed: {e}")

DOC_PATH = BACKEND_DIR / "data"
print(f"\n📁 Data directory configuration:")
print(f"   Path: {DOC_PATH}")
print(f"   Exists: {DOC_PATH.exists()}")
DOC_PATH.mkdir(parents=True, exist_ok=True)
print("   ✅ Data directory ready")

llm = None
embed_client = None
pinecone_index = None
pc = None
PINECONE_BATCH_SIZE = 96

# ---------- JWT helpers ----------
def create_access_token(email: str, expires_delta: timedelta | None = None) -> str:
    if expires_delta is None:
        expires_delta = timedelta(days=ACCESS_TOKEN_EXPIRE_DAYS)

    to_encode = {
        "sub": email,
        "exp": datetime.utcnow() + expires_delta,
        "iat": datetime.utcnow(),
    }
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    print(f"🎫 JWT token created for {email}: {encoded_jwt[:30]}...")
    return encoded_jwt


async def get_current_user(authorization: str = Header(None)) -> str:
    if not authorization:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing authorization header",
        )

    try:
        parts = authorization.split()
        if len(parts) != 2:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authorization header format",
            )

        scheme, token = parts
        if scheme.lower() != "bearer":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication scheme",
            )

        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str | None = payload.get("sub")

        if email is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token payload",
            )

        print(f"✅ JWT validated for: {email}")
        return email

    except jwt.ExpiredSignatureError:
        print("❌ Token expired")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired"
        )
    except jwt.InvalidTokenError as e:
        print(f"❌ Invalid token: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid token: {str(e)}",
        )

# ---------- LIFESPAN ----------
@asynccontextmanager
async def lifespan(app: FastAPI):
    global pinecone_index, pc, embed_client

    print("\n" + "=" * 70)
    print("🚀 APPLICATION STARTUP")
    print("=" * 70)

    # DB
    try:
        print("📊 Creating database tables...")
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        print("✅ Database tables created successfully!")
    except Exception as e:
        print(f"❌ Database initialization error: {e}")
        traceback.print_exc()

    # RAG
    try:
        print("\n📊 Initializing Pinecone connection for RAG queries...")

        if not PINECONE_API_KEY or PINECONE_API_KEY == "YOUR_DUMMY_API_KEY":
            raise ValueError("❌ PINECONE_API_KEY not found or is dummy value.")

        print(f"✅ PINECONE_API_KEY loaded: {PINECONE_API_KEY[:30]}...")

        if not GOOGLE_API_KEY:
            raise ValueError("❌ GOOGLE_API_KEY not found for embeddings.")

        embed_client = genai.Client(api_key=GOOGLE_API_KEY)
        print("✅ Google GenAI embedding client initialized")

        pc = Pinecone(api_key=PINECONE_API_KEY)
        print("✅ Pinecone client initialized")

        index_name = PINECONE_INDEX_NAME
        if not pc.has_index(index_name):
            print(f"⚠️ WARNING: Index '{index_name}' not found!")
            print("   Run: python create_embeddings.py")
            pinecone_index = None
        else:
            pinecone_index = pc.Index(index_name)
            stats = pinecone_index.describe_index_stats()
            dim = stats.get("dimension")
            print(f"✅ Connected to index: {index_name}")
            print(f"   Index dimension: {dim}")
            print("✅ RAG system ready for queries")

    except Exception as e:
        print(f"❌ Pinecone initialization error: {type(e).__name__}: {e}")
        traceback.print_exc()
        pinecone_index = None
        pc = None
        embed_client = None

    print("=" * 70 + "\n")

    try:
        yield
    finally:
        print("\n🛑 APPLICATION SHUTDOWN")
        print("=" * 70)

# ---------- FastAPI app ----------
app = FastAPI(
    title="InfoShare - RAG API with Google Auth",
    description="Insurance chatbot with RAG and Google OAuth",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# ---------- Pydantic models ----------
class GoogleLoginRequest(BaseModel):
    id_token: str


class UpdateProfileRequest(BaseModel):
    display_name: str
    bio: str = ""


class QueryRequest(BaseModel):
    query: str


class QueryResponse(BaseModel):
    answer: str


class RAGStatusResponse(BaseModel):
    status: str
    pinecone_connected: bool
    llm_initialized: bool
    message: str

# ---------- Health / status ----------
@app.get("/")
def health_check():
    return {
        "status": "ok",
        "service": "InfoShare Backend",
        "rag_available": RAG_AVAILABLE,
        "rag_ready": pinecone_index is not None and embed_client is not None,
        "pinecone_connected": pc is not None,
        "database": "sqlite3",
        "data_directory": str(DOC_PATH),
        "data_directory_exists": DOC_PATH.exists(),
    }


@app.get("/rag/status")
async def rag_status():
    return {
        "status": "ready" if pinecone_index else "not_ready",
        "pinecone_connected": pinecone_index is not None,
        "llm_initialized": embed_client is not None,
        "message": "RAG system is ready for queries"
        if pinecone_index
        else "Run 'python create_embeddings.py' to load data",
    }

# ---------- Google Auth ----------
@app.post("/auth/google-login")
async def google_login(
    request: GoogleLoginRequest, db: AsyncSession = Depends(get_db)
):
    print("\n" + "=" * 60)
    print("🔐 GOOGLE LOGIN ENDPOINT CALLED")
    print("=" * 60)

    try:
        if not GOOGLE_CLIENT_ID:
            print("❌ GOOGLE_CLIENT_ID not configured")
            raise HTTPException(
                status_code=500, detail="GOOGLE_CLIENT_ID not configured on server"
            )

        print(f"✅ GOOGLE_CLIENT_ID loaded: {GOOGLE_CLIENT_ID[:30]}...")
        print(f"📨 Request received with token: {request.id_token[:50]}...")
        print("🔐 Verifying token with Google...")

        idinfo = id_token.verify_oauth2_token(
            request.id_token, requests.Request(), GOOGLE_CLIENT_ID
        )

        print("✅ Token verified successfully")

        email = idinfo.get("email")
        name = idinfo.get("name", "User")
        picture = idinfo.get("picture", "")
        google_id = idinfo.get("sub")

        if not email:
            print("❌ Email not found in token")
            raise HTTPException(status_code=400, detail="Email not found in token")

        print(f"👤 User: {email}, Name: {name}")

        stmt = select(User).where(User.email == email)
        result = await db.execute(stmt)
        user = result.scalar_one_or_none()

        is_new_user = False

        if not user:
            print(f"🆕 Creating new user: {email}")
            user = User(
                email=email,
                display_name=name,
                provider_id=google_id,
                picture=picture,
                bio="",
            )
            db.add(user)
            await db.commit()
            await db.refresh(user)
            is_new_user = True
            print(f"✅ User created successfully (ID: {user.id})")
        else:
            print(f"✅ User already exists: {email}")

        access_token = create_access_token(email)

        response_data = {
            "access_token": access_token,
            "token_type": "bearer",
            "email": email,
            "name": name,
            "picture": picture,
            "bio": user.bio if user else "",
            "is_new_user": is_new_user,
            "message": "Logged in successfully",
        }

        print(f"📤 Returning response: {response_data}")
        print("=" * 60 + "\n")
        return response_data

    except ValueError as e:
        print(f"❌ Token verification failed: {str(e)}")
        traceback.print_exc()
        print("=" * 60 + "\n")
        raise HTTPException(status_code=400, detail=f"Invalid token: {str(e)}")

    except HTTPException:
        print("=" * 60 + "\n")
        raise

    except Exception as e:
        print(f"❌ Authentication error: {str(e)}")
        print(f"❌ Exception type: {type(e).__name__}")
        traceback.print_exc()
        print("=" * 60 + "\n")
        raise HTTPException(
            status_code=500, detail=f"Authentication error: {str(e)}"
        )


@app.post("/auth/logout")
async def logout():
    return {"message": "Logged out successfully"}


@app.get("/auth/me")
async def get_current_user_info(user_email: str = Depends(get_current_user)):
    return {"email": user_email}


@app.get("/auth/profile")
async def get_profile(
    user_email: str = Depends(get_current_user), db: AsyncSession = Depends(get_db)
):
    try:
        stmt = select(User).where(User.email == user_email)
        result = await db.execute(stmt)
        user = result.scalar_one_or_none()

        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        return {
            "id": user.id,
            "email": user.email,
            "display_name": user.display_name,
            "picture": user.picture,
            "bio": user.bio,
            "created_at": user.created_at.isoformat() if user.created_at else None,
            "updated_at": user.updated_at.isoformat() if user.updated_at else None,
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Fetch failed: {str(e)}")


@app.put("/auth/profile")
async def update_profile(
    display_name: str = Form(...),
    bio: str = Form(default=""),
    picture: UploadFile = File(None),
    user_email: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    try:
        stmt = select(User).where(User.email == user_email)
        result = await db.execute(stmt)
        user = result.scalar_one_or_none()

        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        if not display_name or not display_name.strip():
            raise HTTPException(
                status_code=400, detail="Display name cannot be empty"
            )

        os.makedirs("uploads", exist_ok=True)

        picture_url = user.picture
        if picture:
            if not picture.content_type.startswith("image/"):
                raise HTTPException(status_code=400, detail="File must be an image")

            contents = await picture.read()
            if len(contents) > 5 * 1024 * 1024:
                raise HTTPException(status_code=400, detail="Image too large (max 5MB)")

            if user.picture and user.picture.startswith("/uploads/"):
                old_path = user.picture.lstrip("/")
                if os.path.exists(old_path):
                    os.remove(old_path)

            file_extension = picture.filename.split(".")[-1].lower()
            filename = f"profile_{user.id}.{file_extension}"
            filepath = f"uploads/{filename}"

            with open(filepath, "wb") as f:
                f.write(contents)

            picture_url = f"/uploads/{filename}"

        user.display_name = display_name.strip()
        user.bio = bio or ""
        user.picture = picture_url
        user.updated_at = datetime.utcnow()

        db.add(user)
        await db.commit()
        await db.refresh(user)

        return {
            "id": user.id,
            "email": user.email,
            "display_name": user.display_name,
            "picture": user.picture,
            "bio": user.bio,
            "created_at": user.created_at.isoformat() if user.created_at else None,
            "updated_at": user.updated_at.isoformat() if user.updated_at else None,
        }

    except HTTPException:
        raise
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=f"Update failed: {str(e)}")

# ---------- Embedding helper (1024-dim) ----------
def get_query_embedding_1024(text: str) -> list[float]:
    """
    Generate a 1024-dimensional embedding with text-embedding-004
    to match the Pinecone index dimension.
    """
    if not embed_client:
        raise RuntimeError("Embedding client not initialized")

    resp = embed_client.models.embed_content(
        model="text-embedding-004",
        contents=[{"parts": [{"text": text}]}],
        # Force 1024-dim output; your current call is defaulting to 768.
        output_dimensionality=1024,
    )
    return resp.embeddings[0].values

# ---------- RAG query ----------
@app.post("/rag/query/", response_model=QueryResponse)
async def process_rag_query(
    request: QueryRequest,
    user_email: str = Depends(get_current_user),
):
    if not pinecone_index or not embed_client:
        raise HTTPException(
            status_code=503,
            detail="RAG system not ready",
        )

    try:
        print(f"\n🔎 Query from {user_email}: {request.query[:80]}...")

        # 1. Get 1024-dim embedding
        query_embedding = get_query_embedding_1024(request.query)
        print(f"✅ Got embedding of dim {len(query_embedding)}")

        # 2. Pinecone query – vector length must equal index dimension (1024)
        res = pinecone_index.query(
            namespace="namespace1",
            vector=query_embedding,
            top_k=10,
            include_values=False,
            include_metadata=True,
        )

        matches = res.get("matches", [])
        print(f"✅ Pinecone returned {len(matches)} matches")

        if not matches:
            return QueryResponse(
                answer=(
                    "I don't have information about that yet. "
                    "Try asking about medicines, hospitals, labs, or insurance coverage."
                )
            )

        context_chunks = []
        for i, match in enumerate(matches[:5], 1):
            metadata = match.get("metadata") or {}
            text = metadata.get("text") or ""
            score = match.get("score", 0.0)
            if text.strip():
                context_chunks.append(f"[{i}] {text}")
                print(f"   [{i}] score={score:.3f}")

        if not context_chunks:
            return QueryResponse(
                answer="Database has limited information for this query."
            )

        answer_text = "Here is what I found:\n\n" + "\n\n".join(context_chunks)
        return QueryResponse(answer=answer_text)

    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ RAG error: {type(e).__name__}: {str(e)[:200]}")
        traceback.print_exc()
        return QueryResponse(answer="Error processing query on the server.")
