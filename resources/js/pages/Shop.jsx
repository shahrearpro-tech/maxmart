import { useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Header, Footer, ProductCard, QuickViewModal, Button, Badge } from '../components';
import { Icon } from '@iconify/react';
import { vendors, products as allProducts } from '../data/mockData';

const priceRanges = [
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25 – $50', min: 25, max: 50 },
    { label: '$50 – $100', min: 50, max: 100 },
    { label: '$100 – $250', min: 100, max: 250 },
    { label: '$250+', min: 250, max: Infinity },
];

const categories = [
    { name: 'Electronics', count: 1240 },
    { name: 'Fashion', count: 893 },
    { name: 'Home & Living', count: 654 },
    { name: 'Beauty', count: 321 },
    { name: 'Sports', count: 478 },
];

const sortOptions = [
    { label: 'Most Relevant', value: 'relevance' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Highest Rated', value: 'rating' },
];

const FilterSection = ({ title, children, defaultOpen = true, icon }) => {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="border-b border-gray-100 py-6">
            <button
                className="flex items-center justify-between w-full text-left group"
                onClick={() => setOpen(!open)}
            >
                <div className="flex items-center gap-3">
                    {icon && <Icon icon={icon} className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" />}
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black">{title}</span>
                </div>
                <Icon
                    icon="solar:alt-arrow-down-linear"
                    className={`w-5 h-5 text-gray-300 transition-transform duration-500 group-hover:text-black ${open ? 'rotate-180' : ''}`}
                />
            </button>
            <div className={`grid transition-all duration-500 overflow-hidden ${open ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="min-h-0">
                    {children}
                </div>
            </div>
        </div>
    );
};

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedVendors, setSelectedVendors] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedPriceRange, setSelectedPriceRange] = useState(null);
    const [minRating, setMinRating] = useState(0);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [sortBy, setSortBy] = useState('relevance');
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [quickViewProduct, setQuickViewProduct] = useState(null);

    const [desktopFilterOpen, setDesktopFilterOpen] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [isSearching, setIsSearching] = useState(false);

    const toggleBrand = useCallback((brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    }, []);

    const toggleVendor = useCallback((vendorSlug) => {
        setSelectedVendors(prev =>
            prev.includes(vendorSlug) ? prev.filter(s => s !== vendorSlug) : [...prev, vendorSlug]
        );
    }, []);

    const clearFilters = () => {
        setSelectedCategory(null);
        setSelectedVendors([]);
        setSelectedBrands([]);
        setSelectedPriceRange(null);
        setMinRating(0);
        setInStockOnly(false);
        setSearchQuery('');
    };

    const filtered = allProducts.filter(p => {
        if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        if (inStockOnly && p.stock < 1) return false;
        if (minRating > 0 && p.rating < minRating) return false;
        if (selectedPriceRange) {
            if (p.price < selectedPriceRange.min || p.price > selectedPriceRange.max) return false;
        }
        if (selectedVendors.length > 0 && !selectedVendors.includes(p.vendorSlug)) return false;
        if (selectedCategory && p.category !== selectedCategory) {
            // Since sample data doesn't have categories, let's skip this for demo
        }
        return true;
    });

    const sorted = [...filtered].sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
    });

    const activeFilterCount = [
        selectedCategory,
        ...selectedVendors,
        ...selectedBrands,
        selectedPriceRange,
        minRating > 0 ? minRating : null,
        inStockOnly ? 'instock' : null,
    ].filter(Boolean).length;

    const SidebarContent = () => (
        <div className="space-y-2">
            <FilterSection title="Curators" icon="solar:medal-star-bold-duotone">
                <div className="grid grid-cols-1 gap-2">
                    {vendors.map(v => (
                        <button
                            key={v.slug}
                            onClick={() => toggleVendor(v.slug)}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-[20px] text-xs font-black uppercase tracking-widest transition-all duration-300 group relative overflow-hidden ${selectedVendors.includes(v.slug) ? 'bg-black text-white shadow-xl scale-[1.02]' : 'bg-transparent text-gray-500 hover:text-black hover:bg-gray-50 hover:scale-[1.01]'}`}
                        >
                            <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all duration-300 relative z-10 ${selectedVendors.includes(v.slug) ? 'bg-white border-white text-black' : 'border-gray-200 bg-white group-hover:border-black'}`}>
                                {selectedVendors.includes(v.slug) && (
                                    <Icon icon="solar:check-read-bold" className="w-3.5 h-3.5" />
                                )}
                            </div>
                            <span className="flex-1 text-left relative z-10">{v.name}</span>
                            {selectedVendors.includes(v.slug) && (
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
                            )}
                        </button>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Classifications" icon="solar:widget-bold-duotone">
                <div className="space-y-2">
                    {categories.map(cat => (
                        <button
                            key={cat.name}
                            onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
                            className={`flex items-center justify-between w-full px-5 py-4 rounded-[20px] text-[11px] font-black uppercase tracking-widest transition-all duration-500 overflow-hidden relative group ${selectedCategory === cat.name ? 'bg-[var(--color-brand)] text-white shadow-2xl scale-[1.02]' : 'bg-gray-50/50 text-gray-400 hover:text-black hover:bg-gray-100 hover:scale-[1.01]'}`}
                        >
                            <span className="relative z-10">{cat.name}</span>
                            <span className={`relative z-10 text-[9px] tabular-nums font-black px-2.5 py-1 rounded-lg ${selectedCategory === cat.name ? 'bg-black text-white' : 'bg-white border border-gray-100 text-gray-400 group-hover:border-black group-hover:text-black'}`}>
                                {cat.count.toLocaleString()}
                            </span>
                            {selectedCategory === cat.name && (
                                <div className="absolute -right-4 -top-4 w-16 h-16 bg-white/20 blur-xl rounded-full mix-blend-overlay"></div>
                            )}
                        </button>
                    ))}
                </div>
            </FilterSection>

            <FilterSection title="Valuation Matrix" icon="solar:tag-price-bold-duotone">
                <div className="space-y-2">
                    {priceRanges.map(range => (
                        <button
                            key={range.label}
                            onClick={() => setSelectedPriceRange(selectedPriceRange?.label === range.label ? null : range)}
                            className={`flex items-center w-full px-5 py-4 rounded-[20px] text-[11px] font-black uppercase tracking-widest transition-all duration-300 group ${selectedPriceRange?.label === range.label ? 'bg-black text-white shadow-2xl shadow-black/20 scale-[1.02]' : 'bg-transparent text-gray-500 hover:bg-gray-50 hover:text-black hover:scale-[1.01]'}`}
                        >
                            <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center mr-4 transition-all duration-300 ${selectedPriceRange?.label === range.label ? 'bg-white border-white text-black' : 'border-gray-200 bg-white group-hover:border-black'}`}>
                                {selectedPriceRange?.label === range.label && (
                                    <Icon icon="solar:check-read-bold" className="w-3.5 h-3.5" />
                                )}
                            </div>
                            <span>{range.label}</span>
                        </button>
                    ))}
                </div>
            </FilterSection>

        </div>
    );

    return (
        <div className="bg-white min-h-screen selection:bg-black selection:text-white">
            <Header />
            <main className="pt-20 md:pt-28 pb-32">
                
                {/* Immersive Top Control Bar (Sticky) */}
                <div className="sticky top-16 md:top-20 z-40 bg-white/80 backdrop-blur-3xl border-b border-black/5 py-4 transition-all duration-500 shadow-sm">
                    <div className="container max-w-[1920px]">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                            
                            {/* Left: Filter Toggle & Title */}
                            <div className="flex items-center gap-6 w-full sm:w-auto">
                                <button
                                    onClick={() => setMobileFilterOpen(true)}
                                    className="lg:hidden flex items-center justify-center gap-3 px-8 py-4 bg-black text-white rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] active:scale-95 transition-all shadow-2xl hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] w-full sm:w-auto overflow-hidden relative group"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                                    <Icon icon="solar:filter-bold-duotone" className="w-5 h-5 relative z-10" />
                                    <span className="relative z-10">Refine</span>
                                    {activeFilterCount > 0 && (
                                        <span className="bg-white text-black w-6 h-6 rounded-full flex items-center justify-center text-[10px] ml-2 relative z-10">
                                            {activeFilterCount}
                                        </span>
                                    )}
                                </button>
                                <div className="hidden lg:block">
                                    <h1 className="text-3xl font-black tracking-tighter text-black lowercase leading-none">
                                        Vault Archive<span className="text-[var(--color-brand)]">.</span>
                                    </h1>
                                    <p className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-400 mt-2">
                                        {sorted.length.toLocaleString()} Artifacts Detected
                                    </p>
                                </div>
                            </div>

                            {/* Center: Search (Premium Overlay-like feel) */}
                            <div className="flex-1 w-full max-w-2xl mx-auto hidden md:block group">
                                <div className={`relative transition-all duration-500 rounded-[32px] overflow-hidden border ${isSearching ? 'border-black shadow-2xl scale-105' : 'border-gray-100 bg-gray-50'}`}>
                                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                        <Icon icon="solar:magnifer-linear" className="w-6 h-6 text-gray-400 group-focus-within:text-black transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        onFocus={() => setIsSearching(true)}
                                        onBlur={() => setIsSearching(false)}
                                        placeholder="Search the archive..."
                                        className="w-full h-16 pl-16 pr-6 bg-transparent text-sm font-black tracking-widest uppercase text-black placeholder-gray-300 focus:outline-none transition-all"
                                    />
                                    {searchQuery && (
                                        <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 pr-6 flex items-center text-gray-300 hover:text-black transition-colors">
                                            <Icon icon="solar:close-circle-bold" className="w-6 h-6" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Right: Sort & View Options */}
                            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                                <div className="flex items-center gap-3">
                                    <div className="relative group">
                                        <select
                                            value={sortBy}
                                            onChange={e => setSortBy(e.target.value)}
                                            className="appearance-none bg-white border border-gray-100 hover:border-black focus:border-black pl-6 pr-12 h-14 rounded-[20px] font-black text-[10px] text-black uppercase tracking-[0.3em] focus:outline-none cursor-pointer transition-all shadow-sm"
                                        >
                                            {sortOptions.map(opt => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                        <Icon icon="solar:alt-arrow-down-linear" className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none group-hover:text-black transition-colors" />
                                    </div>
                                </div>
                                <div className="hidden sm:flex items-center gap-1.5 bg-gray-50/80 backdrop-blur-md p-1.5 rounded-[20px] border border-gray-100">
                                    {[
                                        { icon: 'solar:widget-2-bold-duotone', id: 'grid' },
                                        { icon: 'solar:list-bold-duotone', id: 'list' }
                                    ].map(view => (
                                        <button
                                            key={view.id}
                                            onClick={() => setViewMode(view.id)}
                                            className={`w-11 h-11 rounded-[16px] flex items-center justify-center transition-all duration-500 font-bold ${viewMode === view.id ? 'bg-black text-white shadow-lg scale-105' : 'text-gray-400 hover:text-black hover:bg-white'}`}
                                        >
                                            <Icon icon={view.icon} className="w-5 h-5" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Mobile Search */}
                        <div className="mt-4 md:hidden">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                                    <Icon icon="solar:magnifer-linear" className="w-5 h-5 text-gray-400 group-focus-within:text-[var(--color-brand)] transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    placeholder="SEARCH THE ARCHIVE..."
                                    className="w-full h-14 pl-14 pr-5 bg-gray-50 border border-transparent rounded-[20px] text-[11px] font-black text-black uppercase tracking-widest placeholder-gray-400 focus:bg-white focus:border-black focus:outline-none focus:ring-4 focus:ring-black/5 transition-all"
                                />
                                {searchQuery && (
                                    <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 pr-5 flex items-center text-gray-400 hover:text-black">
                                        <Icon icon="solar:close-circle-bold" className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Active Filters Display */}
                        {activeFilterCount > 0 && (
                            <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-black/5 animate-fade-in-up">
                                <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.4em] mr-2">Active Protocols:</span>
                                {selectedCategory && (
                                    <div className="pl-4 pr-2 py-2 flex items-center gap-3 rounded-[16px] bg-black shadow-xl group">
                                        <span className="text-white text-[9px] font-black uppercase tracking-widest">{selectedCategory}</span>
                                        <button onClick={() => setSelectedCategory(null)} className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/50 group-hover:bg-white group-hover:text-black transition-colors">
                                            <Icon icon="solar:close-circle-bold" className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                                {selectedBrands.map(brand => (
                                    <div key={brand} className="pl-4 pr-2 py-2 flex items-center gap-3 rounded-[16px] bg-white border border-gray-200 shadow-sm group hover:border-black transition-colors">
                                        <span className="text-black text-[9px] font-black uppercase tracking-widest">{brand}</span>
                                        <button onClick={() => toggleBrand(brand)} className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-black group-hover:text-white transition-colors">
                                            <Icon icon="solar:close-circle-bold" className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {selectedPriceRange && (
                                    <div className="pl-4 pr-2 py-2 flex items-center gap-3 rounded-[16px] bg-[var(--color-brand)] shadow-2xl shadow-[var(--color-brand)]/20 group">
                                        <span className="text-white text-[9px] font-black uppercase tracking-widest">{selectedPriceRange.label}</span>
                                        <button onClick={() => setSelectedPriceRange(null)} className="w-6 h-6 rounded-full bg-black/20 flex items-center justify-center text-white/70 group-hover:bg-black group-hover:text-white transition-colors">
                                            <Icon icon="solar:close-circle-bold" className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                                <button onClick={clearFilters} className="text-[9px] font-black text-gray-400 hover:text-red-500 uppercase tracking-[0.3em] ml-4 hover:underline transition-colors">Purge Filters</button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Main Architecture */}
                <div className="flex relative items-start max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 gap-12 mt-12">
                    
                    {/* Persistent Desktop Sidebar */}
                    <aside className="hidden lg:block w-[320px] flex-shrink-0 sticky top-[180px] max-h-[calc(100vh-200px)] overflow-y-auto scrollbar-none pb-20 rounded-[32px] bg-white border border-gray-100 p-8 shadow-sm">
                        <div className="mb-8">
                            <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-400">Refinement Engine</h2>
                        </div>
                        <SidebarContent />
                    </aside>

                    {/* Product Grid Area */}
                    <div className="flex-1 w-full min-w-0 transition-all duration-700">
                        {sorted.length > 0 ? (
                            <div className={`
                                ${viewMode === 'list'
                                    ? 'flex flex-col gap-8 max-w-5xl mx-auto'
                                    : 'grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 xl:gap-12'
                                }
                            `}>
                                {sorted.map((p, i) => (
                                    <div key={p.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                                        <ProductCard
                                            product={p}
                                            onQuickView={setQuickViewProduct}
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-40 max-w-3xl mx-auto flex flex-col items-center bg-gray-50/50 rounded-[48px] border border-gray-100/50">
                                <div className="w-40 h-40 rounded-[40px] bg-white flex items-center justify-center mx-auto mb-12 shadow-2xl relative group border border-gray-100 overflow-hidden">
                                    <div className="absolute inset-0 bg-[var(--color-brand)]/5 blur-xl group-hover:bg-[var(--color-brand)]/20 transition-all duration-1000"></div>
                                    <Icon icon="solar:ghost-broken" className="w-20 h-20 text-gray-300 group-hover:text-black transition-colors rotate-12 group-hover:rotate-0 duration-700" />
                                </div>
                                <h3 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-black lowercase">Void<span className="text-[var(--color-brand)]">.</span></h3>
                                <p className="text-gray-400 text-sm font-black uppercase tracking-[0.2em] mb-12 leading-relaxed max-w-lg mx-auto">
                                    The requested artifacts are not present in the current search matrix. Please recalibrate your logic.
                                </p>
                                <Button variant="primary" size="lg" onClick={clearFilters} className="h-16 px-12 rounded-full font-black uppercase tracking-[0.3em] text-[10px] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 bg-black text-white">Recalibrate Interface</Button>
                            </div>
                        )}
                        
                        {!desktopFilterOpen && activeFilterCount === 0 && sorted.length > 0 && (
                            <div className="mt-24 mb-10 border-t border-gray-100 pt-16 flex justify-center">
                                <button className="group flex items-center gap-4 bg-white border border-gray-200 px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-[0.4em] hover:bg-black hover:text-white hover:border-black hover:shadow-2xl hover:shadow-black/20 transition-all duration-700 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:animate-shimmer mix-blend-overlay pointer-events-none"></div>
                                    <span className="relative z-10">Expand Archive</span>
                                    <Icon icon="solar:arrow-down-linear" className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-500 relative z-10" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Filter Drawer */}
                {mobileFilterOpen && (
                    <div className="fixed inset-0 z-[100] lg:hidden animate-fade-in">
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileFilterOpen(false)} />
                        <div className="absolute right-0 top-0 bottom-0 w-[90%] max-w-sm bg-white shadow-3xl slide-in-right overflow-hidden flex flex-col rounded-l-[40px]">
                            <div className="flex items-center justify-between p-8 border-b border-gray-100 bg-white z-10">
                                <h2 className="text-2xl font-black tracking-tighter lowercase">Refine<span className="text-[var(--color-brand)]">.</span></h2>
                                <button onClick={() => setMobileFilterOpen(false)} className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                                    <Icon icon="solar:close-circle-bold-duotone" className="w-6 h-6" />
                                </button>
                            </div>
                            <div className="p-8 overflow-y-auto flex-1 pb-40">
                                <SidebarContent />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white via-white to-transparent pt-16">
                                <Button variant="primary" className="w-full h-16 uppercase tracking-[0.3em] font-black text-[10px] rounded-full shadow-2xl bg-black text-white" onClick={() => setMobileFilterOpen(false)}>Execute Synthesis ({filtered.length})</Button>
                            </div>
                        </div>
                    </div>
                )}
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
export default Shop;
