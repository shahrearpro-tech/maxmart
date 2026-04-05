import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Header, Footer, ProductCard, QuickViewModal, ProductCardSkeleton, Button, Badge } from '../components';
import { Icon } from '@iconify/react';
import { vendors, products as mockProducts } from '../data/mockData';

// Sample product data
const sampleProducts = [
    {
        id: 1,
        name: 'Premium Wireless Headphones with ANC',
        slug: 'premium-wireless-headphones-anc',
        vendor: { name: 'TechStore', slug: 'techstore' },
        price: 249.99,
        originalPrice: 349.99,
        rating: 4.8,
        reviewCount: 1247,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        stock: 15,
    },
    {
        id: 2,
        name: 'Smart Watch Pro - Titanium Edition',
        slug: 'smart-watch-pro-titanium',
        vendor: { name: 'GadgetWorld', slug: 'gadgetworld' },
        price: 599.00,
        originalPrice: 699.00,
        rating: 4.9,
        reviewCount: 856,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        stock: 8,
    },
    {
        id: 3,
        name: 'Minimalist Leather Wallet',
        slug: 'minimalist-leather-wallet',
        vendor: { name: 'LeatherCraft', slug: 'leathercraft' },
        price: 79.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 432,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
        stock: 25,
    },
    {
        id: 4,
        name: 'Organic Cotton T-Shirt Pack',
        slug: 'organic-cotton-tshirt-pack',
        vendor: { name: 'EcoWear', slug: 'ecowear' },
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.6,
        reviewCount: 218,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
        stock: 3,
    },
    {
        id: 5,
        name: 'Ceramic Pour-Over Coffee Set',
        slug: 'ceramic-pour-over-coffee-set',
        vendor: { name: 'HomeArtisan', slug: 'homeartisan' },
        price: 89.00,
        originalPrice: 119.00,
        rating: 4.9,
        reviewCount: 156,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
        stock: 12,
    },
    {
        id: 6,
        name: 'Mechanical Keyboard - Cherry MX',
        slug: 'mechanical-keyboard-cherry-mx',
        vendor: { name: 'KeyTech', slug: 'keytech' },
        price: 179.99,
        originalPrice: null,
        rating: 4.8,
        reviewCount: 934,
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop',
        stock: 20,
    },
    {
        id: 7,
        name: 'Vintage Polaroid Camera',
        slug: 'vintage-polaroid-camera',
        vendor: { name: 'RetroTech', slug: 'retrotech' },
        price: 129.99,
        originalPrice: 159.99,
        rating: 4.5,
        reviewCount: 287,
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop',
        stock: 7,
    },
    {
        id: 8,
        name: 'Aromatherapy Diffuser Set',
        slug: 'aromatherapy-diffuser-set',
        vendor: { name: 'WellnessHub', slug: 'wellnesshub' },
        price: 64.99,
        originalPrice: null,
        rating: 4.7,
        reviewCount: 521,
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop',
        stock: 30,
    },
];

// Categories data
const categories = [
    { name: 'Electronics', icon: 'solar:iphone-linear', slug: 'electronics' },
    { name: 'Fashion', icon: 'solar:t-shirt-linear', slug: 'fashion' },
    { name: 'Home & Living', icon: 'solar:home-2-linear', slug: 'home-living' },
    { name: 'Beauty', icon: 'solar:magic-stick-3-linear', slug: 'beauty' },
    { name: 'Sports', icon: 'solar:basketball-linear', slug: 'sports' },
    { name: 'Books', icon: 'solar:notebook-linear', slug: 'books' },
    { name: 'Toys', icon: 'solar:gamepad-linear', slug: 'toys' },
    { name: 'Food', icon: 'solar:cup-hot-linear', slug: 'food' },
];

// Flash sale data
const flashSaleProducts = sampleProducts.slice(0, 4);

