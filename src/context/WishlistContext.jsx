import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const WISHLIST_STORAGE_KEY = 'asap_holidays_wishlist';
const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { token, user } = useAuth();
  const { showToast } = useToast();
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (user && Array.isArray(user.wishlist) && user.wishlist.length > 0) {
      setWishlistIds((prev) => Array.from(new Set([...prev, ...user.wishlist])));
    }
  }, [user]);

  const toggleWishlist = useCallback(
    async (packageId, packageTitle) => {
      let nextIds = [];
      let added = false;
      setWishlistIds((prev) => {
        if (prev.includes(packageId)) {
          nextIds = prev.filter((id) => id !== packageId);
          added = false;
        } else {
          nextIds = [...prev, packageId];
          added = true;
        }
        return nextIds;
      });
      showToast(
        added
          ? `Saved${packageTitle ? ` "${packageTitle}"` : ''} to your wishlist.`
          : 'Removed from your wishlist.',
        'info'
      );
      if (token) {
        try {
          await api.syncWishlist(nextIds, token);
        } catch {
          // Non-blocking wishlist sync
        }
      }
    },
    [token, showToast]
  );

  const clearWishlist = useCallback(async () => {
    setWishlistIds([]);
    if (token) {
      try {
        await api.syncWishlist([], token);
      } catch {
        // Non-blocking
      }
    }
  }, [token]);

  const isWishlisted = useCallback(
    (packageId) => wishlistIds.includes(packageId),
    [wishlistIds]
  );

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCount: wishlistIds.length,
        toggleWishlist,
        clearWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
