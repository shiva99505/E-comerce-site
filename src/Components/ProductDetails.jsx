import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../ProductContext';
import { useCart } from '../CartContext';
import { Star, Truck, ShieldCheck, ArrowLeft, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { gsap } from 'gsap';

const ProductDetails = () => {
    const { id } = useParams();
    const { products } = useProducts();
    const { addToCart } = useCart();
    const product = products.find((p) => p.id === id) || products[0];

    // Use images array if available, otherwise just the single image
    const galleryImages = product.images && product.images.length > 0 ? product.images : [product.image];
    const [activeImage, setActiveImage] = useState(galleryImages[0]);

    const handleThumbnailClick = (img) => {
        gsap.to('.main-product-image', {
            opacity: 0,
            scale: 0.95,
            duration: 0.2,
            onComplete: () => {
                setActiveImage(img);
                gsap.to('.main-product-image', {
                    opacity: 1,
                    scale: 1,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
        });
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <Link to="/shop" className="inline-flex items-center text-slate-500 hover:text-indigo-600 mb-8 font-medium transition-colors">
                    <ArrowLeft size={18} className="mr-2" /> Back to Shop
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Images Gallery */}
                    <div className="space-y-6">
                        <div className="aspect-4/5 ounded-[2.5rem] overflow-hidden bg-slate-50 border border-slate-100 shadow-2xl shadow-slate-200/50 relative group">
                            <img
                                src={activeImage}
                                alt={product.name}
                                className="w-full h-full object-cover main-product-image"
                            />

                            {galleryImages.length > 1 && (
                                <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => {
                                            const idx = galleryImages.indexOf(activeImage);
                                            const prev = idx > 0 ? galleryImages[idx - 1] : galleryImages[galleryImages.length - 1];
                                            handleThumbnailClick(prev);
                                        }}
                                        className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-900 shadow-lg hover:bg-indigo-600 hover:text-white transition-all"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        onClick={() => {
                                            const idx = galleryImages.indexOf(activeImage);
                                            const next = idx < galleryImages.length - 1 ? galleryImages[idx + 1] : galleryImages[0];
                                            handleThumbnailClick(next);
                                        }}
                                        className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-900 shadow-lg hover:bg-indigo-600 hover:text-white transition-all"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {galleryImages.length > 1 && (
                            <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                                {galleryImages.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleThumbnailClick(img)}
                                        className={`w-20 h-20 rounded-2xl shrink-0 overflow-hidden border-2 transition-all ${activeImage === img ? 'border-indigo-600 scale-105 shadow-md' : 'border-transparent hover:border-indigo-200'
                                            }`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <span className="px-4 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest rounded-full">
                                {product.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                                {product.name}
                            </h1>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center text-yellow-500">
                                    <Star size={20} className="fill-yellow-500" />
                                    <Star size={20} className="fill-yellow-500" />
                                    <Star size={20} className="fill-yellow-500" />
                                    <Star size={20} className="fill-yellow-500" />
                                    <Star size={20} className="fill-slate-200 text-slate-200" />
                                </div>
                                <span className="text-sm font-bold text-slate-400">({product.rating} / 5.0)</span>
                            </div>
                        </div>

                        <div className="text-3xl font-bold text-indigo-600">
                            ${product.price.toFixed(2)}
                        </div>

                        <p className="text-lg text-slate-500 leading-relaxed italic">
                            "{product.description}"
                        </p>

                        <div className="space-y-6 pt-6 border-t border-slate-100">
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="inline-flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all flex-1  justify-center "
                                >
                                    <ShoppingCart size={20} />
                                    <span>Add to Cart</span>
                                </button>
                                <button className="p-4 rounded-xl border border-slate-200 hover:border-indigo-600 text-slate-400 hover:text-indigo-600 transition-all">
                                    <Star size={24} />
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
                                    <Truck className="text-indigo-600" size={24} />
                                    <div>
                                        <h4 className="text-sm font-bold">Free Delivery</h4>
                                        <p className="text-xs text-slate-500">Orders over $150</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
                                    <ShieldCheck className="text-indigo-600" size={24} />
                                    <div>
                                        <h4 className="text-sm font-bold">Secure Warranty</h4>
                                        <p className="text-xs text-slate-500">2 Year Protection</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
