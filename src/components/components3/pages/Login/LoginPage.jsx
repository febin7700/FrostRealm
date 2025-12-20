// src/components/components3/pages/Login/LoginPage.jsx
import React, { useState } from "react";
import {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  db,
  doc,
  setDoc,
} from "../../../../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (mode === "signup") {
        if (password !== confirmPassword) {
          setError("Passwords do not match");
          return;
        }

        const cred = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await setDoc(doc(db, "users", cred.user.uid), {
          email,
          displayName: "USER",
          phone: "",
          photoURL: "",
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }

      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      await setDoc(
        doc(db, "users", result.user.uid),
        {
          email: result.user.email,
          displayName: result.user.displayName || "USER",
          phone: "",
          photoURL: result.user.photoURL || "",
        },
        { merge: true }
      );

      navigate("/");
    } catch {
      setError("Google sign in failed");
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        {/* LEFT PANEL */}
        <div className="login-left">
          <img
            src="/login-left.jpg"
            alt="winter"
            className="login-left-img"
          />
          <div className="login-left-overlay " />
          
          <div className="login-left-content">
            <span className="winter-label ">A WINTER THINGS</span>
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <h1>
              Get <br />
              Everything <br />
              You Want
            </h1>
            <p>
              You can get everything you want if you work hard,
              trust the process, and stick to the plan.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="login-right">
          <div className="brand">• Frost Realm —</div>
          <h2>Welcome Back</h2>

          <form onSubmit={handleSubmit}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {mode === "signup" && (
              <>
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </>
            )}

            {error && <p className="error-text">{error}</p>}

            <button className="primary-btn" type="submit">
              {mode === "login" ? "Sign In" : "Sign Up"}
            </button>

            <button
              type="button"
              className="google-btn"
              onClick={handleGoogleLogin}
            >
              <img src="/google-icon.png" alt="google" />
              Sign In With Google
            </button>

            <p className="switch-text">
              {mode === "login" ? (
                <>
                  Don’t have an account?{" "}
                  <span onClick={() => setMode("signup")}>Sign Up</span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span onClick={() => setMode("login")}>Login</span>
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
