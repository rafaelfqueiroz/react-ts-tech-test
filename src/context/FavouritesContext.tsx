import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Establishment } from '../models/establishment';

type FavouritesContextType = {
  favourites: Establishment[];
  isFavourite: (id: number) => boolean;
  addFavourite: (e: Establishment) => void;
  removeFavourite: (id: number) => void;
  toggleFavourite: (e: Establishment) => void;
};

const FavouritesContext = createContext<FavouritesContextType | undefined>(undefined);
const STORAGE_KEY = 'favourites:v1';

export const FavouritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favourites, setFavourites] = useState<Establishment[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Establishment[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  }, [favourites]);

  const api = useMemo<FavouritesContextType>(() => ({
    favourites,
    isFavourite: (id) => favourites.some(f => f.id === id),
    addFavourite: (e) =>
      setFavourites(prev => (prev.some(p => p.id === e.id) ? prev : [e, ...prev])),
    removeFavourite: (id) =>
      setFavourites(prev => prev.filter(f => f.id !== id)),
    toggleFavourite: (e) =>
      setFavourites(prev => (prev.some(p => p.id === e.id)
        ? prev.filter(p => p.id !== e.id)
        : [e, ...prev])),
  }), [favourites]);

  return <FavouritesContext.Provider value={api}>{children}</FavouritesContext.Provider>;
};

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used within FavouritesProvider');
  return ctx;
}
