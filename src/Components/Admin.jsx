import { useState } from 'react';
import { useProducts } from '../ProductContext';
import { LayoutDashboard, PlusCircle, Package, BarChart3, ArrowLeft, Trash2, Edit3, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Admin = () => {
    const { products, addProduct, deleteProduct } = useProducts();
    const [showForm, setShowForm] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        category: 'Electronics',
        image: '',
        images: ['', '', '', '', ''],
        description: '',
    });

    const handleAddProduct = (e) => {
        e.preventDefault();
        const validImages = newProduct.images.filter(img => img.trim() !== '');
        const primaryImage = validImages.length > 0 ? validImages[0] : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop';

        addProduct({
            name: newProduct.name,
            price: parseFloat(newProduct.price),
            category: newProduct.category,
            image: primaryImage,
            images: validImages,
            description: newProduct.description,
        });
        setNewProduct({
            name: '',
            price: '',
            category: 'Electronics',
            image: '',
            images: ['', '', '', '', ''],
            description: ''
        });
        setShowForm(false);
    };

    const handleDelete = (id) => {
        deleteProduct(id);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex">
           
            

            
            <main className="flex-1 p-10 overflow-auto">
                <header className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 pt-10">Product Management</h1>
                        <p className="text-slate-500">Overview of your store's inventory and performance.</p>
                    </div>
                    <button
                        onClick={() => setShowForm(true)}
                        className="inline-flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all "
                    >
                        <PlusCircle size={20} />
                        <span>Add New Product</span>
                    </button>
                </header>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Total Products</p>
                            <h3 className="text-3xl font-bold text-slate-900">{products.length}</h3>
                        </div>
                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                            <Package size={24} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Active Categories</p>
                            <h3 className="text-3xl font-bold text-slate-900">
                                {new Set(products.map(p => p.category)).size}
                            </h3>
                        </div>
                        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                            <Star size={24} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 text-sm font-medium mb-1">Store Rating</p>
                            <h3 className="text-3xl font-bold text-slate-900">4.8</h3>
                        </div>
                        <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                            <Star size={24} className="fill-amber-600" />
                        </div>
                    </div>
                </div>

                {/* Add Product Modal */}
                {showForm && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-100 flex items-center justify-center p-6">
                        <div className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl animate-in zoom-in duration-300">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-bold text-slate-900">Create New Product</h2>
                                <button
                                    onClick={() => setShowForm(false)}
                                    className="p-2 hover:bg-slate-100 rounded-full"
                                >
                                    <ArrowLeft className="rotate-90" />
                                </button>
                            </div>

                            <form onSubmit={handleAddProduct} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Product Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        placeholder="e.g. Premium Wireless Mouse"
                                        value={newProduct.name}
                                        onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2 font-outfit uppercase tracking-wider text-[11px]">Product Images (Up to 5)</label>
                                        <div className="space-y-3">
                                            {newProduct.images.map((img, index) => (
                                                <div key={index} className="flex items-center space-x-2">
                                                    <div className="w-8 h-8 shrink-0 bg-slate-100 rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400">
                                                        {index + 1}
                                                    </div>
                                                    <input
                                                        type="url"
                                                        className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                                                        placeholder={`Image URL ${index + 1}${index === 0 ? ' (Primary)' : ''}`}
                                                        value={img}
                                                        onChange={e => {
                                                            const updatedImages = [...newProduct.images];
                                                            updatedImages[index] = e.target.value;
                                                            setNewProduct({ ...newProduct, images: updatedImages });
                                                        }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <p className="mt-2 text-[10px] text-slate-400 font-medium italic">First valid URL will be used as the primary product image.</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 my-4">
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2 font-outfit uppercase tracking-wider text-[11px]">Price ($)</label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-bold"
                                                placeholder="99.99"
                                                value={newProduct.price}
                                                onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2 font-outfit uppercase tracking-wider text-[11px]">Category</label>
                                            <select
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-semibold"
                                                value={newProduct.category}
                                                onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                                            >
                                                <option>Electronics</option>
                                                <option>Home Decor</option>
                                                <option>Accessories</option>
                                                <option>Fashion</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                                    <textarea
                                        rows={3}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        placeholder="Tell us about the product..."
                                        value={newProduct.description}
                                        onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full inline-flex items-center justify-center space-x-2 px-6 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-md"
                                >
                                    Confirm Addition
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Product Table */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600">Product</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600 hidden sm:table-cell">Category</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600">Price</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {products.map((p) => (
                                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3">
                                            <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                                            <span className="font-bold text-slate-900">{p.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 hidden sm:table-cell">
                                        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
                                            {p.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-indigo-600">${p.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center space-x-3 text-slate-400">
                                            <button className="hover:text-indigo-600"><Edit3 size={18} /></button>
                                            <button
                                                onClick={() => handleDelete(p.id)}
                                                className="hover:text-red-500"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default Admin;
