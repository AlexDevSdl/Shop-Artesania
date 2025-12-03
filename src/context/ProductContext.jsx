import { createContext, useState, useContext } from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([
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

  const addProduct = (newProduct) => {
    setProducts(prev => [
      ...prev,
      { ...newProduct, id: Date.now() }
    ]);
  };

  return (
    <ProductContext.Provider value={{ products, addProduct }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => useContext(ProductContext);