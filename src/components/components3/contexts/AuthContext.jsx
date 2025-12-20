import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  auth,
  onAuthStateChanged,
  db,
  doc,
  getDoc,
} from "../../../firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Clear cache function
  const clearProfileCache = useCallback((userId) => {
    if (userId) {
      localStorage.removeItem(`profile_${userId}`);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setProfile(null);
        setLoading(false);
        return;
      }

      setUser(fbUser);
      const localKey = `profile_${fbUser.uid}`;

      try {
        // 1. Try cache first (instant UI)
        const cached = localStorage.getItem(localKey);
        if (cached) {
          setProfile(JSON.parse(cached));
        }

        // 2. Fetch fresh from Firestore (authoritative)
        const snap = await getDoc(doc(db, "users", fbUser.uid));
        const data = snap.exists() ? snap.data() : {};

        const finalProfile = {
          displayName: data.displayName || fbUser.displayName || "USER",
          phone: data.phone || "",
          photoURL: data.photoURL || fbUser.photoURL || "",
        };

        // 3. Update state and cache ONLY if data changed
        setProfile(finalProfile);
        
        // Always update cache with fresh data
        localStorage.setItem(localKey, JSON.stringify(finalProfile));
        
      } catch (error) {
        console.error("Profile fetch error:", error);
        // Clear invalid cache on error
        clearProfileCache(fbUser.uid);
      }

      setLoading(false);
    });

    return () => unsub();
  }, [clearProfileCache]);

  return (
    <AuthContext.Provider value={{ user, profile, setProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
