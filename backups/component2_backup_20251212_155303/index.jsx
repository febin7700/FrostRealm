import React, { useEffect, useState, useContext, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import SideSocial from "./SideSocial";
import HeaderNeon from "./HeaderNeon";
import CategoryButtons from "./CategoryButtons";
import LuxuryFooter from "./LuxuryFooter";
import GalleryUI from "./GalleryUI";
import IntroSection from "./IntroSection";
import AnimalsUI from "./AnimalsUI";
import AuthContext from "../../contexts/AuthContext";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import FrostProfilePopup from "../FrostLog/FrostProfilePopup";

export default function Component2() {
  const [category, setCategory] = useState("All");
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);

  // Memoize user data to prevent unnecessary re-renders
  const userProfile = useMemo(() => ({
    displayName: currentUser?.displayName || "USER NAME",
    email: currentUser?.email,
    photoURL: currentUser?.photoURL || "/avatar.png"
  }), [currentUser]);

  // Get bookings from user data or use empty array
  const userBookings = useMemo(() => {
    // If currentUser has bookings data, use it; otherwise use empty array
    return currentUser?.bookings || [];
  }, [currentUser]);

  useEffect(() => {
    // Automatically set theme based on system preference
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const systemPrefersDark = mediaQuery.matches;
    
    // Set theme class on document element
    document.documentElement.classList.toggle("dark", systemPrefersDark);
    
    // Listen for system theme changes
    const listener = (e) => {
      document.documentElement.classList.toggle("dark", e.matches);
    };
    
    mediaQuery.addEventListener('change', listener);
    
    return () => {
      mediaQuery.removeEventListener('change', listener);
    };
  }, []);

  // Use useCallback to memoize event handlers
  const handleCategorySelect = useCallback((selectedCategory) => {
    if (selectedCategory === "Events") {
      navigate("/events");
    } else {
      setCategory(selectedCategory);
    }
  }, [navigate]);

  const handleLoginClick = useCallback(() => {
    navigate("/auth");
  }, [navigate]);

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth);
      console.log("User signed out successfully");
      setShowProfile(false); // Close profile popup after logout
    } catch (error) {
      console.error("Error signing out:", error);
    }
  }, []);

  const handleCloseProfile = useCallback(() => {
    setShowProfile(false);
  }, []);

  return (
    <Motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }} // Reduced animation duration
      className="relative w-full min-h-screen pl-[142px] bg-white text-black dark:bg-[#0b0b0f] dark:text-white overflow-x-hidden"
    >
      {/* LEFT FIXED SOCIAL BAR */}
      <SideSocial />

      {/* PROFILE ICON / LOGIN BUTTON */}
      <button
        onClick={currentUser ? () => setShowProfile(true) : handleLoginClick}
        className="fixed right-4 top-4 z-50 px-3 py-2 rounded-full border border-black/20 dark:border-white/20 bg-white/70 dark:bg-white/10 backdrop-blur text-sm flex items-center gap-2"
      >
        {currentUser ? (
          <>
            <img 
              src={currentUser.photoURL || "/avatar.png"} 
              alt="Profile" 
              className="w-6 h-6 rounded-full object-cover"
              loading="lazy" // Add lazy loading
            />
            <span className="hidden sm:inline">Profile</span>
          </>
        ) : (
          "Login"
        )}
      </button>

      {/* PROFILE POPUP */}
      {showProfile && currentUser && (
        <FrostProfilePopup
          user={userProfile}
          bookings={userBookings}
          onClose={handleCloseProfile}
          onLogout={handleLogout}
        />
      )}

      {/* HERO SECTION (VIDEO + BIG TEXT) */}
      <section className="relative w-full min-h-screen flex items-center justify-center">
        {/* three.js + neon background */}
        <HeaderNeon />

        {/* headline removed per request */}

        {/* CATEGORY BUTTONS CENTERED UNDER HERO */}
        <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-[40]">
          <CategoryButtons selected={category} onSelect={handleCategorySelect} />
        </div>
      </section>

      {/* CONTENT SECTION */}
      {/* Show different content based on selected category */}
      <section className="bg-[#e5e5e5]">
        {category === "All" && (
          <React.Fragment>
            <section className="bg-[#e5e5e5] text-black py-24">
              <div className="mx-auto w-[min(1200px,92%)] text-center">
                <h2 className="font-serif text-[30px] sm:text-[36px] leading-snug">
                  We are content Directors, we create vision and deliver
                  the finest creative & art direction thru all type of mediums.
                </h2>
              </div>
            </section>
            <IntroSection/>
            {/* GALLERY */}
            <GalleryUI/>
            <AnimalsUI/>
          </React.Fragment>
        )}
        
        {category === "Adventure" && (
          <React.Fragment>
            <section className="bg-[#e5e5e5] text-black py-24">
              <div className="mx-auto w-[min(1200px,92%)] text-center">
                <h2 className="font-serif text-[30px] sm:text-[36px] leading-snug">
                  We are content Directors, we create vision and deliver
                  the finest creative & art direction thru all type of mediums.
                </h2>
              </div>
            </section>
            <IntroSection/>
            {/* GALLERY */}
            <GalleryUI/>
            <AnimalsUI/>
          </React.Fragment>
        )}
        

        {/* FOOTER */}
        <LuxuryFooter />
      </section>
    </Motion.main>
  );
}