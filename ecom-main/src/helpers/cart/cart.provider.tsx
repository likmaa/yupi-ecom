import React, { useState, useEffect } from "react";
import { CartContext } from "./cart.context";
import { product } from "../interfaces/product";
import { toast } from "react-toastify";
import { addToCartAPI, getCartAPI, updateCartItemAPI, removeFromCartAPI, Cart, CartItem } from "@/services/apiService";

const getLocalCartItems = () => {
  try {
    const list = localStorage.getItem("cartList");
    if (list === null) {
      return [];
    } else {
      return JSON.parse(list);
    }
  } catch (err) {
    return [];
  }
};

const transformCartItemToProduct = (cartItem: CartItem): product => {
  const productData = typeof cartItem.productId === 'object' ? cartItem.productId : null;
  
  // Transform ProductImage[] to ImageType[]
  const transformedImages = productData?.images?.map(img => ({
    image_id: img.image_id || 0,
    id: Number(img.id) || 0,
    alt: img.alt || '',
    src: img.src || ''
  })) || [];
  
  return {
    id: Number(productData?._id?.replace(/\D/g, '') || cartItem._id?.replace(/\D/g, '') || 0),
    // _id: productData?._id || cartItem._id,
    title: productData?.title || 'Product',
    price: cartItem.price,
    qty: cartItem.quantity,
    total: cartItem.price * cartItem.quantity,
    images: transformedImages,
    stock: productData?.stock || 0,
    // cartItemId: cartItem._id,
    description: productData?.description || '',
    type: productData?.type || '',
    brand: productData?.brand || '',
    category: productData?.category || '',
    new: productData?.new || false,
    sale: productData?.sale || false,
    discount: productData?.discount || 0,
    variants: [],
    createdAt: new Date()
  };
};

export const CartProvider = (props: any) => {
  const [cartItems, setCartItems] = useState(getLocalCartItems() as product[]);
  const [cartTotal, setCartTotal] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const wasLoggedIn = isLoggedIn;
    setIsLoggedIn(!!token);
    
    if (token && !wasLoggedIn) {
      // User just logged in - load cart from API
      loadCartFromAPI();
    } else if (!token && wasLoggedIn) {
      // User just logged out - clear cart and use local storage
      setCartItems(getLocalCartItems());
    } else if (token) {
      // User is logged in - load from API
      loadCartFromAPI();
    } else {
      // Guest user - use local storage
      const localItems = getLocalCartItems();
      setCartItems(localItems);
      const Total = localItems.reduce((a:any, b:any) => +a + +b.total, 0);
      setCartTotal(Total);
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      const Total = cartItems.reduce((a, b) => +a + +b.total, 0);
      setCartTotal(Total);
      localStorage.setItem("cartList", JSON.stringify(cartItems));
    }
  }, [cartItems, isLoggedIn]);

  const loadCartFromAPI = async () => {
    try {
      const cart = await getCartAPI();
      if (cart && cart.cartItem && cart.cartItem.length > 0) {
        const transformedItems = cart.cartItem.map(transformCartItemToProduct);
        setCartItems(transformedItems);
        setCartTotal(cart.totalPriceAfterDiscount || cart.totalPrice);
      } else {
        setCartItems([]);
        setCartTotal(0);
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
      // Fallback to local storage
      const localItems = getLocalCartItems();
      setCartItems(localItems);
    }
  };

  // Add Product To Cart
  const addToCart = async (item: any) => {
    if (isLoggedIn) {
      try {
        await addToCartAPI(item._id || item.id, 1);
        await loadCartFromAPI();
        toast.success("Product Added to Cart Successfully !");
      } catch (error) {
        toast.error("Failed to add product to cart");
        console.error('Add to cart error:', error);
      }
    } else {
      // Local storage logic for guest users
      toast.success("Product Added to Cart Successfully !");
      const index = cartItems.findIndex((itm) => itm.id === item.id);

      if (index !== -1) {
        const product = cartItems[index];
        const quantity = product.qty ? product.qty + 1 : 1;
        cartItems[index] = { ...product, ...item, qty: quantity, total: item.price * quantity };
        setCartItems([...cartItems]);
      } else {
        const product = { ...item, qty: 1, total: item.price };
        setCartItems([...cartItems, product]);
      }
    }
  };

  // Update Product Quantity
  const updateQty = async (item: any, quantity: number) => {
    if (quantity >= 1) {
      if (isLoggedIn) {
        try {
          // Use the product ID for the API call, not the cart item ID
          const productId = item._id || item.id;
          await updateCartItemAPI(productId, quantity);
          await loadCartFromAPI();
          toast.info("Product Quantity Updated !");
        } catch (error) {
          toast.error("Failed to update quantity");
          console.error('Update quantity error:', error);
        }
      } else {
        // Local storage logic for guest users
        const index = cartItems.findIndex((itm) => itm.id === item.id);
        if (index !== -1) {
          const product = cartItems[index];
          cartItems[index] = { ...product, ...item, qty: quantity, total: item.price * quantity };
          setCartItems([...cartItems]);
          toast.info("Product Quantity Updated !");
        } else {
          const product = { ...item, qty: quantity, total: item.price * quantity };
          setCartItems([...cartItems, product]);
          toast.success("Product Added Updated !");
        }
      }
    } else {
      toast.error("Enter Valid Quantity !");
    }
  };

  // Remove Product From Cart
  const removeFromCart = async (item: { id: number; _id?: string; cartItemId?: string; }) => {
    if (isLoggedIn) {
      try {
        // Use cartItemId if available, otherwise use the item ID
        const itemId = item.cartItemId || item._id || item.id.toString();
        await removeFromCartAPI(itemId);
        await loadCartFromAPI();
        toast.error("Product Removed from Cart Successfully !");
      } catch (error) {
        toast.error("Failed to remove product from cart");
        console.error('Remove from cart error:', error);
      }
    } else {
      // Local storage logic for guest users
      const updatedItems = cartItems.filter((e) => e.id !== item.id);
      setCartItems(updatedItems);
      const newTotal = updatedItems.reduce((a, b) => +a + +b.total, 0);
      setCartTotal(newTotal);
      toast.error("Product Removed from Cart Successfully !");
    }
  };

  const emptyCart = () => {
    setCartItems([]);
    setCartTotal(0);
    if (!isLoggedIn) {
      localStorage.removeItem("cartList");
    }
  };

  // Sync local cart with backend when user logs in
  const syncCartWithBackend = async () => {
    const localItems = getLocalCartItems();
    if (localItems.length > 0) {
      try {
        // Add each local item to backend cart
        for (const item of localItems) {
          await addToCartAPI(item._id || item.id, item.qty || 1);
        }
        // Clear local storage after sync
        localStorage.removeItem("cartList");
        // Reload cart from backend
        await loadCartFromAPI();
        toast.success("Cart synced successfully!");
      } catch (error) {
        console.error('Failed to sync cart:', error);
      }
    }
  };

  // Method to refresh cart (useful after login/logout)
  const refreshCart = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await loadCartFromAPI();
    } else {
      const localItems = getLocalCartItems();
      setCartItems(localItems);
      const Total = localItems.reduce((a:any, b:any) => +a + +b.total, 0);
      setCartTotal(Total);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartTotal,
        addToCart,
        updateQty,
        removeFromCart,
        emptyCart,
        refreshCart,
        syncCartWithBackend,
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
};
