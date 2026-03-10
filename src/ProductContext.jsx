import { createContext, useContext, useState } from 'react';
import { products as initialProducts } from './products';

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {number} price
 * @property {string} image
 * @property {string} category
 * @property {string} description
 * @property {number} rating
 */

/**
 * @typedef {Object} ProductContextValue
 * @property {Product[]} products
 * @property {(product: Omit<Product, 'id' | 'rating'>) => void} addProduct
 * @property {(id: string) => void} deleteProduct
 */

const ProductContext = createContext(/** @type {ProductContextValue | null} */ (null));

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState(initialProducts);

    const addProduct = (product) => {
        const newProduct = {
            ...product,
            id: Math.random().toString(36).substr(2, 9),
            rating: 4.5, // Default rating for new products
        };
        setProducts((prev) => [newProduct, ...prev]);
    };

    const deleteProduct = (id) => {
        setProducts((prev) => prev.filter((p) => p.id !== id));
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
};

