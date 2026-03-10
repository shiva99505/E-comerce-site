import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, BrowserRouter as Router } from 'react-router-dom';
import { CartProvider } from './CartContext';
import { ProductProvider } from './ProductContext';

createRoot(document.getElementById('root')).render(
<BrowserRouter>
    <ProductProvider>
        <CartProvider>
            <StrictMode>
                <App />
            </StrictMode>
        </CartProvider>
    </ProductProvider>
  </BrowserRouter>,
)
