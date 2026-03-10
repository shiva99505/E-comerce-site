import { ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '../CartContext';
import { Link, useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 fade-up">
            {/* Image Container */}
            <div
                className="relative aspect-4/5 overflow-hidden bg-slate-100 cursor-pointer"
                onClick={() => navigate(`/product/${product.id}`)}
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                    <Link
                        to={`/product/${product.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-3 bg-white rounded-full text-slate-900 hover:bg-indigo-600 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                    >
                        <Eye size={20} />
                    </Link>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                        }}
                        className="p-3 bg-white rounded-full text-slate-900 hover:bg-indigo-600 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                    >
                        <ShoppingCart size={20} />
                    </button>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                        {product.category}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-1">
                        <Star size={14} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-semibold text-slate-500">{product.rating}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-400">In Stock</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-1 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {product.name}
                </h3>

                <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-indigo-600">${product.price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="text-xs font-bold text-slate-900 underline underline-offset-4 hover:text-indigo-600 transition-colors"
                    >
                        Quick Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
