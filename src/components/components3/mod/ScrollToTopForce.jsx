import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTopForce = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    requestAnimationFrame(() => {
      const main = document.querySelector("main");
      if (main) {
        main.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      }
    });
  }, [pathname]);

  return null;
};

export default ScrollToTopForce;
