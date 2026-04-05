import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { Header, Footer, ProductCard, QuickViewModal, Button, Badge, ProductCardSkeleton } from '../components';
import { Icon } from '@iconify/react';
import { vendors as mockVendors, products as allMockProducts } from '../data/mockData';

const VendorStore = () => {
    const { slug } = useParams();
    const [activeTab, setActiveTab] = useState('products');
    const [following, setFollowing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [realVendor, setRealVendor] = useState(null);
    const [realProducts, setRealProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVendorData = async () => {
            setLoading(true);
            try {
                const [vendorRes, productsRes] = await Promise.all([
                    api.get(`/api/vendors/${slug}`),
                    api.get(`/api/products?vendor=${slug}`)
                ]);
                setRealVendor(vendorRes.data);
                setRealProducts(productsRes.data.data || []);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch vendor data:', error);
                setLoading(false);
            }
        };

        fetchVendorData();
    }, [slug]);

    const vendor = useMemo(() => {
        if (realVendor) return realVendor;
        return mockVendors.find(v => v.slug === slug) || mockVendors[0];
    }, [realVendor, slug]);

    const vendorProducts = useMemo(() => {
        let items = realVendor ? [...realProducts] : allMockProducts.filter(p => p.vendorSlug === vendor?.slug);
        let filtered = [...items];

        if (searchQuery) {
            filtered = filtered.filter(p =>
                (p.name || '').toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (sortBy === 'price_asc') filtered.sort((a, b) => a.price - b.price);
        if (sortBy === 'price_desc') filtered.sort((a, b) => b.price - a.price);
        
        return filtered;
    }, [realVendor, realProducts, vendor, searchQuery, sortBy]);

    // Group products by category for collection view
    const collections = useMemo(() => {
        const groups = {};
        vendorProducts.forEach(p => {
            const cat = p.category_name || p.category || 'Standard Archive';
            if (!groups[cat]) groups[cat] = [];
            groups[cat].push(p);
        });
        return groups;
    }, [vendorProducts]);

    if (loading) return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center">
            <div className="w-24 h-px bg-white/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-white animate-slide-infinite" />
            </div>
        </div>
    );

    return (
        <div className="bg-[#FAFAFA] min-h-screen font-sans selection:bg-black selection:text-white">
            <Header />

            <main>
                {/* Full-Bleed Parallax Cover */}
                <section className="relative h-screen overflow-hidden group">
                    <div className="absolute inset-0 bg-black">
                        <img
                            src={vendor.banner || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop'}
                            alt={vendor.shop_name}
                            className="w-full h-full object-cover opacity-50 transition-transform duration-[3s] scale-110 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                    </div>

                    <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center">
                        <div className="container">
                            <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.8em] mb-8 animate-fade-in-up">
                                [ ESTABLISHED.ARCHIVE.PROTOCOL ]
                            </h4>
                            <h1 className="text-[80px] md:text-[200px] font-black text-white leading-[0.8] tracking-tighter uppercase italic mb-8 relative">
                                <span className="block">{vendor.shop_name || vendor.name}</span>
                                <span className="block outline-text-white opacity-20 absolute top-0 left-0 right-0 -translate-y-4 group-hover:translate-y-0 transition-transform duration-1000">
                                    {vendor.shop_name || vendor.name}
                                </span>
                            </h1>
                            <p className="text-white/60 text-xl font-bold uppercase tracking-[0.3em] max-w-2xl mx-auto">
                                {vendor.tagline || 'Technical Artisan Repository'}
                            </p>
                        </div>
                    </div>

                    {/* Identities Overlay */}
                    <div className="absolute bottom-12 left-0 right-0 z-20">
                        <div className="container flex justify-between items-end">
                            <div className="flex items-center gap-8">
                                <div className="w-24 h-24 bg-black border border-white/20 p-2 overflow-hidden hover:scale-105 transition-transform duration-700">
                                    {vendor.logo ? (
                                        <img src={vendor.logo} alt="Logo" className="w-full h-full object-cover grayscale" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-white text-3xl font-black italic">{(vendor.shop_name || vendor.name).charAt(0)}</div>
                                    )}
                                </div>
                                <div className="text-white">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Syndicate Level</p>
                                    <div className="flex items-center gap-2">
                                        <Icon icon="solar:medal-star-bold" className="text-[var(--color-brand)]" />
                                        <span className="font-black italic uppercase tracking-tighter">Elite Merchant</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex gap-4">
                                <button 
                                    onClick={() => setFollowing(!following)}
                                    className={`px-10 py-5 text-[10px] font-black uppercase tracking-widest transition-all duration-500 rounded-sm border ${following ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white hover:text-black'}`}
                                >
                                    {following ? 'SYNCED' : 'ESTABLISH.SYNC'}
                                </button>
                                <button className="w-16 h-16 flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-all">
                                    <Icon icon="solar:share-linear" className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="container py-32">
                    <div className="flex flex-col lg:flex-row gap-20">
                        
                        {/* Glassmorphic Manifesto Column */}
                        <aside className="lg:w-80 flex-shrink-0">
                            <div className="sticky top-32 space-y-12">
                                <div className="bg-white border border-black/5 p-12 transition-all hover:border-black/20 group">
                                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] mb-10 pb-4 border-b border-black/5 flex justify-between items-center italic">
                                        The.Manifesto
                                        <Icon icon="solar:document-text-linear" className="w-4 h-4 text-black/20" />
                                    </h3>
                                    <p className="text-gray-400 text-sm font-bold leading-relaxed mb-12">
                                        {vendor.description || 'This archive is a curated selection of technical artifacts, focused on architectural longevity and functional aesthetic.'}
                                    </p>
                                    
                                    <div className="space-y-6">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[8px] font-black uppercase tracking-widest text-black/30">Release_Count</span>
                                            <span className="text-xl font-black tracking-tighter italic">{vendorProducts.length} ARTIFACTS</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-[8px] font-black uppercase tracking-widest text-black/30">Member_Since</span>
                                            <span className="text-xl font-black tracking-tighter italic">{vendor.memberSince || '2024.X'}</span>
                                        </div>
                                    </div>

                                    {/* Blueprint line decorations */}
                                    <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none">
                                        <div className="absolute top-0 right-0 w-px h-full bg-black/10" />
                                        <div className="absolute top-0 right-0 w-full h-px bg-black/10" />
                                    </div>
                                </div>
                                
                                <div className="bg-black p-12 text-white relative overflow-hidden group">
                                    <div className="absolute -right-4 -top-4 w-16 h-16 border border-white/10 group-hover:scale-150 transition-transform duration-1000 pointer-events-none" />
                                    <h4 className="text-lg font-black uppercase tracking-tighter italic mb-4">Direct.Comms</h4>
                                    <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest leading-relaxed mb-10">Notify me on drop</p>
                                    <div className="space-y-4">
                                        <input 
                                            type="email" 
                                            placeholder="NODE_ADDRESS@DOMAIN.SYS"
                                            className="w-full h-14 bg-white/5 border-none px-6 text-[10px] font-black uppercase tracking-widest focus:ring-1 focus:ring-white/20 transition-all outline-none"
                                        />
                                        <button className="w-full h-14 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] hover:bg-[#00D1FF] hover:text-white transition-all duration-500 italic">Establish.Link</button>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Inventory Repository */}
                        <div className="flex-1 min-w-0">
                            
                            {/* Refinement Interface */}
                            <div className="flex flex-col xl:flex-row justify-between items-center gap-8 mb-24 border-b border-black/5 pb-12">
                                <div className="flex gap-12">
                                    {['products', 'reviews', 'policies'].map(tab => (
                                        <button 
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`relative pb-4 text-[11px] font-black uppercase tracking-[0.4em] transition-all italic ${activeTab === tab ? 'text-black' : 'text-black/20 hover:text-black'}`}
                                        >
                                            {tab}
                                            {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-1 bg-black animate-slide-right" />}
                                        </button>
                                    ))}
                                </div>
                                
                                {activeTab === 'products' && (
                                    <div className="flex items-center gap-6 w-full xl:w-auto">
                                        <div className="relative flex-1 xl:w-80">
                                            <input 
                                                type="text" 
                                                value={searchQuery}
                                                onChange={e => setSearchQuery(e.target.value)}
                                                placeholder="FILTER.VAULT..."
                                                className="w-full h-14 bg-transparent border-b border-black/10 focus:border-black text-[10px] font-black uppercase tracking-widest outline-none transition-all placeholder:text-black/10"
                                            />
                                        </div>
                                        <div className="relative">
                                            <select 
                                                value={sortBy}
                                                onChange={e => setSortBy(e.target.value)}
                                                className="h-14 bg-transparent pr-8 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer border-none appearance-none italic"
                                            >
                                                <option value="newest">LATEST_UNIT</option>
                                                <option value="price_asc">INVESTMENT_MIN</option>
                                                <option value="price_desc">INVESTMENT_MAX</option>
                                            </select>
                                            <Icon icon="solar:alt-arrow-down-linear" className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none opacity-20" />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Dynamic Repository Content */}
                            {activeTab === 'products' && (
                                <div className="space-y-32">
                                    {Object.entries(collections).map(([name, products], idx) => (
                                        <section key={name} className="relative">
                                            {/* Collection Signature */}
                                            <div className="flex items-center gap-6 mb-16 overflow-hidden">
                                                <span className="text-[12px] font-black text-black/10">0{idx + 1}</span>
                                                <h3 className="text-4xl font-black uppercase tracking-tighter italic whitespace-nowrap">{name}</h3>
                                                <div className="h-px bg-black/5 flex-1" />
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                {products.map(p => (
                                                    <div key={p.id} className="relative group">
                                                        <ProductCard product={p} onQuickView={setQuickViewProduct} />
                                                        {/* Blueprint Decoration */}
                                                        <div className="absolute -top-4 -left-4 w-8 h-8 border-l border-t border-black/5 pointer-events-none group-hover:border-black/20 transition-colors" />
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    ))}
                                    
                                    {vendorProducts.length === 0 && (
                                        <div className="py-40 text-center bg-gray-50 border-2 border-dashed border-black/5">
                                            <h3 className="text-4xl font-black uppercase text-black/10 italic">Empty.Sequence</h3>
                                            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-black/30 mt-4">Reset filter parameters to view artifacts.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'reviews' && (
                                <div className="space-y-8 max-w-3xl">
                                    <div className="p-16 bg-black text-white mb-20 relative overflow-hidden group">
                                         <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                                         <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
                                             <div className="text-center md:text-left">
                                                 <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.5em] mb-4 italic">VAULT.RELIABILITY</p>
                                                 <div className="text-9xl font-black italic italic leading-none">{vendor.rating}</div>
                                             </div>
                                             <div className="space-y-4 text-center md:text-right">
                                                 <div className="flex gap-2 justify-center md:justify-end">
                                                     {[1,2,3,4,5].map(s => <Icon key={s} icon="solar:star-bold" className={`w-8 h-8 ${s <= Math.floor(vendor.rating) ? 'text-[var(--color-brand)]' : 'text-white/10'}`} />)}
                                                 </div>
                                                 <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 italic">Verified Participant Satisfaction</p>
                                             </div>
                                         </div>
                                    </div>
                                    
                                    <div className="grid gap-6">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="bg-white border border-black/5 p-10 hover:border-black/20 transition-all">
                                                <div className="flex justify-between items-center mb-6">
                                                    <span className="text-[10px] font-black uppercase tracking-widest italic">Participant_{i * 102}</span>
                                                    <span className="text-[8px] font-black text-black/20 uppercase tracking-widest">Protocol-ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                                                </div>
                                                <p className="text-gray-400 font-bold italic text-lg leading-relaxed">
                                                    "The acquisition was finalized with exceptional technical accuracy. Artifact exceeds documented specifications."
                                                </p>
                                            </div>
                                        )) }
                                    </div>
                                </div>
                            )}

                            {activeTab === 'policies' && (
                                <div className="grid md:grid-cols-2 gap-10">
                                     {[ 
                                        { t: 'LOGISTICS.PROTOCOL', d: 'Standard secure delivery within 72 hours of protocol initiation. Global coverage supported.' },
                                        { t: 'REVERSION.RIGHTS', d: '30-day artifact reversion available for non-synchronized units. Must maintain archival state.' },
                                        { t: 'WARRANTY.SHIELD', d: '2-Year technical hardware protection against archival failure. Direct comms support.' },
                                        { t: 'ENCRYPTION.LEVEL', d: 'Bank-level transactional encryption for every handshake. Privacy is our structural default.' }
                                     ].map((p, i) => (
                                        <div key={i} className="bg-white border border-black/5 p-12 hover:border-black transition-all group">
                                             <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-6 group-hover:text-[var(--color-brand)] transition-colors">{p.t}</h3>
                                             <p className="text-gray-400 font-bold text-sm leading-relaxed">{p.d}</p>
                                             <div className="mt-8 pt-8 border-t border-black/5 flex justify-between items-center opacity-20">
                                                 <span className="text-[8px] font-black uppercase tracking-widest">Type-0{i+1}</span>
                                                 <Icon icon="solar:shield-check-linear" className="w-5 h-5" />
                                             </div>
                                        </div>
                                     ))}
                                </div>
                            )}
                        </div>

                    </div>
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

export default VendorStore;
