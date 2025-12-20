import React, { memo } from "react";
import { motion as Motion } from "framer-motion";
import { Mail, Phone, Edit3, LogOut, Camera, Video, FileText } from "lucide-react";
import "./frost-profile.css";

const FrostProfilePopup = memo(({ user, bookings = [], onClose, onLogout }) => {
  // Function to get icon based on media type
  const getMediaIcon = (type) => {
    switch (type) {
      case 'video':
        return <Video size={16} />;
      case 'document':
        return <FileText size={16} />;
      default:
        return <Camera size={16} />;
    }
  };

  return (
    <Motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }} // Reduced animation duration
      className="frost-profile-overlay"
    >
      <div className="frost-profile-card">
        {/* Close Button */}
        <button className="frost-close-btn" onClick={onClose}>
          CLOSE
        </button>

        {/* Logo */}
        <img
          src="/WLOGO.png"
          alt="frost logo"
          className="frost-logo"
          loading="lazy" // Add lazy loading
        />

        {/* Avatar */}
        <div className="frost-avatar-wrap">
          <img
            src={user?.photoURL || "/avatar.png"}
            alt="profile"
            className="frost-avatar"
            loading="lazy" // Add lazy loading
          />
        </div>

        {/* Name */}
        <h2 className="frost-name">{user?.displayName || "USER NAME"}</h2>

        {/* Personal Details */}
        <h3 className="frost-section-title">Personal details</h3>

        {/* Email */}
        <div className="frost-detail-row">
          <Mail size={22} className="frost-icon" />
          <p>{user?.email}</p>
        </div>

        {/* Phone */}
        <div className="frost-detail-row">
          <Phone size={22} className="frost-icon" />
          <div className="frost-input-row">
            <input type="text" placeholder="add.." />
            <Edit3 size={18} className="frost-edit-icon" />
          </div>
        </div>

        {/* Booking List */}
        <h3 className="frost-section-title">Booking list</h3>

        {bookings.length > 0 ? (
          <>
            {bookings.map((booking, index) => (
              <div key={index} className="frost-booking-pill">
                <div className="frost-booking-header">
                  {getMediaIcon(booking.mediaType)}
                  <p className="frost-booking-title">{booking.title}</p>
                </div>
                <span className={`frost-status ${booking.status.toLowerCase()}`}>
                  {booking.status}
                </span>
              </div>
            ))}
            
            {/* View More button - only show if there are more than 1 bookings */}
            {bookings.length > 1 && (
              <button className="frost-view-btn">VIEW MORE</button>
            )}
          </>
        ) : (
          <p className="frost-no-bookings">No bookings yet</p>
        )}

        {/* Logout Button */}
        <button 
          className="frost-logout-btn"
          onClick={onLogout}
        >
          <LogOut size={18} />
          LOGOUT
        </button>
      </div>
    </Motion.div>
  );
});

export default FrostProfilePopup;