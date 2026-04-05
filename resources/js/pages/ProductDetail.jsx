import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Header, Footer, ProductCard, QuickViewModal, Button, Badge } from '../components';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';
import { products } from '../data/mockData';

const StarRating = ({ rating, size = 'md' }) => {
    const sz = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(star => (
                <Icon
                    key={star}
                    icon={star <= Math.round(rating) ? "solar:star-bold" : "solar:star-linear"}
                    className={`${sz} ${star <= Math.round(rating) ? 'text-[#FBBF24]' : 'text-gray-200'}`}
                />
            ))}
        </div>
    );
};

const ProductDetail = () => {
    const { slug } = useParams();
    const [activeImage, setActiveImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [addedToCart, setAddedToCart] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const res = await api.get(`/api/products/${slug}`);
                setProduct(res.data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch product:', error);
                setProduct(null);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    const vendor = product?.vendor;

    // Derived Data
    const discount = product?.original_price ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0;

    // Mock gallery if missing
    const gallery = product?.images?.length > 0 ? product.images : [product?.image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600&h=800&fit=crop'];

    // Mock colors if missing
    const colors = product?.colors || ['#1a1a1a', '#f5f5f5', '#4F46E5'];
    const colorNames = product?.colorNames || ['Standard', 'Matte', 'Edition'];

    const handleAddToCart = () => {
        if (!product) return;
        addToCart(product, quantity, { color: colorNames[selectedColor] });
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 2500);
    };

    const handleBuyNow = () => {
        addToCart(product, quantity, { color: colorNames[selectedColor] });
        navigate('/cart'); // or '/checkout' depending on routing
    };

    const ratingBreakdown = [
        { stars: 5, percent: 72 },
        { stars: 4, percent: 18 },
        { stars: 3, percent: 6 },
        { stars: 2, percent: 2 },
        { stars: 1, percent: 2 },
    ];

    if (loading || !product) {
        return (
            <div className="bg-white min-h-screen">
                <Header />
                <div className="container py-32 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-[var(--color-brand)] border-t-transparent animate-spin rounded-full mb-8"></div>
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">Calibrating Archive...</p>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen selection:bg-[var(--color-brand)] selection:text-white pb-24">
            <Header />
            <main className="pt-20 md:pt-28">
                {/* Breadcrumb - Sleeker and isolated */}
                <div className="container mb-8">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 overflow-x-auto whitespace-nowrap scrollbar-none">
                        <Link to="/" className="hover:text-black hover:drop-shadow-md transition-all">Archive</Link>
                        <span className="opacity-30">/</span>
                        <Link to="/shop" className="hover:text-black hover:drop-shadow-md transition-all">Vault</Link>
                        <span className="opacity-30">/</span>
                        <Link to={`/store/${vendor?.slug}`} className="hover:text-black hover:drop-shadow-md transition-all">{vendor?.shop_name || vendor?.name}</Link>
                        <span className="opacity-30">/</span>
                        <span className="text-black">{product.name}</span>
                    </div>
                </div>

                <div className="container">
                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-32 items-start">
                        
                        {/* LEFT: Immersive Sticky Gallery */}
                        <div className="lg:col-span-7 lg:sticky lg:top-32 flex flex-col-reverse md:flex-row gap-6">
                            {/* Thumbnails */}
                            <div className="flex md:flex-col gap-4 w-full md:w-24 flex-shrink-0 overflow-x-auto md:overflow-y-auto scrollbar-none py-2 px-1">
                                {gallery.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImage(i)}
                                        className={`aspect-[4/5] w-20 md:w-full rounded-[20px] overflow-hidden transition-all duration-500 flex-shrink-0 relative group ${activeImage === i ? 'ring-2 ring-black ring-offset-4 shadow-xl scale-100' : 'opacity-60 hover:opacity-100 scale-95 hover:scale-100'}`}
                                    >
                                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10"></div>
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                            
                            {/* Main Display */}
                            <div className="flex-1 aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[40px] overflow-hidden bg-[#F8F9FA] relative group shadow-[0_20px_80px_-20px_rgba(0,0,0,0.15)] group">
                                <img
                                    src={gallery[activeImage]}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 origin-center"
                                />
                                {/* Dynamic Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="absolute top-8 left-8 flex flex-col gap-3 z-10">
                                    {discount > 0 && (
                                        <div className="bg-black/80 backdrop-blur-xl text-white text-[10px] font-black tracking-widest uppercase px-5 py-2.5 rounded-full shadow-2xl border border-white/10">
                                            Reduced Artifact -{discount}%
                                        </div>
                                    )}
                                    <div className="backdrop-blur-xl bg-white/70 border border-white text-black text-[10px] font-black tracking-widest uppercase px-5 py-2.5 rounded-full shadow-lg">
                                        Certified
                                    </div>
                                </div>
                                {/* Advanced Wishlist Button */}
                                <button
                                    onClick={() => setIsWishlisted(!isWishlisted)}
                                    className={`absolute top-8 right-8 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 z-10 shadow-2xl backdrop-blur-xl ${isWishlisted ? 'bg-black text-[var(--color-brand)] scale-110' : 'bg-white/70 text-black hover:bg-black hover:text-white border border-white/50 hover:scale-110'}`}
                                >
                                    <Icon icon={isWishlisted ? "solar:heart-bold" : "solar:heart-linear"} className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        {/* RIGHT: High-End Details & Architecture */}
                        <div className="lg:col-span-5 flex flex-col pt-4">
                            
                            <Badge variant="brand" className="bg-black text-white px-4 py-1.5 text-[9px] font-black uppercase tracking-widest rounded-full self-start mb-6">
                                {product.brand || 'Unbranded'}
                            </Badge>
                            
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-black mb-6 leading-[0.9] tracking-tighter lowercase">
                                {product.name}<span className="text-[var(--color-brand)]">.</span>
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 mb-12">
                                <div className="flex items-center gap-2">
                                    <StarRating rating={product?.rating || 5} size="md" />
                                    <span className="font-black text-black text-sm ml-1">{product?.rating || 5}</span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-2">
                                        ({(product?.review_count || product?.reviewCount || 0).toLocaleString()})
                                    </span>
                                </div>
                                <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                                <div className="flex items-center gap-2">
                                    <div className="relative flex h-2.5 w-2.5">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
                                        {(product?.stock || product?.total_stock) > 0 ? 'Liquidity Available' : 'Asset Locked'}
                                    </span>
                                </div>
                            </div>

                            {/* Fluid Glassmorphic Pricing Engine */}
                            <div className="mb-14 relative rounded-[40px] p-10 bg-[#0A0A0A] text-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden group">
                                {/* Animated Mesh Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand)]/30 via-purple-600/20 to-transparent opacity-60 blur-[60px] mix-blend-screen group-hover:scale-150 group-hover:opacity-80 transition-all duration-1000 ease-out"></div>
                                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] mix-blend-screen animate-pulse"></div>
                                
                                <div className="relative z-10">
                                    <p className="text-[9px] font-black uppercase tracking-[0.5em] text-white/50 mb-4 flex items-center gap-2">
                                        <Icon icon="solar:tag-price-bold-duotone" className="w-4 h-4" /> Market Valuation
                                    </p>
                                    <div className="flex items-baseline gap-6 mb-8">
                                        <span className="text-6xl md:text-7xl font-black tracking-tighter drop-shadow-xl text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
                                            ${Number(product.price || 0).toFixed(2)}
                                        </span>
                                        {(product.original_price || product.originalPrice) && (
                                            <span className="text-2xl text-white/30 line-through font-bold">
                                                ${Number(product.original_price || product.originalPrice).toFixed(2)}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/5">
                                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                            <Icon icon="solar:box-minimalistic-bold-duotone" className="w-4 h-4 text-emerald-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Complimentary Global Transport</p>
                                            <p className="text-[10px] text-white/50 font-medium">Secured logistics for elite artifacts</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Options Control Center */}
                            <div className="bg-[#F8F9FA] rounded-[40px] p-8 mb-12 border border-black/5">
                                <div className="flex flex-col sm:flex-row gap-10 mb-10">
                                    <div className="flex-1">
                                        <div className="flex justify-between items-end mb-4">
                                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Color Variant</p>
                                            <span className="text-[10px] font-bold text-gray-400">{colorNames[selectedColor]}</span>
                                        </div>
                                        <div className="flex gap-3">
                                            {colors.map((color, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setSelectedColor(i)}
                                                    className={`w-12 h-12 rounded-full border-2 transition-all duration-300 relative outline-none ${selectedColor === i ? 'border-black ring-4 ring-black/10 scale-110 shadow-lg z-10' : 'border-transparent shadow-sm hover:scale-105'}`}
                                                    style={{ backgroundColor: color }}
                                                    title={colorNames[i]}
                                                >
                                                    {selectedColor === i && (
                                                        <Icon icon="solar:check-read-bold" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 mix-blend-difference text-white" />
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-4">Quantity</p>
                                        <div className="flex items-center bg-white border border-gray-100 rounded-2xl w-[140px] h-14 px-1 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
                                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-400 hover:text-black hover:bg-gray-50 active:bg-gray-100 transition-colors"><Icon icon="solar:minus-line-duotone" className="w-5 h-5" /></button>
                                            <span className="flex-1 text-center font-black text-lg">{quantity}</span>
                                            <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-400 hover:text-black hover:bg-gray-50 active:bg-gray-100 transition-colors"><Icon icon="solar:add-circle-line-duotone" className="w-5 h-5" /></button>
                                        </div>
                                    </div>
                                </div>

                                {/* Primary CTA Matrix */}
                                <div className="grid grid-cols-6 gap-3">
                                    <Button
                                        variant={addedToCart ? 'ghost' : 'primary'}
                                        onClick={handleAddToCart}
                                        className={`col-span-5 h-16 rounded-[20px] transition-all duration-500 flex items-center justify-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] relative overflow-hidden group ${addedToCart ? 'bg-emerald-500 text-white shadow-[0_10px_30px_-10px_rgba(16,185,129,0.5)]' : 'bg-black text-white hover:bg-gray-900 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.4)] hover:-translate-y-1'}`}
                                    >
                                        {!addedToCart && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />}
                                        {addedToCart ? (
                                            <><Icon icon="solar:check-circle-bold" className="w-5 h-5" /> Secured in Vault</>
                                        ) : (
                                            <><Icon icon="solar:cart-large-bold-duotone" className="w-5 h-5" /> Add to Archive</>
                                        )}
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        className="col-span-1 h-16 rounded-[20px] bg-white border border-gray-200 text-black hover:border-black hover:bg-black hover:text-white transition-all shadow-sm flex items-center justify-center"
                                        onClick={handleBuyNow}
                                        title="Instant Acquisition"
                                    >
                                        <Icon icon="solar:bolt-bold-duotone" className="w-6 h-6" />
                                    </Button>
                                </div>
                            </div>

                            {/* Elevated Vendor Nexus */}
                            <Link to={`/store/${vendor?.slug}`} className="group relative bg-[#F8F9FA] rounded-[32px] p-6 border border-black/5 hover:border-black/20 hover:bg-white transition-all duration-500 flex items-center gap-6 overflow-hidden shadow-sm hover:shadow-xl">
                                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--color-brand)]/5 to-transparent origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
                                <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center text-white font-black text-2xl shadow-lg relative z-10 group-hover:-rotate-6 transition-transform duration-500">
                                    {vendor?.avatar || (vendor?.shop_name || vendor?.name || 'V').charAt(0)}
                                </div>
                                <div className="flex-1 relative z-10">
                                    <div className="flex items-center gap-2 mb-1.5">
                                        <span className="text-[10px] font-black tracking-widest uppercase text-gray-400">Curated By</span>
                                    </div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <p className="font-black text-black uppercase tracking-tight text-lg leading-none">
                                            {vendor?.shop_name || vendor?.name}
                                        </p>
                                        <Icon icon="solar:verified-check-bold" className="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <div className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-widest text-gray-500">
                                        <span className="flex items-center gap-1"><Icon icon="solar:star-bold" className="w-3 h-3 text-amber-400" /> {vendor?.rating || '5.0'}</span>
                                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                        <span>Pro Merchant</span>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center relative z-10 shadow-sm group-hover:bg-black group-hover:border-black group-hover:text-white transition-colors">
                                    <Icon icon="solar:arrow-right-line-duotone" className="w-5 h-5" />
                                </div>
                            </Link>

                        </div>
                    </div>

                    {/* Premium Animated Tabs Framework */}
                    <div className="max-w-4xl mx-auto mb-20 lg:mb-32">
                        <div className="relative flex justify-center border-b border-gray-200 mb-12">
                            <div className="flex gap-8 md:gap-16">
                                {[
                                    { id: 'description', label: 'Manifesto' },
                                    { id: 'specs', label: 'Technical Details' },
                                    { id: 'reviews', label: `Reviews (${product?.review_count || product?.reviewCount || 0})` },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`pb-6 text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-300 relative ${activeTab === tab.id ? 'text-black' : 'text-gray-400 hover:text-black'}`}
                                    >
                                        {tab.label}
                                        {activeTab === tab.id && (
                                            <div className="absolute bottom-[-1px] left-0 right-0 h-1 bg-black rounded-t-full shadow-[0_-4px_10px_rgba(0,0,0,0.2)] animate-slide-up-fade"></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="min-h-[300px] relative">
                            {/* Tab Content with enter animations */}
                            {activeTab === 'description' && (
                                <div className="animate-fade-in-up">
                                    <div className="prose prose-lg px-4 md:px-0 text-gray-600 font-medium leading-relaxed prose-headings:font-black prose-headings:tracking-tight max-w-none">
                                        <p className="text-xl md:text-2xl text-black font-bold tracking-tight mb-8 leading-snug">
                                            "{product.description || 'Manifesto not available for this artifact.'}"
                                        </p>
                                        <p>
                                            Crafted with precision to meet the exact specifications of the modern connoisseur. 
                                            This artifact bridges the gap between utility and absolute perfection. 
                                            Every angle, every texture is deliberately refined to elevate your daily operational matrix.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'specs' && (
                                <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 animate-fade-in-up">
                                    {(product.specs || [
                                        { name: 'Core Architecture', value: 'Monolithic Titanium' },
                                        { name: 'Surface Finish', value: 'Anodized Matte Black' },
                                        { name: 'Network Sync', value: 'Sub-millisecond latency' },
                                        { name: 'Endurance Rating', value: 'Class S Tactical' }
                                    ]).map((spec, i) => (
                                        <div key={spec.name} className="group border-b border-gray-100 pb-6 flex items-end justify-between hover:border-black transition-colors">
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{spec.name}</p>
                                                <p className="text-base font-black text-black">{spec.value}</p>
                                            </div>
                                            <div className="opacity-0 group-hover:opacity-100 text-[var(--color-brand)] transition-opacity">
                                                <Icon icon="solar:check-circle-bold-duotone" className="w-5 h-5" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="animate-fade-in-up">
                                    <div className="flex flex-col md:flex-row items-start gap-12 mb-16 px-4 md:px-0">
                                        <div className="w-full md:w-64 bg-gray-50 border border-gray-100 rounded-[32px] p-8 text-center flex-shrink-0">
                                            <div className="text-7xl font-black tracking-tighter text-black mb-4">
                                                {product?.rating || '5.0'}
                                            </div>
                                            <div className="flex justify-center mb-4 text-emerald-500">
                                                <StarRating rating={product?.rating || 5} size="md" />
                                            </div>
                                            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">
                                                Based on {(product?.review_count || product?.reviewCount || 0).toLocaleString()} Reviews
                                            </p>
                                        </div>
                                        <div className="flex-1 w-full space-y-4">
                                            {[5, 4, 3, 2, 1].map((stars, idx) => {
                                                const percentages = [85, 10, 3, 1, 1];
                                                return (
                                                    <div key={stars} className="flex items-center gap-4">
                                                        <span className="text-xs font-black w-8">{stars} <span className="text-[10px] text-gray-400">★</span></span>
                                                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                            <div className="h-full bg-black rounded-full" style={{ width: `${percentages[idx]}%` }}></div>
                                                        </div>
                                                        <span className="text-[10px] font-bold text-gray-400 w-8 text-right">{percentages[idx]}%</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Real Revisions */}
                                    <div className="space-y-6">
                                        {[
                                            { author: 'J. Maverick', rating: 5, date: '2 weeks ago', text: 'Impeccable build quality. The tactile feedback alone justifies the acquisition. A permanent addition to my rotation.' },
                                            { author: 'Elena R.', rating: 5, date: '1 month ago', text: 'Stunning visual presence coupled with absolute reliability. The vendor shipment was meticulously secured.' },
                                        ].map((r, i) => (
                                            <div key={i} className="p-8 bg-white border border-gray-100 rounded-[32px] shadow-[0_4px_20px_-10px_rgba(0,0,0,0.03)] flex flex-col md:flex-row gap-6 items-start">
                                                <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-lg text-black flex-shrink-0">
                                                    {r.author[0]}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start mb-3">
                                                        <div>
                                                            <p className="font-black text-sm uppercase tracking-widest mb-1">{r.author}</p>
                                                            <div className="flex items-center gap-2">
                                                                <StarRating rating={r.rating} />
                                                                <Icon icon="solar:verified-check-bold" className="w-3 h-3 text-emerald-500" />
                                                            </div>
                                                        </div>
                                                        <span className="text-[10px] font-bold text-gray-400">{r.date}</span>
                                                    </div>
                                                    <p className="text-sm font-medium text-gray-600 leading-loose">"{r.text}"</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recommendation Matrix - Polished */}
                    <section className="bg-black text-white p-10 md:p-16 rounded-[48px] shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 relative z-10 gap-6">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-2 lowercase opacity-90">Synchronized collection<span className="text-[var(--color-brand)]">.</span></h2>
                                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Explore artifacts matching this profile</p>
                            </div>
                            <Link to="/shop" className="h-12 px-8 bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 rounded-full flex items-center justify-center text-[10px] font-black uppercase tracking-widest transition-all">Explore Vault</Link>
                        </div>
                        <div className="grid-products relative z-10">
                            {products.filter(p => p.slug !== slug).slice(0, 4).map(p => (
                                <div key={p.id} className="brightness-90 hover:brightness-100 transition-all">
                                    <ProductCard product={p} onQuickView={setQuickViewProduct} />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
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

export default ProductDetail;
