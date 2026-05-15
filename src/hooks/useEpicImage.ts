import { useState } from "react";
import type { EpicEntry } from "../types";

const API_BASE = "https://epic.gsfc.nasa.gov/api/natural";

interface UseEpicImageReturn {
  image: string;
  loading: boolean;
  error: string | null;
  fetchImage: () => void;
}

export function useEpicImage(date: string): UseEpicImageReturn {
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImage = async () => {
    if (!date) return;

    setLoading(true);
    setError(null);
    setImage("");

    try {
      const res = await fetch(`${API_BASE}/date/${date}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch image: ${res.status}`);
      }
      const data: EpicEntry[] = await res.json();
      if (data.length === 0) {
        throw new Error("No image data available for this date");
      }
      setImage(data[0].image);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return { image, loading, error, fetchImage };
}
