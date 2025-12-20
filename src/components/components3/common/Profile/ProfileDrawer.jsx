import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  storage,
  ref,
  uploadBytes,
  getDownloadURL,
  db,
  doc,
  setDoc,
  auth,
} from "../../../../firebase";
import { updateProfile } from "firebase/auth";
import { useAuth } from "../../../../components/components3/contexts/AuthContext";
import "./ProfileDrawer.css";

const ProfileDrawer = ({ open, onClose }) => {
  const { user, profile, setProfile } = useAuth();

  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [file, setFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  // Reset form when drawer opens
  useEffect(() => {
    if (profile && open) {
      setDisplayName(profile.displayName || "USER");
      setPhone(profile.phone || "");
      setPhotoURL(profile.photoURL || "");
      setFile(null);
      setIsEditing(false);
      setSaveError("");
    }
  }, [profile, open]);

  const handleImageChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPhotoURL(URL.createObjectURL(selected));
    }
  };

  const handleSave = async () => {
    if (!user) {
      setSaveError("No user logged in");
      return;
    }

    if (!displayName.trim()) {
      setSaveError("Name is required");
      return;
    }

    setSaving(true);
    setSaveError("");
    let newPhotoURL = photoURL;

    try {
      console.log("🚀 Starting save process...");

      // 1. UPLOAD IMAGE (if file selected)
      if (file) {
        console.log("📸 Uploading image...");
        const fileRef = ref(storage, `profileImages/${user.uid}`);
        await uploadBytes(fileRef, file);
        newPhotoURL = await getDownloadURL(fileRef);
        console.log("✅ Image uploaded:", newPhotoURL);
      }

      // 2. SAVE TO FIRESTORE (SOURCE OF TRUTH)
      console.log("💾 Saving to Firestore...");
      await setDoc(
        doc(db, "users", user.uid),
        {
          email: user.email,
          displayName: displayName.trim(),
          phone: phone || "",
          photoURL: newPhotoURL,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
      console.log("✅ Firestore saved!");

      // 3. UPDATE AUTH PROFILE
      console.log("🔐 Updating Auth profile...");
      await updateProfile(auth.currentUser, {
        displayName: displayName.trim(),
        photoURL: newPhotoURL,
      });
      console.log("✅ Auth profile updated!");

      // 4. UPDATE LOCAL STATE & CACHE
      console.log("📱 Updating local state...");
      const updatedProfile = {
        displayName: displayName.trim(),
        phone: phone || "",
        photoURL: newPhotoURL,
      };

      setProfile(updatedProfile);

      // Sync cache
      const cacheKey = `profile_${user.uid}`;
      localStorage.setItem(cacheKey, JSON.stringify(updatedProfile));
      console.log("✅ Local cache updated!");

      // SUCCESS - Close drawer
      setIsEditing(false);
      setFile(null);
      onClose();
      
      console.log("🎉 SAVE COMPLETED SUCCESSFULLY!");

    } catch (error) {
      console.error("❌ Save failed:", error);
      setSaveError(`Save failed: ${error.message}`);
      
      // Clear cache on error
      const cacheKey = `profile_${user.uid}`;
      localStorage.removeItem(cacheKey);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFile(null);
    setSaveError("");
    if (profile) {
      setDisplayName(profile.displayName || "USER");
      setPhone(profile.phone || "");
      setPhotoURL(profile.photoURL || "https://cdn-icons-png.flaticon.com/512/847/847969.png");
    }
  };

  if (!user) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="profile-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="profile-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-bg" />

            <div className="drawer-content">
              {/* Header */}
              <div className="profile-header">
                <button className="close-btn" onClick={onClose}>
                  ✕
                </button>
                {isEditing ? (
                  <div className="edit-buttons">
                    <button 
                      className="save-btn" 
                      onClick={handleSave} 
                      disabled={saving}
                    >
                      {saving ? "Saving..." : "Save"}
                    </button>
                    <button 
                      className="cancel-btn" 
                      onClick={handleCancel}
                      disabled={saving}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button className="edit-btn" onClick={() => setIsEditing(true)}>
                    Edit Profile
                  </button>
                )}
              </div>

              {/* Avatar Upload */}
              <div className="profile-avatar-wrap">
                <label className={`avatar-upload ${!isEditing ? "disabled" : ""}`}>
                  <img
                    src={photoURL || "https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=USER"}
                    alt="Profile avatar"
                    className="profile-avatar"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/200x200/4F46E5/FFFFFF?text=USER";
                    }}
                  />
                  {isEditing && <span className="edit-icon">📷</span>}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif"
                    hidden
                    disabled={!isEditing || saving}
                    onChange={handleImageChange}
                  />
                </label>
              </div>

              {/* Profile Name */}
              <h2 className="profile-name-title">{displayName || "USER"}</h2>

              {/* Form Fields */}
              <div className="profile-fields">
                <label>Email</label>
                <input 
                  value={user.email} 
                  disabled 
                  className="read-only"
                />

                <label>Name *</label>
                <input
                  value={displayName}
                  disabled={!isEditing || saving}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Enter your name"
                />

                <label>Phone Number</label>
                <input
                  value={phone}
                  disabled={!isEditing || saving}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 1234567890"
                />
              </div>

              {/* Error Display */}
              {saveError && (
                <div className="save-error">
                  {saveError}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProfileDrawer;
