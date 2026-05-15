import { useState, useEffect } from "react";

const API_BASE = "https://epic.gsfc.nasa.gov/api/natural";

interface UseEpicDatesReturn {
  dates: string[];
  loading: boolean;
  error: string | null;
}

export function useEpicDates(): UseEpicDatesReturn {
  const [dates, setDates] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchDates = async () => {
      try {
        const res = await fetch(`${API_BASE}/all`);
        if (!res.ok) {
          throw new Error(`Failed to fetch dates: ${res.status}`);
        }
        const data: { date: string }[] = await res.json();
        if (!cancelled) {
          const sorted = data
            .map((entry) => entry.date)
            .filter(Boolean)
            .reverse();
          setDates(sorted);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDates();

    return () => {
      cancelled = true;
    };
  }, []);

  return { dates, loading, error };
}
