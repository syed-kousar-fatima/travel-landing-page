
import { useState, useEffect } from 'react';

const useWishlist = () => {

  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('travel_go_wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });
  useEffect(() => {
    localStorage.setItem('travel_go_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (item) => {
    setWishlist((prev) => {
      const isAlreadyInWishlist = prev.some((fav) => fav.id === item.id);
      
      if (isAlreadyInWishlist) {
        return prev.filter((fav) => fav.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };
  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };
  const clearWishlist = () => {
    setWishlist([]);
  };

  return {
    wishlist,
    toggleWishlist,
    isInWishlist,
    clearWishlist,
    wishlistCount: wishlist.length
  };
};

export default useWishlist;
