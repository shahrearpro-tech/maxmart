import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Header, Footer, Badge } from '../components';
import { Icon } from '@iconify/react';
import { vendors as mockVendors } from '../data/mockData';

const Vendors = () => {
    const [realVendors, setRealVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedAlpha, setSelectedAlpha] = useState('ALL');

    useEffect(() => {
        axios.get('/api/vendors')
            .then(res => {
                setRealVendors(res.data.data || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const displayVendors = useMemo(() => {
        let vendors = realVendors.length > 0 ? realVendors : mockVendors;
        
        if (selectedAlpha !== 'ALL') {
            vendors = vendors.filter(v => (v.shop_name || v.name).charAt(0).toUpperCase() === selectedAlpha);
        }

        if (searchQuery) {
            vendors = vendors.filter(v => 
                (v.shop_name || v.name).toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        return vendors;
    }, [realVendors, mockVendors, selectedAlpha, searchQuery]);

    const alphabet = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

    if (loading) return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center">
             <div className="w-20 h-px bg-white/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-white animate-slide-infinite" />
             </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-black selection:text-white">
            <Header />

            <main className="pt-20">
                {/* Structural Architectural Header */}
                <section className="relative h-[50vh] flex items-center bg-[#050505] overflow-hidden">
                    {/* Background Grid Lines */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
                    </div>
                    
                    <div className="container relative z-10">
                        <div className="max-w-4xl">
                            <div className="flex items-center gap-6 mb-12 animate-fade-in-up">
                                <span className="w-20 h-px bg-white" />
                                <span className="text-[10px] font-black text-white uppercase tracking-[0.6em]">[ CURATOR.DIRECTORY.03 ]</span>
                            </div>
                            
                            <h1 className="text-7xl md:text-[140px] font-black text-white leading-[0.85] tracking-tighter uppercase italic mb-8 reveal-text">
                                The <br />
                                <span className="text-white/20 outline-text">Archive</span> <br />
                                Syndicate
                            </h1>
                            
                            <p className="text-white/40 text-lg md:text-xl font-bold uppercase tracking-widest leading-relaxed max-w-xl">
                                Access the global network of vetted multi-vendor archives and technical luxury storefronts.
                            </p>
                        </div>
                    </div>
                    
                    {/* Vertical Protocol Line */}
                    <div className="absolute right-24 top-0 bottom-0 w-px bg-white/10 hidden xl:block" />
                </section>

                <div className="container py-24">
                    <div className="flex flex-col lg:flex-row gap-16">
                        
                        {/* Alphabetical Protocol Index */}
                        <aside className="lg:w-20 lg:sticky lg:top-32 h-fit">
                            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-none border-b lg:border-none border-black/5">
                                {alphabet.map(letter => (
                                    <button
                                        key={letter}
                                        onClick={() => setSelectedAlpha(letter)}
                                        className={`w-10 h-10 flex-shrink-0 flex items-center justify-center text-[10px] font-black transition-all duration-500 rounded-sm ${selectedAlpha === letter ? 'bg-black text-white scale-110 shadow-lg' : 'text-black/30 hover:text-black hover:bg-black/5 uppercase'}`}
                                    >
                                        {letter}
                                    </button>
                                ))}
                            </div>
                        </aside>

                        <div className="flex-1">
                            {/* Search Protocol */}
                            <div className="relative mb-20 group">
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px] font-black text-black/20 uppercase tracking-[0.2em] group-focus-within:text-black transition-colors">Search_Protocol:</span>
                                <input 
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="QUERYING.SYNDICATE.DATABASE..."
                                    className="w-full h-16 pl-40 bg-transparent border-b-2 border-black/5 focus:border-black outline-none text-xl font-black uppercase tracking-tighter placeholder:text-black/5 transition-all"
                                />
                                <div className="absolute right-0 top-1/2 -translate-y-1/2">
                                    <Icon icon="solar:magnifer-linear" className="w-6 h-6 text-black/20" />
                                </div>
                            </div>

                            {/* Vendor Nexus Grid */}
                            <div className="space-y-12">
                                {displayVendors.map((vendor, index) => (
                                    <Link
                                        key={vendor.id}
                                        to={`/store/${vendor.slug}`}
                                        className="group block relative bg-white border border-black/5 p-8 md:p-12 hover:border-black transition-all duration-700 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden"
                                    >
                                        <div className="flex flex-col xl:flex-row gap-12 items-center">
                                            
                                            {/* Identity Pillar */}
                                            <div className="xl:w-1/3 w-full border-r border-black/5 xl:pr-12">
                                                <div className="flex items-center gap-6 mb-8">
                                                    <div className="w-24 h-24 bg-black flex items-center justify-center overflow-hidden border border-white/10 group-hover:scale-105 transition-transform duration-700">
                                                        {vendor.logo ? (
                                                            <img src={vendor.logo} alt={vendor.name} className="w-full h-full object-cover grayscale" />
                                                        ) : (
                                                            <span className="text-white text-4xl font-black italic">{(vendor.shop_name || vendor.name).charAt(0)}</span>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h2 className="text-3xl font-black tracking-tighter uppercase mb-1">{vendor.shop_name || vendor.name}</h2>
                                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">[{vendor.slug.replace('-', '.')}]</p>
                                                    </div>
                                                </div>
                                                <p className="text-gray-400 text-sm font-bold leading-relaxed mb-8 line-clamp-2">
                                                    {vendor.description}
                                                </p>
                                                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em]">
                                                    <span className="flex items-center gap-2"><Icon icon="solar:star-bold" className="text-black" /> {vendor.rating} RANK</span>
                                                    <span className="flex items-center gap-2"><Icon icon="solar:box-minimalistic-bold" className="text-black" /> {vendor.products_count || '14'} UNITS</span>
                                                </div>
                                            </div>

                                            {/* Archive Preview: 3-Image Split */}
                                            <div className="flex-1 w-full flex gap-4 h-64 overflow-hidden relative">
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700 z-10 pointer-events-none" />
                                                
                                                {/* Previews map from vendor's specific aesthetic or mock if missing */}
                                                {[1, 2, 3].map((i) => (
                                                    <div key={i} className="flex-1 relative overflow-hidden group-hover:flex-[1.5] transition-all duration-1000">
                                                        <img 
                                                            src={vendor.banner || `https://images.unsplash.com/photo-${1500000000000 + i * 1000000}?auto=format&fit=crop&q=80&w=400`}
                                                            className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                                                            alt="Preview"
                                                        />
                                                        {/* Blueprint Crosshair */}
                                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                                                            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/40" />
                                                            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/40" />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Enter Button */}
                                            <div className="xl:w-20 w-full flex justify-center xl:justify-end">
                                               <div className="w-20 h-20 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white group-hover:scale-110 transition-all duration-500">
                                                  <Icon icon="solar:arrow-right-up-linear" className="w-8 h-8 group-hover:-rotate-45 transition-transform" />
                                               </div>
                                            </div>

                                        </div>
                                        
                                        {/* Background Rank Number */}
                                        <div className="absolute -bottom-10 -right-10 text-[200px] font-black text-black/5 pointer-events-none select-none italic group-hover:translate-y-[-20px] transition-transform duration-1000 leading-none">
                                            {(index + 1).toString().padStart(2, '0')}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                            
                            {displayVendors.length === 0 && (
                                <div className="py-40 text-center border-2 border-dashed border-black/5">
                                     <h3 className="text-4xl font-black uppercase tracking-tighter mb-4 text-black/10">Archive_Not_Found</h3>
                                     <p className="text-[10px] font-black text-black/30 uppercase tracking-[0.4em]">No syndicate member matches this protocol.</p>
                                </div>
                            )}
                        </div>

                    </div>
                </div>

                {/* Final Protocol CTA */}
                <section className="bg-black py-40 overflow-hidden relative">
                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                         <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" />
                    </div>
                    <div className="container relative z-10 text-center">
                        <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase italic leading-none mb-12">
                            Establish <br />
                            Your <span className="outline-text-white">Node</span>
                        </h2>
                        <Link to="/register" className="inline-flex items-center gap-10 px-16 py-8 bg-white text-black text-[11px] font-black uppercase tracking-[0.5em] hover:bg-[#00D1FF] hover:text-white transition-all duration-700 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                            Begin Integration 
                            <Icon icon="solar:round-alt-arrow-right-bold" className="w-6 h-6" />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Vendors;
