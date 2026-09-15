import { useCallback, useEffect, useState } from "react";

export interface RecentItem {
  id: string;
  name: string;
  price: number;
  image: string;
  path: string;
}

const KEY = "gomall-recently-viewed";
const LIMIT = 8;

const read = (): RecentItem[] => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, LIMIT) : [];
  } catch {
    return [];
  }
};

export const trackRecentlyViewed = (item: RecentItem) => {
  try {
    const next = [item, ...read().filter((i) => i.id !== item.id)].slice(0, LIMIT);
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("gomall-recent-updated"));
  } catch {
    /* storage unavailable */
  }
};

export const useRecentlyViewed = () => {
  const [items, setItems] = useState<RecentItem[]>([]);

  const refresh = useCallback(() => setItems(read()), []);

  useEffect(() => {
    refresh();
    window.addEventListener("gomall-recent-updated", refresh);
    return () => window.removeEventListener("gomall-recent-updated", refresh);
  }, [refresh]);

  const clear = useCallback(() => {
    localStorage.removeItem(KEY);
    setItems([]);
  }, []);

  return { items, clear };
};
