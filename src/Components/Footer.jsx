import React from 'react';
import Navbar from './Navbar';
import CartDrawer from './CartDrawer';
import { useLocation } from 'react-router-dom';


const Footer = ({ children }) => {
    const location = useLocation();
    const isAdminPage = location.pathname.startsWith('/admin');

    return (
        <div className="flex flex-col">
           {!isAdminPage && <Navbar />}
            {!isAdminPage && <CartDrawer />}
            <main className="grow">
                {children}
            </main>
            {!isAdminPage && (
                <footer className="bg-slate-900 text-white py-12 px-6">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold">LuxeCart</h3>
                            <p className="text-slate-400 text-sm">
                                Elevating your shopping experience with curated premium products and seamless service.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Shop</h4>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Bestsellers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Support</h4>
                            <ul className="space-y-2 text-slate-400 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Newsletter</h4>
                            <p className="text-slate-400 text-sm mb-4">Subscribe for exclusive offers and updates.</p>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="bg-slate-800 border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-indigo-500"
                                />
                                <button className="bg-indigo-600 px-4 py-2 rounded-r-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
                        © 2026 LuxeCart. All rights reserved. Built with ❤️ for the competition.
                    </div>
                </footer>
            )}
        </div>
    );
};

export default Footer;
