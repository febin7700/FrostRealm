// src/utils/animationUtils.js

import { gsap } from 'gsap';

/**
 * Sets global defaults for GSAP animations.
 * This is a good place to define common ease or duration values.
 */
export const setGSAPDefaults = () => {
    gsap.defaults({
        ease: "power2.out",
        duration: 0.8
    });
};

/**
 * A custom easing function that can be used in GSAP.
 * @param {number} t - Time (0 to 1).
 * @returns {number} Eased value (0 to 1).
 */
export const customEase = (t) => {
    // Example: A simple elastic-like bounce
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};