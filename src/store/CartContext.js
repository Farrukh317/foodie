import React, { createContext, useState, useContext, useMemo } from 'react';
import { Alert } from 'react-native';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]); // Array of { item: {...menuItemData}, quantity: number }
  const [restaurantId, setRestaurantId] = useState(null); // ID of the restaurant the cart belongs to

  const addToCart = (item, currentRestaurantId) => {
    // Check if cart is empty or if item is from the same restaurant
    if (cartItems.length === 0 || restaurantId === currentRestaurantId) {
      setRestaurantId(currentRestaurantId); // Set restaurant ID if cart was empty
      setCartItems(prevItems => {
        const existingItem = prevItems.find(cartItem => cartItem.item.id === item.id);
        if (existingItem) {
          // Increase quantity if item already exists
          return prevItems.map(cartItem =>
            cartItem.item.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem
          );
        } else {
          // Add new item to cart
          return [...prevItems, { item: item, quantity: 1 }];
        }
      });
    } else {
      // Alert the user they can only order from one restaurant at a time
      Alert.alert(
        "Start New Cart?",
        `Your cart contains items from a different restaurant. Would you like to clear your current cart and add this item?`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Yes, Start New Cart",
            onPress: () => {
              setCartItems([{ item: item, quantity: 1 }]); // Clear cart and add new item
              setRestaurantId(currentRestaurantId); // Set the new restaurant ID
            }
          }
        ]
      );
    }
  };

  const updateQuantity = (itemId, newQuantity) => {
    setCartItems(prevItems => {
      if (newQuantity <= 0) {
        // Remove item if quantity is zero or less
        return prevItems.filter(cartItem => cartItem.item.id !== itemId);
      } else {
        // Update quantity for the specific item
        return prevItems.map(cartItem =>
          cartItem.item.id === itemId
            ? { ...cartItem, quantity: newQuantity }
            : cartItem
        );
      }
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setRestaurantId(null);
  };

  // Calculate total amount
  const totalAmount = useMemo(() => {
    return cartItems.reduce((sum, cartItem) => {
      return sum + (cartItem.item.price * cartItem.quantity);
    }, 0);
  }, [cartItems]);

  // Memoize context value
  const value = useMemo(() => ({
    cartItems,
    restaurantId,
    addToCart,
    updateQuantity,
    clearCart,
    totalAmount,
    itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0) // Total number of items
  }), [cartItems, restaurantId, totalAmount]);


  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Custom hook to use the CartContext
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};