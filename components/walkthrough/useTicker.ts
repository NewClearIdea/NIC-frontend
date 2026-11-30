"use client";
import { useEffect, useState } from "react";

// Counts 0..max while active; resets when inactive
export function useTicker(active: boolean, max: number, ms = 450) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active) {
      setN(0);
      return;
    }
    const id = setInterval(() => {
      setN((v) => (v >= max ? v : v + 1));
    }, ms);
    return () => clearInterval(id);
  }, [active, max, ms]);

  return n;
}
