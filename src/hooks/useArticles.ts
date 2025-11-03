import { useState, useEffect } from 'react';
import { mockArticles } from '../data/mockData';
import type { Article } from '../types/types';

// API-ready hook (returns static mock for now)
export function useArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // simulate async fetch
    const t = setTimeout(() => {
      setArticles(mockArticles);
      setLoading(false);
    }, 400);
    return () => clearTimeout(t);
  }, []);

  return { articles, loading };
}
