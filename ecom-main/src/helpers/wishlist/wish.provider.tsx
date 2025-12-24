import React, { useState, useEffect } from "react";
import { WishlistContext } from "./wish.context";
import { product } from "../interfaces/product";
import { toast } from "react-toastify";
import { addToWishlistAPI, removeFromWishlistAPI, getWishlistAPI } from "@/services/apiService";

const getLocalWishlistItems = () => {
  try {
    const list = localStorage.getItem("wishlist");
    if (list === null) {
      return [];
    } else {
      return JSON.parse(list);
    }
  } catch (err) {
    return [];
  }
};

export const WishlistProvider = (props: any) => {
  const [wishlistItems, setWishlistItems] = useState(getLocalWishlistItems() as product[]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
    
    if (token) {
      // Load wishlist from API if user is logged in
      loadWishlistFromAPI();
    } else {
      // Use local storage for guest users
      localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
    }
  }, [wishlistItems, isLoggedIn]);

  const loadWishlistFromAPI = async () => {
    try {
      const wishlist = await getWishlistAPI();
      if (wishlist && wishlist.products) {
        // Note: This assumes the API returns product IDs, you might need to fetch full product details
        // For now, we'll keep the local storage approach for wishlist items structure
        const localItems = getLocalWishlistItems();
        setWishlistItems(localItems);
      }
    } catch (error) {
      console.error('Failed to load wishlist:', error);
      // Fallback to local storage
      const localItems = getLocalWishlistItems();
      setWishlistItems(localItems);
    }
  };

  // Add Product To Wishlist
  const addToWish = async (item: product) => {
    const index = wishlistItems.findIndex((wish) => wish.id === item.id);
    if (index === -1) {
      if (isLoggedIn) {
        try {
          await addToWishlistAPI(item.id.toString());
          toast.success("Product Added to Wishlist Successfully !");
          setWishlistItems([...wishlistItems, item]);
        } catch (error) {
          toast.error("Failed to add product to wishlist");
          console.error('Add to wishlist error:', error);
        }
      } else {
        // Local storage logic for guest users
        toast.success("Product Added to Wishlist Successfully !");
        setWishlistItems([...wishlistItems, item]);
      }
    } else {
      toast.error("This Product Already Added !");
    }
  };

  // Remove Product From Wishlist
  const removeFromWish = async (item: { id: number; _id?: string; }) => {
    if (isLoggedIn) {
      try {
        await removeFromWishlistAPI(item._id || item.id.toString());
        setWishlistItems(wishlistItems.filter((e) => e.id !== item.id));
        toast.error("Product Removed from Wishlist Successfully !");
      } catch (error) {
        toast.error("Failed to remove product from wishlist");
        console.error('Remove from wishlist error:', error);
      }
    } else {
      // Local storage logic for guest users
      setWishlistItems(wishlistItems.filter((e) => e.id !== item.id));
      toast.error("Product Removed from Wishlist Successfully !");
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWish,
        removeFromWish,
      }}>
      {props.children}
    </WishlistContext.Provider>
  );
};