// Vendor spotlight data
// Use centralized vendor data for spotlight
const featuredVendorsList = vendors.slice(0, 4).map((v, i) => ({
    id: i + 1,
    name: v.name,
    slug: v.slug,
    tagline: v.tagline,
    rating: v.rating,
    products: 120 + (i * 45), // Mock count
    image: v.banner
}));

const HeroSlider = () => {
    const [sliders, setSliders] = useState([]);
    const [current, setCurrent] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/active-sliders')
            .then(res => {
                setSliders(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (sliders.length <= 1) return;
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % sliders.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [sliders]);

    if (loading) return (
        <div className="h-[70vh] md:h-[100vh] bg-[#050505] animate-pulse" />
    );

    if (sliders.length === 0) return null;

    return (
        <section className="relative h-[80vh] md:h-[100vh] overflow-hidden group bg-[#050505]">
            {/* Film Grain Texture Overlay */}
            <div className="absolute inset-0 z-20 pointer-events-none opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAwIDIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC42IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIiBvcGFjaXR5PSIwLjM1Ii8+PC9zdmc+')] mix-blend-overlay"></div>

            {/* Slides */}
            {sliders.map((slider, index) => (
                <div
                    key={slider.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
                >
                    {/* Complex Background Split */}
                    <div className="absolute inset-0 flex">
                        <div className={`w-full md:w-[65%] h-full relative overflow-hidden transition-transform duration-[1.5s] delay-100 ${index === current ? 'scale-100' : 'scale-110'}`}>
                            <div className="absolute inset-0 bg-black/40 z-10" />
                            <img
                                src={slider.image}
                                alt={slider.title}
                                className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-[2s]"
                            />
                            {/* Blueprint Vertical Line */}
                            <div className="absolute right-0 top-0 bottom-0 w-px bg-white/20 z-20 hidden md:block" />
                        </div>
                        <div className="hidden md:block w-[35%] h-full bg-[#050505] relative overflow-hidden">
                            <div className={`absolute -left-[50%] top-0 bottom-0 w-[150%] h-full opacity-30 transition-transform duration-[2s] ${index === current ? 'translate-x-[20%]' : 'translate-x-[50%]'}`}>
                                <img
                                    src={slider.image}
                                    alt={slider.title}
                                    className="w-full h-full object-cover filter blur-[20px]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Layer */}
                    <div className="absolute inset-0 z-30 flex flex-col justify-center">
                        <div className="container max-w-[1400px]">
                            <div className="max-w-4xl relative">
                                {/* Structural Coordinates */}
                                <div className={`flex items-center gap-4 mb-10 transition-all duration-[1.5s] delay-300 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                    <span className="w-16 h-px bg-white" />
                                    <span className="text-white text-[8px] font-black uppercase tracking-[0.5em] flex gap-4 items-center">
                                        [ SYS.ARCHIVE ] <Icon icon="solar:record-circle-bold" className="w-2 h-2 text-white animate-pulse" />
                                    </span>
                                </div>
                                
                                {/* Monolithic Title with Clip-Path staggering */}
                                <h1 className="text-6xl md:text-8xl lg:text-[140px] font-black text-white tracking-tighter leading-[0.85] mb-8 uppercase mix-blend-difference relative">
                                    {slider.title.split(' ').map((word, i) => (
                                        <span key={i} className="block overflow-hidden pb-2">
                                            <span className={`block transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] ${index === current ? 'translate-y-0' : 'translate-y-[120%]'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                                                {word}
                                            </span>
                                        </span>
                                    ))}
                                </h1>
                                
                                <p className={`text-lg md:text-xl text-white/50 font-black tracking-widest uppercase mb-12 max-w-xl leading-relaxed transition-all duration-[1s] delay-700 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                    {slider.subtitle}
                                </p>
                                
                                <div className={`flex flex-wrap gap-4 transition-all duration-1000 delay-1000 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                    <Link
                                        to={slider.button_link || '/shop'}
                                        className="relative group overflow-hidden inline-flex items-center gap-6 px-10 py-5 bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] rounded-[3px] transition-all duration-700 hover:bg-black hover:text-white border border-white"
                                    >
                                        <span className="relative z-10">{slider.button_text || 'Enter Archive'}</span>
                                        <div className="relative z-10 w-8 h-8 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-700 group-hover:-rotate-45">
                                            <Icon icon="solar:arrow-right-up-bold" className="w-4 h-4" />
                                        </div>
                                        {/* Hover wipe effect */}
                                        <div className="absolute inset-0 bg-black -translate-x-full transition-transform duration-700 group-hover:translate-x-0 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Architecture: Perimeter Borders */}
            <div className="absolute inset-y-0 left-12 w-px bg-white/10 z-30 hidden xl:block" />
            <div className="absolute inset-x-0 bottom-24 h-px bg-white/10 z-30 hidden xl:block" />

            {/* Navigation and Blueprint Data */}
            {sliders.length > 1 && (
                <div className="absolute bottom-0 left-0 right-0 z-40 bg-black/40 backdrop-blur-md border-t border-white/10 hidden md:flex h-24 items-center">
                    <div className="container max-w-[1400px] flex items-center justify-between pointer-events-auto">
                        
                        {/* Tracker */}
                        <div className="flex items-center gap-8 w-1/3">
                            <div className="text-white text-[10px] font-black tracking-[0.4em] uppercase">
                                <span className="text-white text-lg tracking-tighter">{(current + 1).toString().padStart(2, '0')}</span> 
                                <span className="text-white/30 mx-2">/</span> 
                                <span className="text-white/30">{sliders.length.toString().padStart(2, '0')}</span>
                            </div>
                            <div className="flex-1 h-px bg-white/20 relative overflow-hidden">
                                    <div 
                                        className="absolute top-0 bottom-0 left-0 bg-white transition-all duration-[6s] ease-linear"
                                        style={{ width: `${sliders.length > 0 ? 100 : 0}%`, transform: `translateX(${current === -1 ? '-100%' : '0'})` }}
                                        key={current} // Resets animation on change
                                    />
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex gap-4">
                            <button
                                onClick={() => setCurrent(prev => (prev - 1 + sliders.length) % sliders.length)}
                                className="w-12 h-12 flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-500 rounded-[3px]"
                            >
                                <Icon icon="solar:round-alt-arrow-left-linear" className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setCurrent(prev => (prev + 1) % sliders.length)}
                                className="w-12 h-12 flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-500 rounded-[3px]"
                            >
                                <Icon icon="solar:round-alt-arrow-right-linear" className="w-5 h-5" />
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </section>
    );
};

const Home = () => {
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 32, seconds: 15 });
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [flashProducts, setFlashProducts] = useState([]);
    const [featuredVendors, setFeaturedVendors] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loadingVendors, setLoadingVendors] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [featuredRes, flashRes, vendorsRes] = await Promise.all([
                    axios.get('/api/products/featured'),
                    axios.get('/api/products?page=1'),
                    axios.get('/api/vendors/featured')
                ]);
                setFeaturedProducts(featuredRes.data);
                setFlashProducts(flashRes.data.data.slice(0, 4));
                setFeaturedVendors(vendorsRes.data);
                setLoadingProducts(false);
                setLoadingVendors(false);
            } catch (error) {
                console.error('Failed to fetch home data:', error);
                setLoadingProducts(false);
                setLoadingVendors(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="bg-[#FAFAFA]">
            <Header />

            <main className="min-h-screen pt-0">
                <HeroSlider />

                {/* Trending Marquee */}
                <div className="bg-[#050505] py-5 overflow-hidden whitespace-nowrap border-y border-white/5 relative z-10">
                    <div className="flex animate-marquee gap-16 items-center">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="flex gap-16 items-center">
                                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/50">Curated Exhibitions</span>
                                <Icon icon="solar:square-academic-cap-2-bold" className="w-3 h-3 text-white/20" />
                                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/50">Global Artisan Fulfillment</span>
                                <Icon icon="solar:buildings-bold" className="w-3 h-3 text-white/20" />
                                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/50">Archival Elite Memberships</span>
                                <Icon icon="solar:shield-keyhole-bold" className="w-3 h-3 text-white/20" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Categories Overhaul */}
                <section className="py-32 bg-[#FAFAFA] relative overflow-hidden">
                    {/* Decorative Grid */}
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik02MCAwaC0xdjYwSDBWMGgxdjU5aDU5VjB6IiBmaWxsPSJyZ2JhKDAsMCwwLDAuMDIpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+')] opacity-50" />
                    
                    <div className="container relative z-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
                            <div>
                                <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-black leading-none uppercase mix-blend-difference">Archives</h2>
                                <p className="text-gray-500 font-black tracking-[0.4em] uppercase text-[9px] flex items-center gap-4">
                                    <span className="w-8 h-px bg-black/20" />
                                    Architectural Taxonomy
                                </p>
                            </div>
                            <Link to="/categories" className="group flex items-center gap-4 px-10 py-5 bg-white text-black border border-black/5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all duration-500 shadow-xl shadow-black/5">
                                View Full Syllabus
                                <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-white/20 transition-all duration-500">
                                    <Icon icon="solar:arrow-right-up-bold" className="w-4 h-4" />
                                </div>
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {categories.map((category, index) => (
                                <Link
                                    key={category.slug}
                                    to={`/category/${category.slug}`}
                                    className="group relative h-56 rounded-[32px] overflow-hidden bg-white flex items-center justify-center transition-all duration-1000 border border-black/5 hover:border-black/20 hover:shadow-2xl hover:shadow-black/5"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-black/[0.02] to-transparent group-hover:opacity-0 transition-opacity duration-700" />
                                    <div className="relative z-10 flex flex-col items-center gap-6 saturate-0 group-hover:saturate-100 transition-all duration-700">
                                        <div className="w-20 h-20 rounded-[24px] flex items-center justify-center bg-gray-50 shadow-inner group-hover:bg-black transition-all duration-700 group-hover:-translate-y-2">
                                            <Icon icon={category.icon} className="w-8 h-8 text-black group-hover:text-white transition-colors duration-700" />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 group-hover:text-black transition-colors duration-700">
                                            {category.name}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Flash Sale Overhaul - Archival Vault */}
                <section className="py-32 bg-[#050505] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 blur-[150px] rounded-full" />
                    </div>
                    <div className="container relative z-10">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-20 px-10 py-12 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-3xl">
                            <div className="flex items-center gap-8">
                                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center animate-pulse">
                                    <Icon icon="solar:clock-circle-bold" className="w-10 h-10 text-black" />
                                </div>
                                <div>
                                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-2 uppercase">The Vault</h2>
                                    <p className="text-gray-400 font-black uppercase tracking-[0.4em] text-[10px]">Archival Access Closing In:</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                {[
                                    { label: 'Hours', val: timeLeft.hours },
                                    { divider: true },
                                    { label: 'Minutes', val: timeLeft.minutes },
                                    { divider: true },
                                    { label: 'Seconds', val: timeLeft.seconds }
                                ].map((t, i) => (
                                    t.divider ? (
                                        <div key={i} className="text-4xl font-black text-white/20 mt-[-20px]">:</div>
                                    ) : (
                                        <div key={i} className="flex flex-col items-center">
                                            <div className="text-6xl font-black tabular-nums tracking-tighter text-white leading-none">
                                                {String(t.val).padStart(2, '0')}
                                            </div>
                                            <span className="text-[10px] uppercase font-black tracking-[0.3em] text-gray-500 mt-3">{t.label}</span>
                                        </div>
                                    )
                                ))}
                            </div>
                            <Link to="/shop?sale=true" className="group flex items-center gap-4 px-10 h-16 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-gray-200 transition-all duration-500">
                                Unseal
                                <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                                    <Icon icon="solar:round-alt-arrow-right-bold" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {loadingProducts ? (
                                [...Array(4)].map((_, i) => <ProductCardSkeleton key={i} />)
                            ) : flashProducts.length > 0 ? (
                                flashProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            ) : (
                                flashSaleProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            )}
                        </div>
                    </div>
                </section>

                {/* Featured Products */}
                <section className="py-32 bg-[#FAFAFA]">
                    <div className="container">
                        <div className="flex items-end justify-between mb-20">
                            <div>
                                <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 text-black uppercase">Curator's Edit</h2>
                                <p className="text-gray-500 font-black tracking-[0.4em] uppercase text-[9px] flex items-center gap-4">
                                    <span className="w-8 h-px bg-black/20" />
                                    Selections from the master tier
                                </p>
                            </div>
                            <Link to="/products" className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-black">
                                <span className="relative">
                                    View Full Ledger
                                    <span className="absolute -bottom-2 left-0 w-0 h-px bg-black group-hover:w-full transition-all duration-700" />
                                </span>
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                            {loadingProducts ? (
                                [...Array(8)].map((_, i) => <ProductCardSkeleton key={i} />)
                            ) : featuredProducts.length > 0 ? (
                                featuredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            ) : (
                                sampleProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                                ))
                            )}
                        </div>
                    </div>
                </section>

                {/* Brand Showcase */}
                <section className="py-20 bg-white border-y border-black/5">
                    <div className="container">
                        <div className="flex items-center justify-center gap-16 md:gap-32 flex-wrap">
                            {['Balenciaga', 'Rick Owens', 'Margiela', 'Acne Studios', 'Yohji', 'Raf Simons'].map((brand) => (
                                <div
                                    key={brand}
                                    className="grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-700 cursor-pointer"
                                >
                                    <div className="text-black font-black text-2xl tracking-tighter uppercase">
                                        {brand}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Vendor Spotlight */}
                <section className="py-32 bg-[#FAFAFA] relative overflow-hidden">
                    <div className="container relative z-10">
                        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
                            <div className="max-w-2xl">
                                <h2 className="text-6xl md:text-8xl font-black text-black tracking-tighter leading-none uppercase mix-blend-difference mb-4">
                                    Artisan
                                    <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-black">Syndicate.</span>
                                </h2>
                                <p className="text-gray-500 font-black tracking-[0.4em] uppercase text-[9px] flex items-center gap-4 mt-8">
                                    <span className="w-8 h-px bg-black/20" />
                                    The global network of elite craftsmen
                                </p>
                            </div>
                            <Link to="/vendors" className="group flex items-center gap-4 px-10 py-5 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black hover:border-black/10 border border-transparent transition-all duration-500 shadow-xl shadow-black/20">
                                Inspect Roster
                                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-black/10 transition-all duration-500">
                                    <Icon icon="solar:arrow-right-up-bold" className="w-4 h-4" />
                                </div>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {loadingVendors ? (
                                [...Array(4)].map((_, i) => (
                                    <div key={i} className="h-[480px] bg-gray-100 rounded-[32px] animate-pulse" />
                                ))
                            ) : (featuredVendors.length > 0 ? featuredVendors : featuredVendorsList).map((vendor) => (
                                <Link
                                    key={vendor.id}
                                    to={`/store/${vendor.slug}`}
                                    className="group relative h-[480px] rounded-[32px] overflow-hidden bg-white transition-all duration-1000 border border-transparent hover:border-black/10 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/10"
                                >
                                    <img
                                        src={vendor.banner || vendor.image}
                                        alt={vendor.shop_name || vendor.name}
                                        className="w-full h-[65%] object-cover transition-transform duration-[2s] group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                        <div className="mb-6 flex justify-between items-start">
                                            <div className="bg-white text-black px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.3em] flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                                                {vendor.products_count || vendor.products || 0} Assets
                                            </div>
                                        </div>
                                        <h3 className="text-3xl font-black text-white tracking-tighter mb-2 uppercase leading-none break-words">
                                            {vendor.shop_name || vendor.name}
                                        </h3>
                                        <p className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em] mb-6">
                                            {vendor.tagline || 'Archival Collective'}
                                        </p>
                                        <div className="flex items-center justify-between border-t border-white/20 pt-6">
                                            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-500">
                                                Enter Atelier
                                                <Icon icon="solar:arrow-right-linear" className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                            </span>
                                            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
                                                <Icon icon="solar:star-bold" className="w-3 h-3 text-white" />
                                                <span className="text-[10px] font-black text-white tabular-nums tracking-widest">{Number(vendor.rating || 5.0).toFixed(1)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Value Propositions - Archival Protocol */}
                <section className="py-32 bg-white">
                    <div className="container">
                        <div className="grid md:grid-cols-4 gap-16 border-t border-black/10 pt-32">
                            {[
                                { icon: 'solar:airbuds-case-minimalistic-bold', title: 'Global Relay', desc: 'Secure transit infrastructure for artifacts over $150.' },
                                { icon: 'solar:shield-check-bold', title: 'Encrypted Integrity', desc: 'Financial routing protected by AES-256 standard.' },
                                { icon: 'solar:refresh-square-bold', title: 'Seamless Reversion', desc: '45-day evaluation window for maximum protocol.' },
                                { icon: 'solar:headphones-round-bold', title: 'Concierge Node', desc: 'Direct 24/7 channel to dedicated artisan support.' },
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col items-start group"
                                >
                                    <div className={`w-16 h-16 rounded-[16px] bg-[#FAFAFA] border border-black/5 flex items-center justify-center mb-8 group-hover:bg-black group-hover:text-white transition-all duration-700`}>
                                        <Icon icon={item.icon} className={`w-8 h-8 text-black group-hover:text-white transition-colors duration-700`} />
                                    </div>
                                    <h3 className="text-xl font-black mb-4 text-black tracking-tighter uppercase">{item.title}</h3>
                                    <p className="text-[11px] font-black text-gray-500 uppercase tracking-widest leading-relaxed pr-8">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Newsletter CTA - Monolithic Architecture */}
                <section className="py-32 px-6 bg-[#FAFAFA]">
                    <div className="container max-w-7xl py-32 bg-[#050505] relative rounded-[48px] overflow-hidden text-center">
                        {/* Mesh background for CTA */}
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik02MCAwaC0xdjYwSDBWMGgxdjU5aDU5VjB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+')] opacity-40 z-0" />
                        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white flex items-center gap-4 mb-10">
                                <span className="w-8 h-px bg-white/30" />
                                Initiate Protocol
                                <span className="w-8 h-px bg-white/30" />
                            </span>
                            <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9] uppercase">
                                Obtain <br /> Clearance.
                            </h2>
                            <p className="text-gray-400 text-[11px] font-black uppercase tracking-[0.3em] mb-16 leading-relaxed max-w-xl">
                                Synchronize with the nexus to receive encrypted transmissions detailing nascent collections and classified pricing structures.
                            </p>
                            <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl mx-auto p-2 bg-white/5 backdrop-blur-2xl rounded-[32px] border border-white/20 hover:border-white/40 transition-colors duration-700">
                                <input
                                    type="email"
                                    placeholder="transmit_credentials@domain.com"
                                    className="flex-1 px-8 py-5 bg-transparent text-[10px] font-black uppercase tracking-widest text-white placeholder-gray-500 focus:outline-none"
                                />
                                <button className="px-12 py-5 bg-white text-black text-[10px] font-black uppercase tracking-[0.4em] rounded-[24px] hover:bg-gray-200 transition-all duration-700 shadow-2xl flex items-center gap-4 group">
                                    Authenticate
                                    <Icon icon="solar:arrow-right-up-bold" className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <QuickViewModal
                product={quickViewProduct}
                isOpen={!!quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
        </div>
    );
};

export default Home;
