import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { useCart } from '../../context/CartContext';
import { vendors } from '../../data/mockData';

const ProductCard = ({
    product,
    onAddToWishlist,
    onQuickView,
    className = '',
    layout = 'grid',
}) => {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [addedFeedback, setAddedFeedback] = useState(false);
    const { addToCart } = useCart();

    const {
        id,
        name,
        slug,
        vendor: initialVendor,
        vendorSlug,
        price,
        originalPrice,
        original_price, // Real DB
        rating = 0,
        reviewCount = 0,
        image,
        stock = 10,
        total_stock, // Real DB
    } = product;

    const displayOriginalPrice = originalPrice || original_price;
    const displayStock = total_stock !== undefined ? total_stock : stock;

    // Resolve vendor dynamically
    const vendor = initialVendor || product?.vendor;

    const handleWishlistClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsWishlisted(!isWishlisted);
        onAddToWishlist?.(id);
    };

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
        setAddedFeedback(true);
        setTimeout(() => setAddedFeedback(false), 1500);
    };

    const handleQuickView = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onQuickView?.(product);
    };

    const discountPercent = displayOriginalPrice ? Math.round(((displayOriginalPrice - price) / displayOriginalPrice) * 100) : 0;

    return (
        <div className={`group relative bg-white rounded-[40px] overflow-hidden transition-all duration-1000 border border-transparent hover:border-black/5 hover:shadow-2xl hover:shadow-black/5 flex ${layout === 'list' ? 'flex-col sm:flex-row items-center p-4 gap-8' : 'flex-col h-full'} ${className}`}>
            {/* Image Section */}
            <div className={`relative ${layout === 'list' ? 'w-full sm:w-64 aspect-square sm:aspect-auto sm:h-64 rounded-[32px] flex-shrink-0' : 'aspect-[3/4] rounded-[32px] m-2 mb-0'} overflow-hidden bg-gray-50`}>
                
                {/* Overlay Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />

                {/* Badges */}
                <div className="absolute top-5 left-5 z-20 flex flex-col gap-2">
                    {discountPercent > 0 && (
                        <div className="bg-black text-white text-[9px] font-black px-4 py-2 rounded-[12px] shadow-2xl uppercase tracking-[0.2em] flex items-center gap-2 backdrop-blur-md">
                            <Icon icon="solar:tag-bold" className="w-3.5 h-3.5 text-white" />
                            -{discountPercent}%
                        </div>
                    )}
                    {displayStock < 5 && displayStock > 0 && (
                        <div className="bg-white text-black text-[9px] font-black px-4 py-2 rounded-[12px] shadow-2xl uppercase tracking-[0.2em] flex items-center gap-2">
                            <Icon icon="solar:fire-bold" className="w-3.5 h-3.5" />
                            Rare
                        </div>
                    )}
                </div>

                {/* Wishlist Button */}
                <button
                    onClick={handleWishlistClick}
                    className={`absolute top-5 right-5 z-20 w-12 h-12 rounded-full backdrop-blur-xl flex items-center justify-center transition-all duration-700 shadow-xl border border-white/20 ${isWishlisted ? 'bg-black text-white scale-110' : 'bg-white/50 text-black hover:bg-black hover:text-white hover:border-black'}`}
                >
                    <Icon
                        icon={isWishlisted ? "solar:heart-bold" : "solar:heart-linear"}
                        className={`w-5 h-5 transition-transform duration-700 ${isWishlisted ? 'scale-110' : 'group-hover/btn:scale-125'}`}
                    />
                </button>

                <Link to={`/product/${slug}`} className="block w-full h-full">
                    {!imageLoaded && (
                        <div className="absolute inset-0 bg-gray-100 animate-pulse" />
                    )}
                    <img
                        src={image || 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600&h=800&fit=crop'}
                        alt={name}
                        className={`w-full h-full object-cover transition-all duration-[1500ms] group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                        onLoad={() => setImageLoaded(true)}
                    />
                </Link>

                {/* Glassmorphic Actions (Grid Only) */}
                {layout === 'grid' && (
                    <div className="absolute inset-x-5 bottom-5 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 flex gap-2">
                        <button
                            onClick={handleQuickView}
                            className="flex-1 h-14 bg-white/30 backdrop-blur-xl hover:bg-white text-white hover:text-black border border-white/20 hover:border-white text-[10px] font-black uppercase tracking-[0.3em] rounded-[16px] flex items-center justify-center gap-2 transition-all shadow-2xl"
                        >
                            <Icon icon="solar:minimalistic-magnifer-bold" className="w-4 h-4" />
                            Inspect
                        </button>
                        <button
                            onClick={handleAddToCart}
                            disabled={displayStock === 0}
                            className={`flex-1 h-14 text-[10px] font-black uppercase tracking-[0.3em] rounded-[16px] flex items-center justify-center gap-2 transition-all shadow-2xl ${addedFeedback
                                ? 'bg-black text-white'
                                : displayStock === 0
                                    ? 'bg-gray-400 text-white cursor-not-allowed'
                                    : 'bg-white text-black hover:bg-black hover:text-white'
                                }`}
                        >
                            {addedFeedback ? (
                                <>
                                    <Icon icon="solar:check-read-bold" className="w-4 h-4" />
                                    Done
                                </>
                            ) : (
                                <>
                                    <Icon icon="solar:cart-large-bold" className="w-4 h-4" />
                                    {displayStock === 0 ? 'Empty' : 'Add'}
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>

            {/* Content Section */}
            <div className={`${layout === 'list' ? 'flex flex-col flex-1 py-4 sm:pr-8 w-full' : 'p-6 sm:p-8 flex flex-col flex-1'}`}>
                {/* Vendor & Status */}
                <div className="flex items-center justify-between mb-4">
                    <Link
                        to={`/store/${vendor?.slug}`}
                        className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black transition-colors flex items-center gap-2"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-black/20" />
                        {vendor?.shop_name || vendor?.name}
                    </Link>
                    <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1 rounded-full">
                        <Icon icon="solar:star-bold" className="w-3 h-3 text-black" />
                        <span className="text-[9px] font-black tabular-nums tracking-widest">{Number(rating).toFixed(1)}</span>
                    </div>
                </div>

                {/* Title */}
                <Link to={`/product/${slug}`} className={`block ${layout === 'list' ? 'mb-4' : 'mb-8'}`}>
                    <h3 className={`${layout === 'list' ? 'text-xl lg:text-3xl' : 'text-base lg:text-lg'} font-black text-black uppercase tracking-tighter leading-none group-hover:text-gray-500 transition-colors line-clamp-2`}>
                        {name}
                    </h3>
                </Link>

                {layout === 'list' && (
                    <p className="text-gray-500 font-medium text-sm line-clamp-2 mb-6 max-w-xl">
                        A highly curated premium artifact engineered for the modern architect. Features high-end materials and unparalleled build quality.
                    </p>
                )}

                {/* List Mode Actions */}
                {layout === 'list' && (
                    <div className="flex items-center gap-3 mb-6 mt-auto">
                        <button
                            onClick={handleQuickView}
                            className="h-12 px-6 bg-gray-50 hover:bg-gray-100 text-black text-[10px] font-black uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 transition-all"
                        >
                            <Icon icon="solar:eye-bold" className="w-4 h-4" />
                            Details
                        </button>
                        <button
                            onClick={handleAddToCart}
                            disabled={displayStock === 0}
                            className={`h-12 px-8 text-[10px] font-black uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl ${addedFeedback
                                ? 'bg-emerald-500 text-white'
                                : displayStock === 0
                                    ? 'bg-gray-400 text-white cursor-not-allowed'
                                    : 'bg-black text-white hover:bg-gray-900 active:scale-95'
                                }`}
                        >
                            {addedFeedback ? (
                                <>
                                    <Icon icon="solar:check-read-bold" className="w-4 h-4" />
                                    Added
                                </>
                            ) : (
                                <>
                                    <Icon icon="solar:cart-large-bold" className="w-4 h-4" />
                                    {displayStock === 0 ? 'Exhausted' : 'Acquire Artifact'}
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* Footer Section */}
                <div className={`mt-auto pt-6 border-t border-gray-100 flex items-center justify-between`}>
                    <div className="flex flex-col">
                        {displayOriginalPrice && typeof displayOriginalPrice === 'number' && displayOriginalPrice > price && (
                            <span className="text-[10px] font-black text-gray-300 line-through tracking-widest tabular-nums mb-1">
                                USD {Number(displayOriginalPrice).toFixed(2)}
                            </span>
                        )}
                        <span className={`${layout === 'list' ? 'text-3xl lg:text-4xl' : 'text-2xl'} font-black text-black tracking-tighter tabular-nums leading-none`}>
                            ${Number(price || 0).toFixed(2)}
                        </span>
                    </div>

                    {/* Minimalist Stock Indicator */}
                    <div className="flex flex-col items-end">
                        <div className="h-1.5 w-16 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-1000 ${displayStock < 10 ? 'bg-amber-500' : 'bg-black'}`}
                                style={{ width: `${Math.min(100, (displayStock / 20) * 100)}%` }}
                            />
                        </div>
                        <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400 mt-2">
                            {displayStock > 0 ? `${displayStock} IN VAULT` : 'SOLD OUT'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Skeleton Product Card with premium lines
export const ProductCardSkeleton = ({ layout = 'grid' }) => (
    <div className={`bg-white rounded-[32px] overflow-hidden border border-gray-100 flex ${layout === 'list' ? 'flex-col sm:flex-row items-center p-4 gap-6' : 'flex-col h-full'} animate-pulse shadow-sm`}>
        <div className={`${layout === 'list' ? 'w-full sm:w-56 aspect-square sm:aspect-auto sm:h-56 rounded-[24px]' : 'aspect-[4/5]'} bg-gray-100`} />
        <div className={`${layout === 'list' ? 'flex-1 w-full py-4 sm:pr-8' : 'p-6 w-full'}`}>
            <div className="flex justify-between mb-3 border-b border-transparent">
                <div className="h-2 w-16 bg-gray-100 rounded" />
                <div className="h-2 w-8 bg-gray-100 rounded" />
            </div>
            <div className={`h-5 ${layout === 'list' ? 'w-full max-w-md' : 'w-full'} bg-gray-100 rounded mb-3`} />
            <div className={`h-5 ${layout === 'list' ? 'w-2/3 max-w-sm mb-6' : 'w-2/3 mb-6'} bg-gray-100 rounded`} />

            {layout === 'list' && (
                <>
                    <div className="h-3 w-full bg-gray-100 rounded mb-2" />
                    <div className="h-3 w-4/5 bg-gray-100 rounded mb-8" />
                    <div className="flex gap-3 mb-6">
                        <div className="h-12 w-24 bg-gray-100 rounded-2xl" />
                        <div className="h-12 w-48 bg-gray-100 rounded-2xl" />
                    </div>
                </>
            )}

            <div className="pt-5 border-t border-gray-100 flex justify-between">
                <div className="h-8 w-20 bg-gray-100 rounded" />
                <div className="h-8 w-16 bg-gray-100 rounded" />
            </div>
        </div>
    </div>
);

export default ProductCard;

