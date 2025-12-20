// src/utils/mathHelpers.js

/**
 * Linearly interpolates between two values.
 * @param {number} a - Start value.
 * @param {number} b - End value.
 * @param {number} n - The interpolation factor (0.0 to 1.0).
 * @returns {number} The interpolated value.
 */
export const lerp = (a, b, n) => {
    return (1 - n) * a + n * b;
};

/**
 * Maps a number from one range to another.
 * @param {number} value - The input value to map.
 * @param {number} inMin - The lower bound of the input range.
 * @param {number} inMax - The upper bound of the input range.
 * @param {number} outMin - The lower bound of the output range.
 * @param {number} outMax - The upper bound of the output range.
 * @returns {number} The mapped value.
 */
export const mapRange = (value, inMin, inMax, outMin, outMax) => {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};