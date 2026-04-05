import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

const Footer = () => {
    const footerLinks = {
        shop: [
            { name: 'All Products', href: '/shop' },
            { name: 'Featured', href: '/featured' },
            { name: 'Flash Sales', href: '/flash-sales' },
            { name: 'New Arrivals', href: '/new-arrivals' },
            { name: 'Best Sellers', href: '/best-sellers' },
        ],
        vendors: [
            { name: 'Become a Vendor', href: '/vendor/register' },
            { name: 'Vendor Dashboard', href: '/vendor/dashboard' },
            { name: 'Vendor Packages', href: '/vendor/packages' },
            { name: 'Success Stories', href: '/success-stories' },
            { name: 'Vendor Blog', href: '/vendor/blog' },
        ],
        company: [
            { name: 'About Us', href: '/about' },
            { name: 'Careers', href: '/careers' },
            { name: 'Press', href: '/press' },
            { name: 'Contact', href: '/contact' },
            { name: 'Blog', href: '/blog' },
        ],
        support: [
            { name: 'Help Center', href: '/help' },
            { name: 'Returns & Refunds', href: '/returns' },
            { name: 'Shipping Info', href: '/shipping' },
            { name: 'Track Order', href: '/track' },
            { name: 'My Dashboard', href: '/dashboard' },
            { name: 'FAQs', href: '/faqs' },
        ],
        legal: [
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Cookie Policy', href: '/cookies' },
            { name: 'Vendor Agreement', href: '/vendor-agreement' },
        ],
    };

    const socialLinks = [
        { name: 'Facebook', icon: 'line-md:facebook', href: 'https://facebook.com' },
        { name: 'Twitter', icon: 'line-md:twitter-x', href: 'https://twitter.com' },
        { name: 'Instagram', icon: 'line-md:instagram', href: 'https://instagram.com' },
        { name: 'LinkedIn', icon: 'line-md:linkedin', href: 'https://linkedin.com' },
        { name: 'YouTube', icon: 'line-md:youtube', href: 'https://youtube.com' },
    ];

    const paymentMethods = [
        { name: 'Visa', icon: 'logos:visa' },
        { name: 'Mastercard', icon: 'logos:mastercard' },
        { name: 'Amex', icon: 'logos:amex' },
        { name: 'PayPal', icon: 'logos:paypal' },
        { name: 'Apple Pay', icon: 'logos:apple-pay' },
        { name: 'Google Pay', icon: 'logos:google-pay-icon' },
    ];

    return (
        <footer className="relative bg-[#050505] text-white pt-32 pb-16 overflow-hidden border-t border-white/5">
            {/* Architectural Grid Background */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik02MCAwaC0xdjYwSDBWMGgxdjU5aDU5VjB6IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+')] opacity-20" />
            
            {/* Decorative Pulse */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container relative z-10">
                {/* Main Footer Content */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-16 mb-24">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-3 lg:col-span-2 pr-8">
                        <Link to="/" className="flex items-center gap-4 mb-10 group inline-flex">
                            <div className="w-12 h-12 rounded-[12px] bg-white flex items-center justify-center text-black font-black text-2xl transition-all duration-700 group-hover:bg-black group-hover:text-white group-hover:border group-hover:border-white/20 group-hover:rounded-full group-hover:rotate-180 overflow-hidden relative">
                                <span className="relative z-10 transition-transform duration-700 group-hover:-rotate-180">N</span>
                            </div>
                            <span className="text-3xl font-black tracking-tighter lowercase">nexmart<span className="text-gray-500">.</span></span>
                        </Link>
                        <p className="text-gray-400 text-[11px] uppercase tracking-[0.2em] mb-12 max-w-xs leading-relaxed font-black">
                            The definitive destination for premium curation. Experience a world-class marketplace where quality meets global accessibility.
                        </p>

                        {/* Newsletter Protocol */}
                        <div className="mb-10">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-6">Establish Connection</h4>
                            <div className="flex gap-2 p-1.5 bg-white/5 rounded-[16px] border border-white/10 focus-within:border-white/40 focus-within:bg-white/10 transition-all duration-500">
                                <input
                                    type="email"
                                    placeholder="transmit@email.com"
                                    className="flex-1 px-4 py-3 bg-transparent text-[11px] font-black tracking-widest uppercase text-white placeholder-gray-600 focus:outline-none"
                                />
                                <button className="px-8 py-3 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] rounded-[12px] hover:bg-gray-200 hover:scale-95 transition-all duration-300">
                                    Sync
                                </button>
                            </div>
                        </div>
                        {/* Social Network */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-[16px] bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black hover:-translate-y-1 transition-all duration-500 border border-white/5"
                                    aria-label={social.name}
                                >
                                    <Icon icon={social.icon} className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div> {/* Added missing closing tag for Brand Column mb-10 block */}

                    {/* Navigation Columns */}
                    {['shop', 'vendors', 'company', 'support'].map((section) => (
                        <div key={section}>
                            <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-500 mb-8">{section}</h4>
                            <ul className="space-y-5">
                                {footerLinks[section].map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.href}
                                            className="text-[11px] font-bold text-gray-300 hover:text-white transition-colors inline-block group uppercase tracking-widest relative"
                                        >
                                            {link.name}
                                            <span className="absolute -bottom-1 left-0 h-px w-0 bg-white group-hover:w-full transition-all duration-500" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-16 border-t border-white/5 mt-16">
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
                        <div className="flex flex-col items-center lg:items-start gap-4">
                            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">
                                © 2026 NEXMART HOLDINGS. ALL RIGHTS RESERVED.
                            </p>
                            <div className="flex gap-8 mt-2">
                                {footerLinks.legal.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 hover:text-white transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Payment Protocols */}
                        <div className="flex flex-col items-center lg:items-end gap-6">
                            <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                                <Icon icon="solar:shield-check-bold" className="text-white w-4 h-4" />
                                <span className="text-gray-400 text-[9px] font-black uppercase tracking-[0.3em]">Encrypted Framework</span>
                            </div>
                            <div className="flex flex-wrap justify-center gap-4">
                                {paymentMethods.map((method) => (
                                    <div
                                        key={method.name}
                                        className="h-8 px-3 bg-white/5 rounded-lg flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 border border-white/5"
                                        title={method.name}
                                    >
                                        <Icon icon={method.icon} className="h-4 w-auto" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
