// src/Hooks/useThreeScene.js
import { useEffect } from "react";

export default function useThreeScene(canvasRef, containerRef) {
  useEffect(() => {
    if (!canvasRef.current) return;
    // placeholder – add your Three.js scene here
  }, []);
}
