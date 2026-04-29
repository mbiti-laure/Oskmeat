import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Packs from './pages/Packs';
import Events from './pages/Events';
import Preorder from './pages/Preorder';
import Cart from './pages/Cart';
import './index.css';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/produits" element={<Products />} />
              <Route path="/packs" element={<Packs />} />
              <Route path="/evenements" element={<Events />} />
              <Route path="/precommande" element={<Preorder />} />
              <Route path="/panier" element={<Cart />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
