import React, { createContext, useState, useEffect } from 'react';
import { fetchFoodList } from '../Service/Foodservice';
import { getCartData } from '../Service/cartService';

export const StoreContext = createContext();

const StoreContextProvider = ({ children }) => {
  const [foodList, setFoodList] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // Load food list on mount
  useEffect(() => {
    const loadFoods = async () => {
      try {
        const foods = await fetchFoodList();
        setFoodList(foods);
      } catch (error) {
        console.error('Error loading foods:', error);
      }
    };
    loadFoods();
  }, []);

  // Load cart data when token changes
  useEffect(() => {
    if (token) {
      loadCartData(token);
    }
  }, [token]);

  const loadCartData = async (userToken) => {
    try {
      if (userToken) {
        const cartItems = await getCartData(userToken);
        // Assuming cartItems is an array of objects with foodId and quantity
        const cartQuantities = {};
        cartItems.forEach(item => {
          cartQuantities[item.foodId] = item.quantity;
        });
        setQuantities(cartQuantities);
      }
    } catch (error) {
      console.error('Error loading cart data:', error);
    }
  };

  const increaseQty = async (foodId) => {
    setQuantities(prev => ({
      ...prev,
      [foodId]: (prev[foodId] || 0) + 1
    }));
  };

  const decreaseQty = async (foodId) => {
    setQuantities(prev => {
      const currentQty = prev[foodId] || 0;
      if (currentQty <= 0) return prev;
      
      return {
        ...prev,
        [foodId]: currentQty - 1
      };
    });
  };

  const removeFromCart = (foodId) => {
    setQuantities(prev => {
      const newQuantities = { ...prev };
      delete newQuantities[foodId];
      return newQuantities;
    });
  };

  const value = {
    foodList,
    quantities,
    increaseQty,
    decreaseQty,
    removeFromCart,
    token,
    setToken,
    loadCartData
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;