import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const MotionContext = createContext({ moves: false, paused: false, toggle: () => {} });

// Says if the page may move by itself. It may not when the system asks for reduced motion, or
// when the visitor pauses it. The choice stays after a reload. On the server nothing moves.
export const MotionProvider = ({ children }) => {
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener('change', read);
    try {
      setPaused(localStorage.getItem('motion') === 'paused');
    } catch (error) {
      // Storage can be blocked. The switch then works until the page closes.
    }
    return () => query.removeEventListener('change', read);
  }, []);

  const value = useMemo(
    () => ({
      moves: !reduced && !paused,
      paused,
      toggle: () => {
        setPaused(!paused);
        try {
          localStorage.setItem('motion', paused ? 'playing' : 'paused');
        } catch (error) {
          // See above.
        }
      },
    }),
    [reduced, paused]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
};

export const useMotion = () => useContext(MotionContext);
