import { useEffect, useState } from 'react';

import { sections } from '../constants/constants';

// The id of the last section in the upper half of the screen, or '' above the first one.
export const useActiveSection = () => {
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScreen = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? onScreen.add(entry.target.id) : onScreen.delete(entry.target.id)));
        const last = sections.filter(({ id }) => onScreen.has(id)).pop();
        setActive(last ? last.id : '');
      },
      { rootMargin: '0px 0px -55% 0px' }
    );
    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return active;
};
