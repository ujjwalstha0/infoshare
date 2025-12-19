import os
import pandas as pd
from pathlib import Path
import chromadb

# Setup ChromaDB with new API
client = chromadb.PersistentClient(path="./chromaaaaaaaaaaa_db")

# Get or create collection
collection = client.get_or_create_collection(name="healthcare_data")

# Index all Excel files from data folder
data_dir = Path("./data")
document_id = 0
all_docs = []
all_ids = []
all_metadatas = []

for excel_file in data_dir.glob("*.xlsx"):
    print(f"Reading {excel_file.name}...")
    try:
        df = pd.read_excel(excel_file)
        print(f"  Found {len(df)} rows")
        
        for idx, row in df.iterrows():
            # Convert row to string
            doc_text = " ".join([f"{col}: {str(val)}" for col, val in row.items() if pd.notna(val)])
            
            all_docs.append(doc_text)
            all_ids.append(f"{excel_file.stem}_{document_id}")
            all_metadatas.append({"source": excel_file.name, "row": int(idx)})
            document_id += 1
            
        print(f" {excel_file.name} - {len(df)} rows processed")
    except Exception as e:
        print(f"  Error reading {excel_file.name}: {e}")

# Add all documents to collection
if all_docs:
    print(f"\nAdding {len(all_docs)} documents to ChromaDB...")
    collection.add(
        ids=all_ids,
        documents=all_docs,
        metadatas=all_metadatas
    )
    print(f" Total documents indexed: {len(all_docs)}")
else:
    print("  No documents found to index")

print(" Indexing complete!")
