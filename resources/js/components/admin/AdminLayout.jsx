import { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { Icon } from '@iconify/react';
import NotificationPanel from './NotificationPanel';

const AdminLayout = () => {
    const { admin, logout } = useAdminAuth();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const navItems = [
        { path: '/admin', icon: 'solar:pie-chart-2-bold-duotone', label: 'Overview' },
        { label: 'Marketplace', group: true },
        { path: '/admin/vendors', icon: 'solar:shop-bold-duotone', label: 'Vendors' },
        { path: '/admin/products', icon: 'solar:box-bold-duotone', label: 'Products' },
        { path: '/admin/categories', icon: 'solar:folder-bold-duotone', label: 'Categories' },
        { path: '/admin/brands', icon: 'solar:bookmark-bold-duotone', label: 'Brands' },
        { path: '/admin/orders', icon: 'solar:cart-large-bold-duotone', label: 'Orders' },
        { label: 'Promotions', group: true },
        { path: '/admin/promotions', icon: 'solar:sale-bold-duotone', label: 'Coupons' },
        { path: '/admin/flash-sales', icon: 'solar:fire-bold-duotone', label: 'Flash Sales' },
        { path: '/admin/sliders', icon: 'solar:slider-horizontal-bold-duotone', label: 'Sliders' },
        { label: 'Operations', group: true },
        { path: '/admin/users', icon: 'solar:users-group-rounded-bold-duotone', label: 'Users' },
        { path: '/admin/finance', icon: 'solar:wallet-money-bold-duotone', label: 'Finance' },
        { label: 'System', group: true },
        { path: '/admin/cms', icon: 'solar:document-text-bold-duotone', label: 'CMS' },
        { path: '/admin/settings', icon: 'solar:settings-bold-duotone', label: 'Settings' },
        { path: '/admin/languages', icon: 'solar:global-bold-duotone', label: 'Languages' },
        { path: '/admin/audit-logs', icon: 'solar:shield-check-bold-duotone', label: 'Audit Logs' },
    ];

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white flex overflow-hidden selection:bg-[var(--color-brand)] selection:text-white">
            {/* Ambient Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[var(--color-brand)]/5 blur-[120px] rounded-full mix-blend-screen -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[100px] rounded-full mix-blend-screen translate-y-1/2 -translate-x-1/2" />
                <div className="absolute inset-0 bg-[url('/architectural-grid.png')] opacity-[0.02] mix-blend-overlay" />
            </div>

            {/* Sidebar */}
            <aside className={`relative z-20 flex flex-col h-screen bg-[#0F0F0F] border-r border-white/5 transition-all duration-500 ${sidebarOpen ? 'w-72' : 'w-24'}`}>
                {/* Logo Area */}
                <div className="h-24 flex items-center px-8 border-b border-white/5">
                    <Link to="/admin" className="flex items-center gap-4 group">
                        <div className="w-10 h-10 rounded-2xl bg-[var(--color-brand)]/10 text-[var(--color-brand)] flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-[var(--color-brand)] group-hover:text-white transition-all duration-500">
                            <Icon icon="solar:shield-keyhole-bold-duotone" className="w-6 h-6" />
                        </div>
                        {sidebarOpen && (
                            <div className="flex flex-col flex-shrink-0 overflow-hidden">
                                <span className="font-black text-lg tracking-tighter leading-none whitespace-nowrap">NEX<span className="text-white/40">MART</span></span>
                                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-[var(--color-brand)] mt-1 whitespace-nowrap">Central Command</span>
                            </div>
                        )}
                    </Link>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-none py-8 px-4 space-y-2">
                    {navItems.map((item, idx) => {
                        if (item.group) {
                            return sidebarOpen && (
                                <div key={`group-${idx}`} className="px-4 pt-6 pb-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">
                                    {item.label}
                                </div>
                            );
                        }
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/admin'}
                                className={({ isActive }) => `
                                    flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-500 group relative
                                    ${isActive ? 'bg-white/10 text-white shadow-[0_0_30px_rgba(255,255,255,0.05)] border border-white/5' : 'text-white/40 hover:bg-white/5 hover:text-white'}
                                `}
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" />}
                                        <Icon icon={item.icon} className={`w-6 h-6 flex-shrink-0 transition-transform duration-500 ${isActive ? 'scale-110 !text-white' : 'group-hover:scale-110'}`} />
                                        {sidebarOpen && (
                                            <span className="text-xs font-black uppercase tracking-widest whitespace-nowrap">{item.label}</span>
                                        )}
                                    </>
                                )}
                            </NavLink>
                        );
                    })}
                </div>

                {/* User Area */}
                <div className="p-4 border-t border-white/5">
                    <div className={`flex items-center gap-4 px-4 py-4 rounded-3xl bg-white/5 border border-white/10 transition-all duration-500 ${!sidebarOpen && 'justify-center px-0'}`}>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--color-brand)] to-violet-500 p-[2px] flex-shrink-0">
                            <div className="w-full h-full bg-[#0F0F0F] rounded-full flex items-center justify-center font-black text-white text-xs">
                                {admin?.name?.charAt(0) || 'A'}
                            </div>
                        </div>
                        {sidebarOpen && (
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-black text-white truncate">{admin?.name}</p>
                                <p className="text-[9px] font-bold uppercase tracking-widest text-[#FBBF24] truncate">Super Admin</p>
                            </div>
                        )}
                        {sidebarOpen && (
                            <button onClick={logout} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-red-500/20 text-white/40 hover:text-red-400 flex items-center justify-center transition-all flex-shrink-0">
                                <Icon icon="solar:logout-3-bold-duotone" className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col relative z-10 min-w-0">
                {/* Topbar */}
                <header className="h-24 px-8 border-b border-white/5 bg-[#0A0A0A]/80 backdrop-blur-xl flex items-center justify-between sticky top-0 z-30">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all active:scale-95"
                    >
                        <Icon icon="solar:hamburger-menu-linear" className="w-6 h-6" />
                    </button>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center px-6 py-3 bg-white/5 border border-white/10 rounded-full gap-3 text-white/40 focus-within:text-white focus-within:border-white/30 transition-all w-80">
                            <Icon icon="solar:magnifer-linear" className="w-5 h-5 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder="Search Command Center..."
                                className="bg-transparent border-none outline-none text-xs font-bold w-full placeholder-white/20"
                            />
                        </div>

                        <button className="relative w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all active:scale-95">
                            <Icon icon="solar:bell-bing-bold-duotone" className="w-6 h-6" />
                            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-[var(--color-brand)] rounded-full border-2 border-[#0A0A0A]"></span>
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent relative">
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
                        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
                    </div>
                    {/* Render Page Content */}
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
