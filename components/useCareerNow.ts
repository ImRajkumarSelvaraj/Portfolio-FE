import { useEffect, useState } from "react";
import { currentYearMonthKey } from "../data/profile";

export function useCareerNow(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const refresh = () => {
      const next = new Date();
      setNow((prev) =>
        currentYearMonthKey(prev) === currentYearMonthKey(next) ? prev : next,
      );
    };
    const timer = window.setInterval(refresh, 60 * 60 * 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return now;
}
