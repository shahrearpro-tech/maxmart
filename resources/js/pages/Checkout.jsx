import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Header, Footer, Button } from '../components';
import { Icon } from '@iconify/react';
import { useCart } from '../context/CartContext';
import api from '../api/axios';
import { toast } from 'react-toastify';

const savedAddresses = [
    { id: 1, name: 'Home', line1: '123 Main Street, Apt 4B', city: 'New York', state: 'NY', postal: '10001', isDefault: true },
    { id: 2, name: 'Office', line1: '456 Park Avenue, Floor 12', city: 'New York', state: 'NY', postal: '10022', isDefault: false },
];

const shippingMethods = [
    { id: 'standard', name: 'Standard Shipping', desc: '5–8 business days', price: 0, eta: 'Feb 27 – Mar 3' },
    { id: 'express', name: 'Express Shipping', desc: '2–3 business days', price: 14.99, eta: 'Feb 22 – 24' },
    { id: 'overnight', name: 'Overnight Delivery', desc: 'Next business day', price: 29.99, eta: 'Feb 21' },
];

const StepIndicator = ({ currentStep }) => (
    <div className="flex items-center justify-center gap-0 mb-16">
        {['Archive', 'Clearance', 'Finalize'].map((label, i) => {
            const step = i + 1;
            const isActive = step === currentStep;
            const isComplete = step < currentStep;
            return (
                <div key={label} className="flex items-center">
                    <div className="flex flex-col items-center">
                        <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center font-black text-xs transition-all duration-700 ${isComplete ? 'bg-emerald-500 text-white rotate-[360deg] shadow-xl shadow-emerald-500/20' : isActive ? 'bg-black text-white shadow-3xl shadow-black/20 scale-110' : 'bg-white border border-gray-100 text-gray-300'}`}>
                            {isComplete ? (
                                <Icon icon="solar:check-read-bold" className="w-6 h-6" />
                            ) : (
                                <span className="tabular-nums">0{step}</span>
                            )}
                        </div>
                        <span className={`text-[10px] uppercase tracking-[0.3em] mt-4 font-black transition-colors ${isActive || isComplete ? 'text-black' : 'text-gray-300'}`}>{label}</span>
                    </div>
                    {i < 2 && (
                        <div className="w-12 md:w-24 h-[1px] mx-4 mb-8 bg-gray-100 relative overflow-hidden">
                            <div className={`absolute inset-0 bg-black transition-transform duration-1000 ease-in-out ${step < currentStep ? 'translate-x-0' : '-translate-x-full'}`} />
                        </div>
                    )}
                </div>
            );
        })}
    </div>
);

const Checkout = () => {
    const [step, setStep] = useState(1);
    const [selectedAddress, setSelectedAddress] = useState(1);
    const [selectedShipping, setSelectedShipping] = useState('standard');
    const [addNewAddress, setAddNewAddress] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const { items, cartSubtotal, cartTax, cartShipping, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const shipping = shippingMethods.find(m => m.id === selectedShipping);
    const total = cartTotal + (shipping?.price || 0);

    const handlePlaceOrder = async () => {
        setIsPlacingOrder(true);
        try {
            const address = savedAddresses.find(a => a.id === selectedAddress);
            const shippingAddrString = address
                ? `${address.line1}, ${address.city}, ${address.state} ${address.postal}`
                : "Custom Address";

            const orderData = {
                items: items.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    price: item.price
                })),
                shipping_address: shippingAddrString,
                payment_method: paymentMethod,
                total_amount: total
            };

            const response = await api.post('/api/v1/user/orders', orderData);

            if (response.data.status === 'success') {
                toast.success('Acquisition Finalized Successfully');
                clearCart();
                navigate('/dashboard/orders');
            }
        } catch (error) {
            console.error('Order Error:', error);
            toast.error(error.response?.data?.message || 'Failed to finalize acquisition');
        } finally {
            setIsPlacingOrder(false);
        }
    };

    const OrderSummary = () => (
        <div className="bg-white rounded-[40px] p-10 shadow-3xl border border-gray-100 sticky top-24">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8 flex items-center gap-3">
                <Icon icon="solar:box-bold-duotone" className="w-5 h-5 text-[var(--color-brand)]" />
                Artifact Archive
            </h3>
            <div className="space-y-6 mb-10 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                    <div key={item.key} className="flex items-center gap-5 group">
                        <div className="relative flex-shrink-0">
                            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 group-hover:border-black transition-colors duration-500">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            </div>
                            <span className="absolute -top-2 -right-2 w-7 h-7 bg-black text-white text-[10px] font-black rounded-lg flex items-center justify-center shadow-2xl">
                                {item.quantity}
                            </span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-black text-black truncate uppercase tracking-widest mb-1">{item.name}</p>
                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{item.vendor?.name}</p>
                        </div>
                        <span className="text-sm font-black text-black tracking-tighter tabular-nums">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                ))}
            </div>

            <div className="space-y-4 mb-10">
                <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Foundation</span>
                    <span className="text-xs font-black tracking-tight tabular-nums">${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Logistics</span>
                    <span className={`text-[9px] font-black uppercase tracking-widest ${shipping?.price === 0 ? 'text-emerald-500' : 'text-black'}`}>
                        {shipping?.price === 0 ? 'Complimentary' : `$${shipping?.price?.toFixed(2)}`}
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Duties</span>
                    <span className="text-xs font-black tracking-tight tabular-nums">${cartTax.toFixed(2)}</span>
                </div>
            </div>

            <div className="pt-8 border-t border-gray-100 mb-10">
                <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-1">Settlement</span>
                    <span className="text-4xl font-black text-black tracking-tighter tabular-nums leading-none">${total.toFixed(2)}</span>
                </div>
            </div>

            <div className="p-5 bg-gray-50 rounded-[24px] flex items-center gap-4 border border-gray-100">
                <Icon icon="solar:shield-check-bold" className="w-6 h-6 text-emerald-500" />
                <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 leading-relaxed">
                    Verified SSL encryption <br /> End-to-end security
                </p>
            </div>
        </div>
    );

    return (
        <>
            <Header />
            <main className="min-h-screen pt-16 md:pt-20 bg-gray-50/50">
                <div className="bg-white border-b border-gray-100">
                    <div className="container py-8">
                        <div className="flex items-center gap-4">
                            <Link to="/cart" className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-50 transition-all">
                                <Icon icon="solar:alt-arrow-left-linear" className="w-6 h-6" />
                            </Link>
                            <div>
                                <h1 className="text-3xl font-black text-black tracking-tighter">Acquisition Clearance</h1>
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mt-1">Transaction Node: 8829-QX</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container py-8">
                    <StepIndicator currentStep={step} />

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            {/* Step 1: Address */}
                            {step === 1 && (
                                <div className="space-y-10 animate-fade-in">
                                    <div className="bg-white p-12 rounded-[48px] shadow-3xl border border-gray-100 px-10 md:px-16">
                                        <h2 className="text-4xl font-black mb-12 tracking-tighter">Destination</h2>

                                        {/* Saved Addresses */}
                                        <div className="space-y-5 mb-12">
                                            {savedAddresses.map(addr => (
                                                <label
                                                    key={addr.id}
                                                    className={`flex items-start gap-8 p-8 rounded-[32px] border transition-all duration-500 cursor-pointer ${selectedAddress === addr.id ? 'border-black bg-black text-white shadow-2xl' : 'border-gray-100 hover:border-black/20 hover:bg-gray-50'}`}
                                                >
                                                    <div className="mt-1">
                                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${selectedAddress === addr.id ? 'border-white bg-white' : 'border-gray-200'}`}>
                                                            {selectedAddress === addr.id && <div className="w-2 h-2 rounded-full bg-black" />}
                                                        </div>
                                                        <input
                                                            type="radio"
                                                            name="address"
                                                            value={addr.id}
                                                            checked={selectedAddress === addr.id}
                                                            onChange={() => { setSelectedAddress(addr.id); setAddNewAddress(false); }}
                                                            className="hidden"
                                                        />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-4 mb-2">
                                                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${selectedAddress === addr.id ? 'text-white/60' : 'text-gray-400'}`}>{addr.name}</span>
                                                            {addr.isDefault && (
                                                                <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${selectedAddress === addr.id ? 'bg-white/10 text-white' : 'bg-emerald-50 text-emerald-600'}`}>Primary</span>
                                                            )}
                                                        </div>
                                                        <p className="font-bold text-xl leading-tight mb-2 tracking-tight">{addr.line1}</p>
                                                        <p className={`text-sm font-medium ${selectedAddress === addr.id ? 'text-white/60' : 'text-gray-400'}`}>{addr.city}, {addr.state} {addr.postal}</p>
                                                    </div>
                                                </label>
                                            ))}

                                            <button
                                                onClick={() => { setAddNewAddress(!addNewAddress); setSelectedAddress(null); }}
                                                className={`flex items-center gap-6 w-full p-10 rounded-[32px] border-2 border-dashed transition-all duration-500 ${addNewAddress ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-black/20 hover:bg-gray-50'}`}
                                            >
                                                <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center text-white shadow-xl">
                                                    <Icon icon="solar:add-bold" className="w-6 h-6" />
                                                </div>
                                                <div className="text-left">
                                                    <p className="font-black text-black uppercase tracking-[0.2em] text-[10px] mb-1">Custom Port</p>
                                                    <p className="text-sm font-bold text-gray-400 tracking-tight">Specify a new delivery coordinates</p>
                                                </div>
                                            </button>
                                        </div>

                                        {/* New Address Form */}
                                        {addNewAddress && (
                                            <div className="grid grid-cols-2 gap-6 mb-12 p-10 bg-gray-50 rounded-[40px] animate-slide-up border border-gray-100">
                                                <div className="col-span-2">
                                                    <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-bold uppercase tracking-wide text-xs" placeholder="ARCHIVE RECIPIENT NAME" />
                                                </div>
                                                <div className="col-span-2">
                                                    <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-bold uppercase tracking-wide text-xs" placeholder="STREET APERTURE" />
                                                </div>
                                                <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-bold uppercase tracking-wide text-xs" placeholder="CITY" />
                                                <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-bold uppercase tracking-wide text-xs" placeholder="TERRITORY" />
                                                <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-bold uppercase tracking-wide text-xs" placeholder="POSTAL KEY" />
                                                <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-bold uppercase tracking-wide text-xs" placeholder="COMMS CHANNEL" />
                                            </div>
                                        )}

                                        {/* Shipping Method */}
                                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8 flex items-center gap-3 px-2">
                                            <Icon icon="solar:delivery-bold-duotone" className="w-5 h-5 text-[var(--color-brand)]" />
                                            Logistics Protocol
                                        </h3>
                                        <div className="space-y-4 mb-12">
                                            {shippingMethods.map(method => (
                                                <label
                                                    key={method.id}
                                                    className={`flex items-start gap-8 p-8 rounded-[32px] border transition-all duration-500 cursor-pointer ${selectedShipping === method.id ? 'border-black bg-black text-white shadow-2xl' : 'border-gray-100 hover:border-black/20 hover:bg-gray-50'}`}
                                                >
                                                    <div className="mt-1">
                                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${selectedShipping === method.id ? 'border-white bg-white' : 'border-gray-200'}`}>
                                                            {selectedShipping === method.id && <div className="w-2 h-2 rounded-full bg-black" />}
                                                        </div>
                                                        <input
                                                            type="radio"
                                                            name="shipping"
                                                            value={method.id}
                                                            checked={selectedShipping === method.id}
                                                            onChange={() => setSelectedShipping(method.id)}
                                                            className="hidden"
                                                        />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${selectedShipping === method.id ? 'text-white/60' : 'text-gray-400'}`}>{method.name}</span>
                                                            <span className={`font-black tracking-tight text-xl tabular-nums ${method.price === 0 ? 'text-emerald-500' : (selectedShipping === method.id ? 'text-white' : 'text-black')}`}>
                                                                {method.price === 0 ? 'Complimentary' : `$${method.price}`}
                                                            </span>
                                                        </div>
                                                        <p className={`text-sm font-bold tracking-tight ${selectedShipping === method.id ? 'text-white/60' : 'text-gray-400'}`}>{method.desc} · Arrival {method.eta}</p>
                                                    </div>
                                                </label>
                                            ))}
                                        </div>

                                        <Button
                                            variant="primary"
                                            size="lg"
                                            className="w-full h-20 text-xs font-black uppercase tracking-[0.3em] rounded-[24px] shadow-3xl bg-black text-white border-none hover:scale-[1.02] active:scale-95 transition-all group"
                                            onClick={() => setStep(2)}
                                        >
                                            <span className="flex items-center gap-6">
                                                Initiate Settlement
                                                <Icon icon="solar:arrow-right-linear" className="w-6 h-6 transition-transform group-hover:translate-x-4" />
                                            </span>
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Payment */}
                            {step === 2 && (
                                <div className="space-y-10 animate-fade-in">
                                    <div className="bg-white p-12 rounded-[48px] shadow-3xl border border-gray-100 px-10 md:px-16">
                                        <h2 className="text-4xl font-black mb-12 tracking-tighter">Settlement</h2>

                                        {/* Payment Method Selection */}
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                                            {[
                                                { id: 'card', label: 'Vault Card', icon: 'solar:card-bold' },
                                                { id: 'paypal', label: 'E-Wallet', icon: 'solar:wallet-bold' },
                                                { id: 'wallet', label: 'NexCredit', icon: 'solar:medal-star-bold' },
                                            ].map(m => (
                                                <button
                                                    key={m.id}
                                                    onClick={() => setPaymentMethod(m.id)}
                                                    className={`flex flex-col items-center gap-5 p-10 rounded-[40px] border transition-all duration-500 group ${paymentMethod === m.id ? 'border-black bg-black text-white shadow-2xl' : 'border-gray-100 hover:border-black/20 hover:bg-gray-50 text-gray-400'}`}
                                                >
                                                    <Icon icon={m.icon} className={`w-10 h-10 transition-transform duration-500 group-hover:scale-110 ${paymentMethod === m.id ? 'text-[var(--color-brand)]' : 'text-gray-200'}`} />
                                                    <span className={`text-[9px] font-black uppercase tracking-[0.3em] font-black ${paymentMethod === m.id ? 'text-white' : 'text-gray-400'}`}>{m.label}</span>
                                                </button>
                                            ))}
                                        </div>

                                        {paymentMethod === 'card' && (
                                            <div className="space-y-8 mb-12 p-10 bg-gray-50 rounded-[48px] animate-slide-up border border-gray-100">
                                                <div>
                                                    <label className="block text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4 ml-2">ARCHIVE HOLDER</label>
                                                    <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-bold uppercase tracking-wide text-xs" placeholder="LEGAL REPRESENTATIVE NAME" />
                                                </div>
                                                <div>
                                                    <label className="block text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4 ml-2">VAULT KEY</label>
                                                    <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-black tabular-nums tracking-[0.3em] text-sm" placeholder="XXXX XXXX XXXX XXXX" maxLength="19" />
                                                </div>
                                                <div className="grid grid-cols-2 gap-8">
                                                    <div>
                                                        <label className="block text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4 ml-2">CLEARANCE DATE</label>
                                                        <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-black tabular-nums tracking-widest text-sm" placeholder="MM / YY" maxLength="5" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4 ml-2">CYPHER</label>
                                                        <input className="input-premium h-16 bg-white border-transparent focus:bg-white px-8 rounded-2xl font-black tabular-nums tracking-widest text-sm" placeholder="***" maxLength="4" type="password" />
                                                    </div>
                                                </div>
                                                <label className="flex items-center gap-4 cursor-pointer group px-2">
                                                    <div className="relative w-6 h-6 rounded-lg border-2 border-gray-200 flex items-center justify-center transition-all group-hover:border-black peer-checked:bg-black peer-checked:border-black">
                                                        <input type="checkbox" className="absolute inset-0 opacity-0 cursor-pointer peer" />
                                                        <Icon icon="solar:check-read-bold" className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                                                    </div>
                                                    <span className="text-xs font-black uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">Archive credentials for future acquisitions</span>
                                                </label>
                                            </div>
                                        )}

                                        {paymentMethod === 'paypal' && (
                                            <div className="text-center py-20 bg-gray-50 rounded-[48px] mb-12 border border-gray-100 flex flex-col items-center">
                                                <div className="w-24 h-24 rounded-[32px] bg-white shadow-2xl flex items-center justify-center mb-8">
                                                    <Icon icon="logos:paypal" className="w-12 h-12" />
                                                </div>
                                                <h3 className="text-2xl font-black mb-3 tracking-tighter">E-Wallet Gateway</h3>
                                                <p className="text-xs font-black uppercase tracking-widest text-gray-400 max-w-[250px] leading-relaxed">Authorize your purchase securely <br /> via external credentials.</p>
                                            </div>
                                        )}

                                        {paymentMethod === 'wallet' && (
                                            <div className="p-10 bg-black rounded-[48px] mb-12 text-white shadow-3xl relative overflow-hidden">
                                                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand)] opacity-20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                                                <div className="relative z-10">
                                                    <div className="flex items-center gap-4 mb-6">
                                                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                                                            <Icon icon="solar:medal-star-bold" className="w-6 h-6 text-[var(--color-brand)]" />
                                                        </div>
                                                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">NexCredit Reserves</p>
                                                    </div>
                                                    <p className="text-5xl font-black tracking-tighter mb-6 tabular-nums">$1,245.00</p>
                                                    <div className="h-px bg-white/10 w-full mb-6" />
                                                    <div className="flex items-center gap-3">
                                                        <Icon icon="solar:info-circle-bold" className="w-4 h-4 text-emerald-500" />
                                                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-500">Tier 1 Verification Level Active</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="grid grid-cols-2 gap-6">
                                            <Button variant="ghost" className="h-16 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-black" onClick={() => setStep(1)}>
                                                <Icon icon="solar:alt-arrow-left-linear" className="w-4 h-4 mr-3" /> Address
                                            </Button>
                                            <Button variant="primary" size="lg" className="h-16 rounded-[24px] shadow-3xl bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] border-none group" onClick={() => setStep(3)}>
                                                Review <Icon icon="solar:arrow-right-linear" className="w-4 h-4 ml-3 transition-transform group-hover:translate-x-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Review */}
                            {step === 3 && (
                                <div className="space-y-10 animate-fade-in">
                                    <div className="bg-white p-12 rounded-[48px] shadow-3xl border border-gray-100 px-10 md:px-16">
                                        <h2 className="text-4xl font-black mb-12 tracking-tighter">Verification</h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                                            {/* Recap Cards */}
                                            <div className="p-10 bg-gray-50 rounded-[40px] relative group overflow-hidden border border-transparent hover:border-black/5 transition-all">
                                                <div className="flex items-center justify-between mb-6">
                                                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 flex items-center gap-3">
                                                        <Icon icon="solar:map-point-bold" className="w-4 h-4 text-[var(--color-brand)]" />
                                                        Dispatch
                                                    </p>
                                                    <button onClick={() => setStep(1)} className="text-[9px] font-black uppercase tracking-widest text-black hover:opacity-50">Revise</button>
                                                </div>
                                                <p className="font-bold text-xl tracking-tight leading-tight">
                                                    {savedAddresses.find(a => a.id === selectedAddress)?.line1 || 'Custom Residence'}
                                                </p>
                                                <p className="text-xs font-black text-gray-400 mt-2 uppercase tracking-widest">
                                                    {savedAddresses.find(a => a.id === selectedAddress)?.city}, {savedAddresses.find(a => a.id === selectedAddress)?.state}
                                                </p>
                                            </div>

                                            <div className="p-10 bg-gray-50 rounded-[40px] relative group overflow-hidden border border-transparent hover:border-black/5 transition-all">
                                                <div className="flex items-center justify-between mb-6">
                                                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 flex items-center gap-3">
                                                        <Icon icon="solar:delivery-bold" className="w-4 h-4 text-[var(--color-brand)]" />
                                                        Protocol
                                                    </p>
                                                    <button onClick={() => setStep(1)} className="text-[9px] font-black uppercase tracking-widest text-black hover:opacity-50">Revise</button>
                                                </div>
                                                <p className="font-bold text-xl tracking-tight leading-tight">{shipping?.name}</p>
                                                <p className="text-xs font-black text-gray-400 mt-2 uppercase tracking-widest">Expected {shipping?.eta}</p>
                                            </div>

                                            <div className="p-10 bg-gray-50 rounded-[40px] md:col-span-2 relative group overflow-hidden border border-transparent hover:border-black/5 transition-all">
                                                <div className="flex items-center justify-between mb-6">
                                                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-400 flex items-center gap-3">
                                                        <Icon icon="solar:card-bold" className="w-4 h-4 text-[var(--color-brand)]" />
                                                        Clearing
                                                    </p>
                                                    <button onClick={() => setStep(2)} className="text-[9px] font-black uppercase tracking-widest text-black hover:opacity-50">Revise</button>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                                                        <Icon icon={paymentMethod === 'card' ? 'solar:card-bold' : paymentMethod === 'paypal' ? 'logos:paypal' : 'solar:medal-star-bold'} className="w-8 h-8" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-xl tracking-tight leading-tight">
                                                            {paymentMethod === 'card' ? 'Visa •••• 4242' : paymentMethod === 'paypal' ? 'PayPal Gateway' : 'NexCredit Internal'}
                                                        </p>
                                                        <p className="text-[9px] font-black text-emerald-500 mt-1 tracking-[0.2em] uppercase">Verified Secure Node</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-emerald-50 rounded-[32px] p-8 mb-12 flex items-start gap-6 border border-emerald-100">
                                            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                                                <Icon icon="solar:shield-star-bold" className="w-6 h-6 text-emerald-500" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 mb-1">NexMart Guarantee</p>
                                                <p className="text-xs font-bold text-emerald-800 leading-relaxed max-w-lg">
                                                    This acquisition is protected by our global archival insurance. Your satisfaction is not just expected, it is architected.
                                                </p>
                                            </div>
                                        </div>

                                        <Button
                                            variant="primary"
                                            size="lg"
                                            className={`w-full h-24 text-sm font-black uppercase tracking-[0.4em] rounded-[32px] shadow-3xl relative overflow-hidden group bg-black text-white border-none ${isPlacingOrder ? 'pointer-events-none' : ''}`}
                                            onClick={handlePlaceOrder}
                                        >
                                            {isPlacingOrder ? (
                                                <div className="flex items-center gap-6">
                                                    <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                                                    Authorizing...
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center gap-6">
                                                    Commit Acquisition — ${total.toFixed(2)}
                                                    <Icon icon="solar:check-read-bold" className="w-7 h-7 transition-all duration-700 group-hover:scale-125 group-hover:rotate-12 text-[var(--color-brand)]" />
                                                </div>
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Order Summary Sidebar */}
                        <div>
                            <OrderSummary />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Checkout;
