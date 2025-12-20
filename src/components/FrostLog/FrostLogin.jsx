import React, { useState } from "react";
import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider, storeUserDetails } from "../../firebase";
import { User, Lock, Mail } from "lucide-react";

import "./frost-login.css";

const FrostLogin = ({ onLoginSuccess }) => {
  const [tab, setTab] = useState("login"); // login | signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  /** -----------------------------
   * GOOGLE SIGN-IN
   * ------------------------------ */
  const handleGoogle = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await signInWithPopup(auth, googleProvider);
      // Store user details in Firestore
      await storeUserDetails(result.user);
      onLoginSuccess?.(result.user);
    } catch (error) {
      console.error("Google login error:", error);
      
      if (error && typeof error === 'object') {
        const errorCode = error.code;
        
        // Log the full error for debugging
        console.log("Full Google error object:", error);
        
        if (errorCode === "auth/popup-blocked") {
          setError("Popup blocked. Please allow popups for this site.");
        } else if (errorCode === "auth/cancelled-popup-request") {
          setError("Popup closed before completing sign in.");
        } else if (errorCode === "auth/network-request-failed") {
          setError("Network error. Please check your connection.");
        } else if (errorCode === "auth/operation-not-allowed") {
          setError("Google sign-in is not enabled. Please contact the administrator to enable Google authentication in Firebase Console.");
        } else if (errorCode === "auth/configuration-not-found") {
          setError("Google authentication is not properly configured. Please contact the administrator to set up Google authentication in Firebase Console.");
        } else {
          const errorMessage = error.message || "Google login failed. Try again.";
          setError(`Google Error: ${errorMessage}`);
          
          // Also log to console for debugging
          console.error("Unhandled Google authentication error:", error);
        }
      } else {
        setError("An unexpected error occurred with Google login.");
        console.error("Non-object Google error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  /** -----------------------------
   * EMAIL LOGIN / SIGNUP
   * ------------------------------ */
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (tab === "login") {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        // Store user details in Firestore
        await storeUserDetails(userCredential.user);
        onLoginSuccess?.(userCredential.user);
      } else {
        if (!username.trim()) {
          setError("Username required.");
          setLoading(false);
          return;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          setError("Please enter a valid email address.");
          setLoading(false);
          return;
        }
        
        // Validate password strength
        if (password.length < 6) {
          setError("Password should be at least 6 characters.");
          setLoading(false);
          return;
        }

        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        
        // Update profile with username
        try {
          await updateProfile(userCredential.user, { displayName: username });
        } catch (profileError) {
          console.error("Failed to update profile:", profileError);
          // Don't fail the signup if profile update fails
        }
        
        // Store user details in Firestore
        await storeUserDetails(userCredential.user);
        onLoginSuccess?.(userCredential.user);
      }
    } catch (error) {
      console.error("Authentication error:", error);
      
      // More robust error handling
      if (error && typeof error === 'object') {
        const errorCode = error.code;
        
        // Log the full error for debugging
        console.log("Full error object:", error);
        
        if (errorCode === "auth/email-already-in-use") {
          setError("Email already in use. Try logging in instead.");
        } else if (errorCode === "auth/invalid-email") {
          setError("Invalid email address.");
        } else if (errorCode === "auth/weak-password") {
          setError("Password should be at least 6 characters.");
        } else if (errorCode === "auth/user-not-found") {
          setError("No user found with this email.");
        } else if (errorCode === "auth/wrong-password") {
          setError("Incorrect password.");
        } else if (errorCode === "auth/network-request-failed") {
          setError("Network error. Please check your connection.");
        } else if (errorCode === "auth/too-many-requests") {
          setError("Too many requests. Please try again later.");
        } else if (errorCode === "auth/operation-not-allowed") {
          setError("Email/password accounts are not enabled. Please contact the administrator to enable email authentication in Firebase Console.");
        } else if (errorCode === "auth/configuration-not-found") {
          setError("Email authentication is not properly configured. Please contact the administrator to set up email authentication in Firebase Console.");
        } else if (errorCode === "auth/missing-email") {
          setError("Email is required.");
        } else {
          // Display the actual error message if available
          const errorMessage = error.message || "Authentication failed. Check details.";
          setError(`Error: ${errorMessage}`);
          
          // Also log to console for debugging
          console.error("Unhandled authentication error:", error);
        }
      } else {
        setError("An unexpected error occurred. Please try again.");
        console.error("Non-object error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="frost-wrapper">
      {/* LEFT SIDE IMAGE */}
      <div className="frost-left">
        <img
          src="https://images.unsplash.com/photo-1605478371310-6bd5b8e3b8fb?q=80&w=1920&auto=format&fit=crop"
          alt="snow"
          className="frost-image"
        />
        <div className="frost-overlay" />
        <p className="frost-tag">SYS.OVRL.01</p>
      </div>

      {/* RIGHT SIDE PANEL */}
      <div className="frost-right">
        <div className="frost-card">
          {/* TABS */}
          <div className="frost-tabs">
            <button
              className={tab === "login" ? "active" : ""}
              onClick={() => setTab("login")}
            >
              login
            </button>
            <button
              className={tab === "signup" ? "active" : ""}
              onClick={() => setTab("signup")}
            >
              signup
            </button>
          </div>

          {/* ERROR */}
          {error && <div className="frost-error">{error}</div>}

          {/* FORM */}
          <form className="frost-form" onSubmit={handleEmailSubmit}>
            {tab === "signup" && (
              <div className="frost-field">
                <label>Username :</label>
                <div className="frost-input-wrap">
                  <input
                    type="text"
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    required
                  />
                  <User size={20} />
                </div>
              </div>
            )}

            <div className="frost-field">
              <label>Email :</label>
              <div className="frost-input-wrap">
                <input
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
                <Mail size={20} />
              </div>
            </div>

            <div className="frost-field">
              <label>Password :</label>
              <div className="frost-input-wrap">
                <input
                  type="password"
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                />
                <Lock size={20} />
              </div>
            </div>

            <button className="frost-btn" disabled={loading}>
              {loading
                ? "Processing..."
                : tab === "login"
                ? "Continue"
                : "Create Account"}
            </button>
          </form>

          {/* OR LINE */}
          <div className="frost-or">
            <span></span> or <span></span>
          </div>

          {/* GOOGLE */}
          <button className="frost-google" onClick={handleGoogle}>
            <div className="frost-g-circle">G</div>
            Continue with Google
          </button>
        </div>

        {/* BOTTOM BANNER */}
        <div className="frost-banner">
          <img
            src="https://images.unsplash.com/photo-1614726365723-49cfae965d94?q=80&w=2574&auto=format&fit=crop"
            alt="crystal"
          />
          <h2 className="frost-title">FROST REALM</h2>
        </div>
      </div>
    </div>
  );
};

export default FrostLogin;