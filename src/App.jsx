import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

/* 🔐 AUTH CONTEXT (YOUR FILE) */
import { AuthProvider } from "./components/components3/contexts/AuthContext";

/* COMMON */
import Nav from "./components/components3/common/Nav/Nav";
import Preloader from "./components/components3/common/Preloader/Preloader";
import ScrollToTopForce from "./components/components3/mod/ScrollToTopForce";

/* PAGES */
import AdvancedHomePage from "./components/components3/pages/Home/AdvancedHomePage";
import AboutPage from "./components/components3/pages/About/AboutPage";
import EventsPage from "./components/components3/pages/Event/EventsPage";
import AdultPage from "./components/components3/pages/Adult/AdultPage";
import Kids from "./components/components3/pages/Kids/Kids";
import Stay from "./components/components3/pages/Stay/Stay";
import AdultDetails from "./components/components3/pages/Adult/AdultDetails";
import KidsDetails from "./components/components3/pages/Kids/KidsDetails";

/* AUTH PAGE */
import LoginPage from "./components/components3/pages/Login/LoginPage";
import StayDetails from "./components/components3/pages/Stay/StayDetails";


const App = () => {
  const [preloading, setPreloading] = useState(true);

  // 🔒 Required for GSAP + SPA scroll control
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          {/* FIXED NAV */}
          <Nav />

          {/* PRELOADER */}
          {preloading && (
            <Preloader onFinish={() => setPreloading(false)} />
          )}

          {/* MAIN SCROLL CONTAINER */}
          <main
            style={{
              height: "100vh",
              overflowY: "auto",
              visibility: preloading ? "hidden" : "visible",
            }}
          >
            {!preloading && <ScrollToTopForce />}

            <Routes>
              {/* PUBLIC ROUTES */}
              <Route path="/" element={<AdvancedHomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/eventpage" element={<EventsPage />} />
              <Route path="/adult" element={<AdultPage />} />
              <Route path="/adult/:id" element={<AdultDetails />} />
              <Route path="/kids" element={<Kids />} />
              <Route path="/kids/:id" element={<KidsDetails />} />
              <Route path="/stay" element={<Stay />} />
              <Route path="/stay/:id" element={<StayDetails />} />

              {/* AUTH */}
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
