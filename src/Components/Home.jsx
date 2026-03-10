import React from 'react'

// React Router for navigation
import { Link } from 'react-router-dom'
// Icon imports from lucide-react
import { ArrowRight, Truck, ShieldCheck, RotateCcw, ShoppingBag, Star } from 'lucide-react'
// Product card component for displaying individual products
import ProductCard from './ProductCard'
// Product data
import { products } from '../products'

/**
 * Home component - Main landing page for the e-commerce application
 * Displays hero section, categories, featured products, and services
 */
function Home() {
    // List of product categories with icons and colors
    const categories = [
        { name: 'Electronics', icon: <ShoppingBag />, color: 'bg-blue-50 text-blue-600', count: '12 Items' },
        { name: 'Home Decor', icon: <Star />, color: 'bg-amber-50 text-amber-600', count: '24 Items' },
        { name: 'Accessories', icon: <ShoppingBag />, color: 'bg-emerald-50 text-emerald-600', count: '18 Items' },
        { name: 'Fashion', icon: <Star />, color: 'bg-rose-50 text-rose-600', count: '32 Items' },
    ]

    // Main render
    return (
        <>
            <div className="overflow-hidden">
                {/* ================= HERO SECTION ================= */}
                <section className="relative min-h-screen flex items-center pt-20 bg-slate-50">
                    {/* Decorative background shape (right) */}
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-600/5 -skew-x-12 transform origin-top-right hidden lg:block" />

                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Hero text content */}
                        <div className="hero-content space-y-8 z-10">
                            {/* New collection badge */}
                            <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-widest rounded-full">
                                New Collection 2026
                            </span>
                            {/* Main headline */}
                            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900">
                                Elevate Your <span className="text-indigo-600">Lifestyle</span> With Pure Luxury
                            </h1>
                            {/* Subheading */}
                            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                                Experience the perfect blend of modern design and premium quality. Our curated collection brings world-class products right to your doorstep.
                            </p>
                            {/* Call-to-action buttons */}
                            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                                <Link to="/shop" className="font-bold text-white p-4 bg-indigo-600 group flex items-center justify-center rounded-full">
                                    Shop Now
                                    <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                                </Link>
                                <button className="font-bold text-black p-4 bg-white group flex items-center justify-center rounded-full border-2">
                                    View Collections
                                </button>
                            </div>
                        </div>

                        {/* Hero image and decorative shapes */}
                        <div className="hero-image relative">
                            {/* Main hero image with shadow */}
                            <div className="relative z-10 aspect-square rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop"
                                    alt="Premium Lifestyle"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Animated and static background shapes for visual interest */}
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600 rounded-3xl -z-10 animate-pulse" />
                            <div className="absolute -top-10 -right-10 w-64 h-64 border-8 border-slate-200 rounded-full -z-10" />
                        </div>
                    </div>
                </section>

                {/* ================= FEATURED SECTIONS ================= */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="space-y-4 p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors bg-slate-50/50">
                            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                                <Truck size={24} />
                            </div>
                            <h3 className="text-xl font-bold">Fast Delivery</h3>
                            <p className="text-slate-500 text-sm">Free worldwide shipping on all orders over $150.</p>
                        </div>
                        <div className="space-y-4 p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors bg-slate-50/50">
                            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                                <ShieldCheck size={24} />
                            </div>
                            <h3 className="text-xl font-bold">Secure Payment</h3>
                            <p className="text-slate-500 text-sm">100% secure checkout with multiple payment options.</p>
                        </div>
                        <div className="space-y-4 p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-colors bg-slate-50/50">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                                <RotateCcw size={24} />
                            </div>
                            <h3 className="text-xl font-bold">Easy Returns</h3>
                            <p className="text-slate-500 text-sm">No questions asked return policy within 30 days.</p>
                        </div>
                    </div>
                </section>

                {/* ================= SHOP BY CATEGORY ================= */}
                <section className="py-24 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex items-end justify-between mb-12">
                            <div className="space-y-4">
                                <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Shop by Category</h2>
                                <p className="text-slate-500 max-w-lg">Explore our curated collections of high-end products across various lifestyle categories.</p>
                            </div>
                            <button className="hidden md:flex items-center text-indigo-600 font-bold hover:underline underline-offset-4">
                                View All <ArrowRight size={16} className="ml-1" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {categories.map((cat) => (
                                <div
                                    key={cat.name}
                                    className="group cursor-pointer bg-white p-8 rounded-3xl border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
                                >
                                    {/* Category icon with color */}
                                    <div className={`w-14 h-14 ${cat.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform`}>
                                        {cat.icon}
                                    </div>
                                    {/* Category name */}
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">{cat.name}</h3>
                                    {/* Item count */}
                                    <p className="text-slate-400 text-sm mb-4">{cat.count}</p>
                                    {/* Animated underline */}
                                    <div className="w-10 h-1 bg-indigo-100 group-hover:w-full transition-all duration-500" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= FEATURED PRODUCTS SECTION ================= */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex items-end justify-between mb-12">
                            <div className="space-y-4">
                                <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Featured Products</h2>
                                <p className="text-slate-500 max-w-lg">Discover our handpicked selection of premium products that define luxury living.</p>
                            </div>
                            <button className="hidden md:flex items-center text-indigo-600 font-bold hover:underline underline-offset-4">
                                View All <ArrowRight size={16} className="ml-1" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {products.slice(0, 4).map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= NEWSLETTER/CTA SECTION ================= */}
                <section className="py-24 bg-indigo-600 rounded-[3rem] mx-6 mb-24 text-white overflow-hidden relative">
                    {/* Decorative background circles */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                    {/* Newsletter content */}
                    <div className="max-w-3xl mx-auto text-center space-y-8 relative z-10 px-6">
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight">Join The Elite Circle</h2>
                        <p className="text-indigo-100 text-lg opacity-90 leading-relaxed">
                            Get early access to new collections, exclusive invitations to events, and premium tips on living a curated lifestyle.
                        </p>
                        {/* Email input and subscribe button */}
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 px-8 py-4 bg-white rounded-full sm:rounded-r-none text-slate-900 outline-none placeholder:text-slate-400"
                            />
                            <button className="px-8 py-4 bg-slate-900 text-white font-bold rounded-full sm:rounded-l-none hover:bg-black transition-colors">
                                Subscribe Now
                            </button>
                        </div>
                        <p className="text-indigo-200 text-xs">We respect your privacy. Unsubscribe anytime.</p>
                    </div>
                </section>
            </div>
        </>
    );
}

export default Home;
