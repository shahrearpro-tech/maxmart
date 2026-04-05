import './bootstrap';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Context Providers
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { VendorAuthProvider } from './context/VendorAuthContext';
import { AdminAuthProvider } from './context/AdminAuthContext';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import VendorStore from './pages/VendorStore';
import Vendors from './pages/Vendors';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import Login from './pages/Login';
import Register from './pages/Register';
import UserAuthGuard from './components/auth/UserAuthGuard';
import VendorAuthGuard from './components/auth/VendorAuthGuard';
import NotFound from './pages/NotFound';


// User Dashboard System
import UserDashboardLayout from './components/dashboard/UserDashboardLayout';
import DashboardOverview from './pages/dashboard/Overview';
import DashboardOrders from './pages/dashboard/Orders';
import DashboardWishlist from './pages/dashboard/Wishlist';
import DashboardAddresses from './pages/dashboard/Addresses';
import DashboardWallet from './pages/dashboard/Wallet';
import DashboardLoyalty from './pages/dashboard/Loyalty';
import DashboardProfile from './pages/dashboard/Profile';
import DashboardNotifications from './pages/dashboard/Notifications';

// Vendor System
import VendorLayout from './components/vendor/layout/VendorLayout';
import VendorLogin from './pages/vendor/auth/VendorLogin';
import VendorRegister from './pages/vendor/auth/VendorRegister';
import VendorDashboard from './pages/vendor/Dashboard';
import VendorProductList from './pages/vendor/products/ProductList';
import VendorProductForm from './pages/vendor/products/ProductForm';
import VendorOrderList from './pages/vendor/orders/OrderList';
import VendorFinancials from './pages/vendor/Financials';
import VendorSettings from './pages/vendor/Settings';
import VendorReviews from './pages/vendor/Reviews';
import VendorAnalytics from './pages/vendor/Analytics';
import VendorCoupons from './pages/vendor/Coupons';

// Admin System
import AdminLogin from './pages/Admin/AdminLogin';
import AdminAuthGuard from './components/auth/AdminAuthGuard';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminVendors from './pages/Admin/AdminVendors';
import AdminProducts from './pages/Admin/AdminProducts';
import AdminUsers from './pages/Admin/AdminUsers';
import AdminOrders from './pages/Admin/AdminOrders';
import AdminFinance from './pages/Admin/AdminFinance';
import AdminCoupons from './pages/Admin/AdminCoupons';
import AdminCMS from './pages/Admin/AdminCMS';
import AdminSettings from './pages/Admin/AdminSettings';
import AdminCategories from './pages/Admin/AdminCategories';
import AdminBrands from './pages/Admin/AdminBrands';
import AdminAuditLogs from './pages/Admin/AdminAuditLogs';
import AdminFlashSales from './pages/Admin/AdminFlashSales';
import AdminLanguages from './pages/Admin/AdminLanguages';
import AdminSliders from './pages/Admin/AdminSliders';

const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <VendorAuthProvider>
                    <AdminAuthProvider>
                        <CartProvider>
                            <Routes>
                                {/* Public pages */}
                                <Route path="/" element={<Home />} />
                                <Route path="/shop" element={<Shop />} />
                                <Route path="/category/:slug" element={<Shop />} />
                                <Route path="/flash-sales" element={<Shop />} />
                                <Route path="/product/:slug" element={<ProductDetail />} />
                                <Route path="/vendors" element={<Vendors />} />
                                <Route path="/store/:slug" element={<VendorStore />} />

                                {/* Cart & Checkout */}
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/checkout" element={<Checkout />} />
                                <Route path="/order-confirmation" element={<OrderConfirmation />} />

                                {/* Auth */}
                                <Route path="/login" element={<Login />} />
                                <Route path="/register" element={<Register />} />

                                {/* Customer Dashboard */}
                                <Route element={<UserAuthGuard />}>
                                    <Route path="/dashboard" element={<UserDashboardLayout />}>
                                        <Route index element={<DashboardOverview />} />
                                        <Route path="orders" element={<DashboardOrders />} />
                                        <Route path="wishlist" element={<DashboardWishlist />} />
                                        <Route path="addresses" element={<DashboardAddresses />} />
                                        <Route path="wallet" element={<DashboardWallet />} />
                                        <Route path="loyalty" element={<DashboardLoyalty />} />
                                        <Route path="profile" element={<DashboardProfile />} />
                                        <Route path="notifications" element={<DashboardNotifications />} />
                                    </Route>
                                </Route>


                                {/* Vendor System */}
                                <Route path="/vendor/login" element={<VendorLogin />} />
                                <Route path="/vendor/register" element={<VendorRegister />} />
                                <Route element={<VendorAuthGuard />}>
                                    <Route path="/vendor" element={<VendorLayout />}>
                                        <Route index element={<VendorDashboard />} />
                                        <Route path="products" element={<VendorProductList />} />
                                        <Route path="products/create" element={<VendorProductForm />} />
                                        <Route path="products/:id/edit" element={<VendorProductForm />} />
                                        <Route path="orders" element={<VendorOrderList />} />
                                        <Route path="financials" element={<VendorFinancials />} />
                                        <Route path="settings" element={<VendorSettings />} />
                                        <Route path="reviews" element={<VendorReviews />} />
                                        <Route path="analytics" element={<VendorAnalytics />} />
                                        <Route path="coupons" element={<VendorCoupons />} />
                                    </Route>
                                </Route>


                                {/* Admin System */}
                                <Route path="/admin/login" element={<AdminLogin />} />
                                <Route element={<AdminAuthGuard />}>
                                    <Route path="/admin" element={<AdminLayout />}>
                                        <Route index element={<AdminDashboard />} />
                                        <Route path="vendors" element={<AdminVendors />} />
                                        <Route path="products" element={<AdminProducts />} />
                                        <Route path="users" element={<AdminUsers />} />
                                        <Route path="orders" element={<AdminOrders />} />
                                        <Route path="finance" element={<AdminFinance />} />
                                        <Route path="promotions" element={<AdminCoupons />} />
                                        <Route path="cms" element={<AdminCMS />} />
                                        <Route path="settings" element={<AdminSettings />} />
                                        <Route path="categories" element={<AdminCategories />} />
                                        <Route path="brands" element={<AdminBrands />} />
                                        <Route path="audit-logs" element={<AdminAuditLogs />} />
                                        <Route path="flash-sales" element={<AdminFlashSales />} />
                                        <Route path="languages" element={<AdminLanguages />} />
                                        <Route path="sliders" element={<AdminSliders />} />
                                    </Route>
                                </Route>

                                {/* 404 */}
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </CartProvider>
                    </AdminAuthProvider>
                </VendorAuthProvider>
            </AuthProvider>
        </BrowserRouter >
    );
};

const container = document.getElementById('app');
if (container) {
    createRoot(container).render(<App />);
}
