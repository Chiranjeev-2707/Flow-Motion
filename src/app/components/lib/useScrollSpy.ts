import { useEffect, useState } from "react";

/** Returns the id of the section currently in view. */
export function useScrollSpy(ids: string[], offset = 0.35) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const handler = () => {
      const line = window.innerHeight * offset;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [ids, offset]);

  return active;
}
