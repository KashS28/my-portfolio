import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for managing the career journey player
 * @param {Array} experiences - Array of experience objects with duration in months
 * @returns {Object} Player state and controls
 */
export const useCareerPlayer = (experiences) => {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [progress, setProgress] = useState(0);

  const currentExp = experiences[currentTrack];

  const togglePlayPause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  const playPrevious = useCallback(() => {
    setCurrentTrack(prev => (prev - 1 + experiences.length) % experiences.length);
    setProgress(0);
  }, [experiences.length]);

  const playNext = useCallback(() => {
    setCurrentTrack(prev => (prev + 1) % experiences.length);
    setProgress(0);
  }, [experiences.length]);

  // Auto-play based on experience duration
  useEffect(() => {
    if (isPaused) return;

    const duration = currentExp.months * 1000; // 1 month = 1 second
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        return prev + (100 / (duration / 50));
      });
    }, 50);

    const trackTimer = setTimeout(() => {
      setProgress(0);
      setCurrentTrack(prev => (prev + 1) % experiences.length);
    }, duration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(trackTimer);
    };
  }, [currentTrack, isPaused, currentExp.months, experiences.length]);

  return {
    currentTrack,
    currentExp,
    isPaused,
    progress,
    togglePlayPause,
    playPrevious,
    playNext,
    setCurrentTrack,
  };
};

export default useCareerPlayer;
