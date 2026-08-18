import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for generating animated particles
 * @param {number} count - Number of particles to generate
 * @returns {Array} Array of particle objects with id, x, y, size, delay
 */
export const useParticles = (count = 50) => {
  const [particles, setParticles] = useState([]);

  const createParticles = useCallback(() => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 15
      });
    }
    setParticles(newParticles);
  }, [count]);

  useEffect(() => {
    createParticles();

    // Handle window resize
    const handleResize = () => createParticles();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, [createParticles]);

  return particles;
};

export default useParticles;
