// src/context/ProductContext.jsx
import { createContext, useState, useContext } from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([
    // tus productos de ejemplo (puedes dejarlos o borrarlos)
    {
      id: 1,
      name: "Mate de cerámica",
      price: 4500,
      description: "Mate imperial con virola de alpaca",
      image: "https://images.unsplash.com/photo-1587316446986-9e805e941017?w=400"
    },
    {
      id: 2,
      name: "Poncho de lana",
      price: 18500,
      description: "Tejido a mano en telar, 100% lana de oveja",
      image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=400"
    }
  ]);

  const [cart, setCart] = useState([]); // ← NUEVO: carrito

  const addProduct = (newProduct) => {
    setProducts(prev => [...prev, { ...newProduct, id: Date.now() }]);
  };

  // Funciones del carrito
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev =>
      prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item)
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <ProductContext.Provider value={{
      products,
      addProduct,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => useContext(ProductContext);