import { useState } from 'react'
import { ProductProvider } from "./context/ProductContext";
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home';
import AddProductPage from './pages/AddProductPage';
import Cart from './pages/Cart';
import Contact from './pages/Contact';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <ProductProvider>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Agregar' element={<AddProductPage />} />
        <Route path='/carrito' element={<Cart />} />
        <Route path='/contacto' element={<Contact />} />
      </Routes>
      </BrowserRouter>
    </ProductProvider>
    </>
  )
}

export default App
