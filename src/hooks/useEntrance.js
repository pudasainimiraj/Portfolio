import { useEffect, useState } from 'react';

import { useMotion } from '../components/Motion/MotionContext';

// The phase of a figure that plays one time when it comes on the screen: 'still' on the server
// and when nothing may move, 'wait' before it is on the screen, then 'play'.
export const useEntrance = (ref) => {
  const [phase, setPhase] = useState('still');
  const { moves } = useMotion();

  useEffect(() => {
    if (!moves) {
      setPhase('still');
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPhase(entry.isIntersecting ? 'play' : 'wait');
        if (entry.isIntersecting) observer.disconnect();
      },
      { rootMargin: '0px 0px -20% 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, moves]);

  return phase;
};
