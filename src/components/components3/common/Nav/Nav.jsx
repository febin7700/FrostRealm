// // src/components/common/Nav/Nav.jsx

// import React from 'react';
// import { Link } from 'react-router-dom';
// import './Nav.css';

// const Nav = () => {
//   return (
//     <nav className="main-nav">
//       <div className="nav-logo">
//         <Link to="/" src></Link>
//       </div>

//       <div className="nav-actions">
//         <ul className="nav-links">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/eventpage">Event</Link></li>
//           <li><Link to="/about">About</Link></li>
//         </ul>
//         <button className="nav-contact-btn">Join Us</button>
//       </div>
//     </nav>
    
//   );
// };

// export default Nav;

// purple
// src/components/components3/common/Nav/Nav.jsx
import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Nav.css";
import { auth } from "../../../../firebase";
import ProfileDrawer from "../Profile/ProfileDrawer";
import { useAuth } from "../../../../components/components3/contexts/AuthContext";

const Nav = () => {
  const { user, profile } = useAuth();
  const [openProfile, setOpenProfile] = useState(false);
  const navigate = useNavigate();

  // Memoize avatar URL to prevent unnecessary re-renders
  const avatarSrc = useMemo(() => {
    if (!profile?.photoURL) {
      return "https://via.placeholder.com/80x80.png?text=User";
    }
    // Add cache busting for Firebase Storage images
    return `${profile.photoURL}?t=${Date.now()}`;
  }, [profile?.photoURL]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/login");
  };

  return (
    <>
      <nav className="main-nav">
        <div className="nav-logo"></div>
        <div className="nav-actions">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/eventPage">Event</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>

          {!user && (
            <button
              className="nav-contact-btn"
              onClick={() => navigate("/login")}
            >
              Join Us
            </button>
          )}

          {user && (
            <>
              
              <button
                className="nav-contact-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
              <button
                className="nav-avatar-btn"
                onClick={() => setOpenProfile(true)}
              >
                <img 
                  src={avatarSrc} 
                  alt="user avatar"
                  onError={(e) => {
                    e.target.src = "user.png";
                  }}
                />
              </button>

            </>
          )}
        </div>
      </nav>

      {user && (
        <ProfileDrawer
          open={openProfile}
          onClose={() => setOpenProfile(false)}
        />
      )}
    </>
  );
};

export default Nav;
