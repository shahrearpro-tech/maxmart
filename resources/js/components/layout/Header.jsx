import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import MiniCart from '../MiniCart';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '@iconify/react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showUserMenu, setShowUserMenu] = useState(false);

    const { cartCount, openCart } = useCart();
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu and user menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setShowUserMenu(false);
    }, [location.pathname]);

    useEffect(() => {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const savedDark = localStorage.getItem('nexmart-dark-mode');
        const shouldBeDark = savedDark === 'true' || (!savedDark && prefersDark);
        setIsDark(shouldBeDark);
        document.documentElement.classList.toggle('dark', shouldBeDark);
    }, []);

    const toggleDarkMode = () => {
        const next = !isDark;
        setIsDark(next);
        document.documentElement.classList.toggle('dark', next);
        localStorage.setItem('nexmart-dark-mode', next);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
        navigate('/');
    };

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
        { name: 'Vendors', href: '/vendors' },
        { name: 'Flash Sales', href: '/flash-sales' },
    ];

    const isActive = (href) => {
        if (href === '/') return location.pathname === '/';
        return location.pathname.startsWith(href);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ${isScrolled
                ? 'bg-white/70 backdrop-blur-2xl border-b border-black/5 py-2'
                : 'bg-gradient-to-b from-black/80 via-black/20 to-transparent py-6'
                }`}
        >
            <div className="container max-w-[1400px]">
                <div className="flex items-center justify-between h-16">
                    {/* Brand Identity - Architectural Wordmark */}
                    <Link to="/" className="flex items-center gap-3 group shrink-0">
                        <div className={`flex flex-col overflow-hidden leading-none transition-colors duration-1000 ${isScrolled ? 'text-black' : 'text-white'}`}>
                            <span className="text-2xl font-black tracking-tighter uppercase relative">
                                NexMart
                                <span className={`absolute -right-2 bottom-1 w-1.5 h-1.5 rounded-full transition-colors duration-1000 ${isScrolled ? 'bg-black' : 'bg-white'}`} />
                            </span>
                            <span className="text-[7px] font-black tracking-[0.5em] uppercase opacity-50 mt-1">Archival System</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`text-[10px] uppercase tracking-[0.4em] font-black transition-all duration-700 relative py-2 overflow-hidden group/nav ${isActive(link.href)
                                    ? (isScrolled ? 'text-black' : 'text-white')
                                    : (isScrolled ? 'text-gray-400 hover:text-black' : 'text-white/50 hover:text-white')
                                    }`}
                            >
                                <span className="relative z-10">{link.name}</span>
                                <span className={`absolute bottom-0 left-0 h-px bg-current transition-all duration-700 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover/nav:w-full'}`} />
                            </Link>
                        ))}
                    </nav>

                    {/* Right-Side Actions */}
                    <div className="flex items-center gap-4 relative z-10">
                        {/* Elegant Search Engine */}
                        <form onSubmit={handleSearch} className="hidden md:flex relative group/search mr-4">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Query the archive..."
                                className={`w-10 focus:w-64 bg-transparent border-b text-[10px] font-black uppercase tracking-[0.2em] px-0 py-2 transition-all duration-700 focus:outline-none placeholder:opacity-0 focus:placeholder:opacity-50 cursor-pointer focus:cursor-text
                                ${isScrolled 
                                    ? 'border-transparent focus:border-black text-black placeholder:text-gray-400' 
                                    : 'border-transparent focus:border-white/40 text-white placeholder:text-white/40'}`}
                            />
                            <button type="submit" className={`absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center transition-colors duration-700 pointer-events-none group-focus-within/search:pointer-events-auto ${isScrolled ? 'text-gray-400 group-focus-within/search:text-black' : 'text-white/50 group-focus-within/search:text-white'}`}>
                                <Icon icon="solar:magnifer-linear" className="w-5 h-5" />
                            </button>
                        </form>

                        {/* Cart */}
                        <button
                            onClick={openCart}
                            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-700 relative group/cart hover:scale-105
                            ${isScrolled ? 'hover:bg-black/5 text-black' : 'hover:bg-white/10 text-white'}`}
                        >
                            <Icon icon="solar:cart-large-linear" className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className={`absolute -top-1 -right-1 w-4 h-4 text-[9px] font-black rounded-full flex items-center justify-center shadow-lg transition-colors duration-700
                                ${isScrolled ? 'bg-black text-white' : 'bg-white text-black'}`}>
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </button>

                        {/* User Hub */}
                        <div className="relative hidden md:block ml-2">
                            {isAuthenticated ? (
                                <>
                                    <button
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        className={`h-10 px-4 rounded-full flex items-center gap-3 transition-all duration-700 group border
                                        ${isScrolled ? 'border-black/10 hover:border-black/30 hover:bg-black/5' : 'border-white/10 hover:border-white/30 hover:bg-white/10'}`}
                                    >
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center font-black text-[9px] transition-colors duration-700
                                        ${isScrolled ? 'bg-black text-white' : 'bg-white text-black'}`}>
                                            {user?.name?.[0]?.toUpperCase() || 'U'}
                                        </div>
                                        <span className={`text-[10px] uppercase font-black tracking-widest transition-colors duration-700
                                        ${isScrolled ? 'text-black' : 'text-white'}`}>
                                            {user?.name?.split(' ')[0]}
                                        </span>
                                    </button>
                                    
                                    {showUserMenu && (
                                        <div className="absolute right-0 top-full mt-6 w-64 bg-white/90 backdrop-blur-3xl border border-black/5 shadow-2xl rounded-[24px] py-4 z-50 animate-fade-in-up">
                                            <div className="px-6 py-4 border-b border-black/5 mb-2">
                                                <p className="text-[11px] font-black uppercase tracking-widest text-black mb-1">{user?.name}</p>
                                                <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest truncate">{user?.email}</p>
                                            </div>
                                            <Link to="/dashboard" className="flex items-center gap-4 px-6 py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-black hover:bg-gray-50 transition-all">
                                                <Icon icon="solar:shield-user-bold" className="w-4 h-4" />
                                                Command Center
                                            </Link>
                                            <Link to="/dashboard/orders" className="flex items-center gap-4 px-6 py-3 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-black hover:bg-gray-50 transition-all">
                                                <Icon icon="solar:box-minimalistic-bold" className="w-4 h-4" />
                                                Acquisitions
                                            </Link>
                                            <div className="h-px bg-black/5 my-3" />
                                            <button onClick={handleLogout} className="w-full flex items-center gap-4 px-6 py-3 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 transition-all">
                                                <Icon icon="solar:logout-2-bold" className="w-4 h-4" />
                                                Terminate Protocol
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <Link to="/login" className={`h-10 px-8 rounded-full text-[10px] uppercase font-black tracking-[0.2em] flex items-center justify-center transition-all duration-700 border
                                ${isScrolled ? 'bg-black text-white border-transparent hover:bg-transparent hover:text-black hover:border-black' : 'bg-white text-black border-transparent hover:bg-transparent hover:text-white hover:border-white'}`}>
                                    Access
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`lg:hidden w-10 h-10 flex items-center justify-center transition-colors duration-700
                            ${isScrolled ? 'text-black' : 'text-white'}`}
                        >
                            <Icon icon={isMobileMenuOpen ? "solar:close-square-linear" : "solar:hamburger-menu-linear"} className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu - Immersive Takeover */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden fixed inset-0 top-[72px] bg-white/95 backdrop-blur-3xl z-40 p-6 flex flex-col animate-fade-in shadow-2xl">
                        <form onSubmit={handleSearch} className="mb-8">
                            <div className="relative border-b border-black">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search archive..."
                                    className="w-full bg-transparent py-4 text-[12px] font-black uppercase tracking-[0.3em] text-black focus:outline-none placeholder:text-gray-400"
                                />
                                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-black">
                                    <Icon icon="solar:magnifer-linear" className="w-6 h-6" />
                                </button>
                            </div>
                        </form>
                        <nav className="flex flex-col gap-6 flex-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`text-2xl font-black uppercase tracking-tighter ${isActive(link.href) ? 'text-black' : 'text-gray-400'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-auto pt-8 border-t border-black/10">
                            {isAuthenticated ? (
                                <div className="space-y-4">
                                    <Link to="/dashboard" className="block text-[11px] font-black text-black uppercase tracking-widest">Command Center</Link>
                                    <button onClick={handleLogout} className="block text-[11px] font-black text-red-500 uppercase tracking-widest">Terminate Session</button>
                                </div>
                            ) : (
                                <Link to="/login" className="block w-full py-5 text-center bg-black text-white text-[11px] font-black uppercase tracking-widest rounded-full">
                                    Authenticate
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
            <MiniCart />
        </header>
    );
};

export default Header;
