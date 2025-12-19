import axios from "axios";
import { useState, useEffect } from "react";
import "../style/edit-profile.css";

export default function EditProfile() {
    const [displayName, setDisplayName] = useState("");
    const [bio, setBio] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [currentPicture, setCurrentPicture] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetchingProfile, setFetchingProfile] = useState(true);

    // Fetch current profile on mount
    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            setFetchingProfile(true);
            const token = localStorage.getItem("access_token");

            if (!token) {
                console.error("❌ No token found!");
                setFetchingProfile(false);
                return;
            }

            const response = await axios.get(
                "http://localhost:8000/auth/profile",
                {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                }
            );

            console.log("✅ Profile fetched:", response.data);
            setDisplayName(response.data.display_name || "");
            setBio(response.data.bio || "");
            setCurrentPicture(response.data.picture || null);

        } catch (error) {
            console.error("❌ Error fetching profile:", error.response?.data || error.message);
            if (error.response?.status === 401) {
                alert("Session expired! Please login again.");
                localStorage.removeItem("access_token");
                window.location.href = "/login";
            }
        } finally {
            setFetchingProfile(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const fileSizeMB = (file.size / 1024 / 1024).toFixed(2);
            console.log("📸 File selected:", file.name, `(${fileSizeMB}MB)`);

            // Validate file type
            if (!file.type.startsWith("image/")) {
                alert("❌ Please select an image file (JPG, PNG, GIF, etc.)");
                return;
            }

            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert("❌ Image too large! Maximum 5MB allowed.");
                return;
            }

            setSelectedFile(file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result);
                console.log("✅ Preview generated");
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveFile = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        console.log("🗑️ File removed");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("📤 Updating profile...");

        try {
            setLoading(true);

            // ✅ Get token from localStorage
            const token = localStorage.getItem("access_token");

            if (!token) {
                console.error("❌ No token found! User not logged in.");
                alert("Please login first!");
                return;
            }

            console.log("🎫 Token found:", token.substring(0, 20) + "...");

            // Validate display name
            if (!displayName || !displayName.trim()) {
                alert("❌ Display name cannot be empty!");
                return;
            }

            // ✅ Create FormData (REQUIRED for multipart/form-data)
            const formData = new FormData();
            formData.append("display_name", displayName.trim());
            formData.append("bio", bio || "");

            // ✅ Add image if selected
            if (selectedFile) {
                formData.append("picture", selectedFile);
                console.log("📸 Image attached:", selectedFile.name);
            }

            // ✅ Make PUT request with Authorization header
            const response = await axios.put(
                "http://localhost:8000/auth/profile",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Authorization": `Bearer ${token}`  // ← ✅ KEY LINE!
                    }
                }
            );

            console.log("✅ Profile updated successfully:", response.data);
            alert("✅ Profile updated successfully!");

          // After successful upload, add this:
// When fetching profile picture:
if (response.data.picture) {
    const fullImageUrl = response.data.picture.startsWith('http')
        ? response.data.picture
        : `http://localhost:8000${response.data.picture}`;
    setCurrentPicture(fullImageUrl);
}



            // Clear selected file and preview
            setSelectedFile(null);
            setPreviewUrl(null);

        } catch (error) {
            console.error("❌ Update error:", error);

            // Handle specific errors
            if (error.response?.status === 401) {
                alert("❌ Unauthorized! Please login again.");
                localStorage.removeItem("access_token");
                window.location.href = "/login";
            } else if (error.response?.status === 400) {
                const detail = error.response.data.detail || "Invalid input";
                alert("❌ Validation error: " + detail);
            } else if (error.response?.status === 413) {
                alert("❌ File too large! Maximum 5MB allowed.");
            } else if (error.response?.status === 500) {
                alert("❌ Server error: " + (error.response.data.detail || "Unknown error"));
            } else {
                alert("❌ Error updating profile: " + (error.response?.data?.detail || error.message));
            }
        } finally {
            setLoading(false);
        }
    };

    if (fetchingProfile) {
        return <div className="edit-profile-container">⏳ Loading profile...</div>;
    }

    return (
        <div className="edit-profile-container">
            <h1>Edit Profile</h1>

            <form onSubmit={handleSubmit} className="edit-profile-form">
                {/* Profile Picture Section */}
                <div className="form-group">
                    <label className="form-label">Profile Picture</label>
                    <div className="edit-avatar-wrapper">
                        {/* Preview if new file selected */}
                        {previewUrl ? (
                            <div className="avatar-preview">
                                <img src={previewUrl} alt="Preview" className="avatar-image" />
                                <p className="preview-label">New Image Preview</p>
                            </div>
                        ) : currentPicture ? (
                            <div className="avatar-preview">
                                <img
                                    src={`http://localhost:8000${currentPicture}`}
                                    alt="Current"
                                    className="avatar-image"
                                />
                                <p className="preview-label">Current Picture</p>
                            </div>
                        ) : (
                            <div className="avatar-placeholder">
                                <p>No Picture</p>
                            </div>
                        )}

                        {/* File Input */}
                        <input
                            type="file"
                            id="picture-input"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="file-input-hidden"
                        />

                        {/* Upload Button */}
                        <label htmlFor="picture-input" className="upload-button">
                            📸 Change Picture
                        </label>

                        {/* Remove Button (if file selected) */}
                        {selectedFile && (
                            <button
                                type="button"
                                onClick={handleRemoveFile}
                                className="remove-button"
                            >
                                ✕ Remove
                            </button>
                        )}
                    </div>

                    {/* File Info */}
                    {selectedFile && (
                        <div className="file-info">
                            <p>✅ Selected: <strong>{selectedFile.name}</strong></p>
                            <p>Size: {(selectedFile.size / 1024 / 1024).toFixed(2)}MB</p>
                        </div>
                    )}

                    {/* Requirements */}
                    <p className="file-requirements">
                        📋 Max 5MB • JPG, PNG, GIF
                    </p>
                </div>

                {/* Display Name Section */}
                <div className="form-group">
                    <label htmlFor="display-name" className="form-label">
                        Display Name <span className="required">*</span>
                    </label>
                    <input
                        type="text"
                        id="display-name"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Enter your display name"
                        required
                        className="form-input"
                    />
                </div>

                {/* Bio Section */}
                <div className="form-group">
                    <label htmlFor="bio" className="form-label">
                        Bio
                    </label>
                    <textarea
                        id="bio"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us about yourself..."
                        rows="4"
                        className="form-textarea"
                    />
                    <p className="char-count">{bio.length} / 500 characters</p>
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                    <button
                        type="submit"
                        disabled={loading}
                        className="submit-button"
                    >
                        {loading ? "💾 Saving..." : "✅ Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
}