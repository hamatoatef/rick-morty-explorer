import { useEffect, useState, useCallback } from "react";

const FAVORITES_KEY = "rick-morty-favorites";

export default function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [pendingUpdates, setPendingUpdates] = useState<Set<number>>(new Set());

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setFavorites(parsed);
        }
      }
    } catch (error) {
      console.error("Error loading favorites from localStorage:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        console.log("Favorites saved to localStorage:", favorites);
      } catch (error) {
        console.error("Error saving favorites to localStorage:", error);
      }
    }
  }, [favorites, isLoaded]);

  // Optimistic toggle with error handling
  const toggleFavorite = useCallback(async (id: number) => {
    // Store the previous state for potential rollback
    const previousFavorites = [...favorites];
    const wasFavorite = favorites.includes(id);

    // Add to pending updates
    setPendingUpdates(prev => new Set(prev).add(id));

    // Optimistically update the UI immediately
    setFavorites(prev => {
      const newFavorites = wasFavorite 
        ? prev.filter(f => f !== id) 
        : [...prev, id];
      console.log("Optimistic update - Toggled favorite:", id, "New favorites:", newFavorites);
      return newFavorites;
    });

    try {
      // Simulate async operation (in real app, this would be an API call)
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Success - remove from pending updates
      setPendingUpdates(prev => {
        const newPending = new Set(prev);
        newPending.delete(id);
        return newPending;
      });

      console.log("Favorite toggle successful:", id);
    } catch (error) {
      console.error("Error toggling favorite:", id, error);
      
      // Rollback on error
      setFavorites(previousFavorites);
      
      // Remove from pending updates
      setPendingUpdates(prev => {
        const newPending = new Set(prev);
        newPending.delete(id);
        return newPending;
      });

      // You could show a toast notification here
      console.log("Rolled back favorite toggle due to error:", id);
    }
  }, [favorites]);

  const addFavorite = useCallback(async (id: number) => {
    if (!favorites.includes(id)) {
      await toggleFavorite(id);
    }
  }, [favorites, toggleFavorite]);

  const removeFavorite = useCallback(async (id: number) => {
    if (favorites.includes(id)) {
      await toggleFavorite(id);
    }
  }, [favorites, toggleFavorite]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  // Check if a favorite is being updated
  const isPending = useCallback((id: number) => {
    return pendingUpdates.has(id);
  }, [pendingUpdates]);

  return { 
    favorites, 
    toggleFavorite, 
    addFavorite, 
    removeFavorite, 
    clearFavorites,
    isLoaded,
    isPending
  };
}
