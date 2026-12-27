import { useEffect, useRef } from 'react';

// Calls `arrive` with the id when the address of the page names one of these parts: at the start,
// and when the visitor follows a link such as "#contexttrace".
export const useArrival = (ids, arrive) => {
  const latest = useRef(arrive);
  latest.current = arrive;

  useEffect(() => {
    const read = () => {
      const id = window.location.hash.slice(1);
      if (ids.includes(id)) latest.current(id);
    };
    // The web fonts move the page a little, so the first jump waits for them.
    document.fonts.ready.then(read);
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [ids]);
};
