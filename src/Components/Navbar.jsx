import { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';
import { useCart } from '../CartContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';


function cn(...inputs) {
    return inputs.filter(Boolean).join(' ');
}

const Navbar = () => {
    const { totalItems, setIsCartOpen } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'Admin', path: '/admin' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
                isScrolled ? 'glass py-3 shadow-md backdrop-blur-xl bg-[#ffffff00]' : 'bg-transparent  py-4'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
             
             
                <Link to="/" className="text-2xl font-bold tracking-tighter text-indigo-600">
                    Luxe<span className="text-slate-900">Cart</span>
                </Link>


                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={cn(
                                'text-sm font-bold transition-all hover:text-indigo-600',
                                location.pathname === link.path ? 'text-indigo-600 underline underline-offset-8' : 'text-slate-600'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

               
                <div className="flex items-center space-x-5">
                  

                    <div className={cn(
                        "absolute top-0 left-0 w-full h-full glass transition-all duration-300 flex items-center px-6 z-20",
                        isSearchOpen ? "opacity-100 translate-y-0 bg-white" : "opacity-0 -translate-y-full pointer-events-none"
                    )}>
                        <form onSubmit={handleSearch} className="w-full max-w-4xl mx-auto flex items-center">
                            <Search className="text-slate-400 mr-4" size={24} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search premium products..."
                                className="flex-1 bg-transparent text-xl font-medium outline-none text-slate-900 border-none ring-0 placeholder:text-slate-300"
                                autoFocus={isSearchOpen}
                            />
                            <button
                                type="button"
                                onClick={() => setIsSearchOpen(false)}
                                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                            >
                                <X size={24} className="text-slate-600" />
                            </button>
                        </form>
                    </div>

                    <button
                        onClick={() => setIsSearchOpen(true)}
                        className="p-2 text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                        <Search size={20} />
                    </button>
                    <button className="p-2 text-slate-600 hover:text-indigo-600 transition-colors hidden md:block">
                        <User size={20} />
                    </button>
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="p-2 text-slate-600 hover:text-indigo-600 transition-colors relative"
                    >
                        <ShoppingCart size={20} />
                        {totalItems > 0 && (
                            <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-bounce">
                                {totalItems}
                            </span>
                        )}
                    </button>
                    <button
                        className="md:hidden p-2 text-slate-600"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

          
            {isMobileMenuOpen && (
                <div className="md:hidden glass absolute top-full left-0 right-0 border-t border-slate-100 p-6 animate-in slide-in-from-top duration-300">
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-lg font-bold text-slate-700 hover:text-indigo-600"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
