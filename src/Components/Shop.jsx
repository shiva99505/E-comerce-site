import { useState, useMemo, useEffect, useRef } from 'react';
import { useProducts } from '../ProductContext';
import ProductCard from './ProductCard';
import { Search, Filter, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Shop = () => {
    const { products: allProducts } = useProducts();
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
    const [selectedCategories, setSelectedCategories] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('latest');
    const gridRef = useRef(null);

   
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.fade-up',
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.05,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 85%',
                    },
                    overwrite: 'auto'
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, [allProducts, searchQuery, selectedCategories, minPrice, maxPrice, sortBy]);


    const filteredAndSortedProducts = useMemo(() => {
        let result = allProducts.filter((product) => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategories === '' || selectedCategories === product.category;
            const matchesMinPrice = minPrice === '' || product.price >= minPrice;
            const matchesMaxPrice = maxPrice === '' || product.price <= maxPrice;
            return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
        });

        if (sortBy === 'lowToHigh') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'highToLow') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [allProducts, searchQuery, selectedCategories, minPrice, maxPrice, sortBy]);

    const handleCategoryChange = (category) => {
        setSelectedCategories(category);
    };

    const clearAllFilters = () => {
        setSearchQuery('');
        setSelectedCategories('');
        setMinPrice('');
        setMaxPrice('');
        setSortBy('latest');
        setSearchParams({});
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                <header className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div className="space-y-2">
                        <span className="text-indigo-600 font-bold uppercase tracking-widest text-xs">Explore Store</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight italic">Our <span className="text-indigo-600">Premium</span> Collection</h1>
                        <p className="text-slate-500 max-w-lg">Hand-picked luxury items designed for the modern lifestyle.</p>
                    </div>
                </header>

                <div className="flex flex-col lg:flex-col gap-8 lg:gap-12">
                    {/* Sidebar */}
                    <aside className="w-full lg:w-72 space-y-6">
                        {/* Clear Button */}
                        {(searchQuery || selectedCategories !== '' || minPrice !== '' || maxPrice !== '' || sortBy !== 'latest') && (
                            <button
                                onClick={clearAllFilters}
                                className="w-full flex items-center justify-center space-x-2 py-3 bg-white text-rose-500 font-bold rounded-2xl border border-rose-100 hover:bg-rose-50 transition-all shadow-sm"
                            >
                                <X size={16} />
                                <span>Clear All Filters</span>
                            </button>
                        )}

                        <div className="bg-white p-6 rounded-4xl border border-slate-100  shadow-sm lg:w-305 lg:flex lg:flex-row lg:items-start lg:gap-9 ">
                            {/* Search */}
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center">
                                    <Search size={14} className="mr-2 text-indigo-600" /> Search Products
                                </h3>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Type something..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-4 pr-10 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-medium"
                                    />
                                    {searchQuery && (
                                        <button
                                            onClick={() => setSearchQuery('')}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500"
                                        >
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Categories */}
                            <div className='lg:mx-8 my-6 lg:my-0'>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center">
                                    <Filter size={14} className="mr-2 text-indigo-600" /> Categories
                                </h3>
                                <select className=' p-4 rounded-4xl bg-slate-100 border-none ' value={selectedCategories} onChange={(e) => handleCategoryChange(e.target.value)}  >
                                    <option value="" disabled >Choose</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Home Decor">Home Decor</option>
                                    <option value="Accessories">Accessories</option>
                                    <option value="Fashion">Fashion</option>

                                </select>
                            </div>

                            {/* Price Inputs */}
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center">
                                    <SlidersHorizontal size={14} className="mr-2 text-indigo-600" /> Set Price Range
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Min ($)</label>
                                        <input
                                            type="number"
                                            placeholder="From"
                                            value={minPrice}
                                            onChange={(e) => setMinPrice(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-bold"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Max ($)</label>
                                        <input
                                            type="number"
                                            placeholder="To"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value === '' ? '' : Number(e.target.value))}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-bold"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Grid */}
                    <div className="flex-1">
                        <div className="bg-white px-8 py-5 rounded-4xl border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                            <p className="text-slate-500 text-sm font-medium">
                                Showing <span className="text-slate-900 font-bold">{filteredAndSortedProducts.length}</span> luxury products
                            </p>

                            <div className="flex items-center space-x-4">
                                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center">
                                    <ArrowUpDown size={12} className="mr-2" /> Sort By:
                                </span>
                                <div className="flex bg-slate-50 p-1 rounded-xl">
                                    <button
                                        onClick={() => setSortBy('latest')}
                                        className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${sortBy === 'latest' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-600'}`}
                                    >
                                        Latest
                                    </button>
                                    <button
                                        onClick={() => setSortBy('lowToHigh')}
                                        className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${sortBy === 'lowToHigh' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-600'}`}
                                    >
                                        Price
                                    </button>
                                    <button
                                        onClick={() => setSortBy('rating')}
                                        className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${sortBy === 'rating' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-indigo-600'}`}
                                    >
                                        Popular
                                    </button>
                                </div>
                            </div>
                        </div>

                        {filteredAndSortedProducts.length > 0 ? (
                            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {filteredAndSortedProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-slate-200">
                                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Search size={32} className="text-slate-200" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">No matching items found</h3>
                                <p className="text-slate-400 font-medium mb-8 max-w-xs mx-auto">
                                    Try adjusting your search query, price range, or clearing filters.
                                </p>
                                <button
                                    onClick={clearAllFilters}
                                    className="inline-flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;

