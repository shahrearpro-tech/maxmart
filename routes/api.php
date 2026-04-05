<?php

use App\Http\Controllers\SliderController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Support\Facades\Route;

Route::apiResource('sliders', SliderController::class);
Route::get('active-sliders', [SliderController::class, 'active']);

// Public Product Routes
Route::get('products', [ProductController::class, 'index']);
Route::get('products/featured', [ProductController::class, 'featured']);
Route::get('products/{slug}', [ProductController::class, 'show']);

// Public Vendor Routes
Route::get('vendors', [\App\Http\Controllers\Api\VendorController::class, 'index']);
Route::get('vendors/featured', [\App\Http\Controllers\Api\VendorController::class, 'featured']);
Route::get('vendors/{slug}', [\App\Http\Controllers\Api\VendorController::class, 'show']);

Route::prefix('v1/vendor')->as('vendor.')->group(function () {
    // Authentication
    Route::post('/register', [\App\Http\Controllers\Api\Vendor\VendorAuthController::class, 'register']);
    Route::post('/login', [\App\Http\Controllers\Api\Vendor\VendorAuthController::class, 'login']);

    // Protected Routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::get('/profile', [\App\Http\Controllers\Api\Vendor\VendorAuthController::class, 'profile']);
        Route::get('/dashboard', [\App\Http\Controllers\Api\Vendor\VendorDashboardController::class, 'overview']);
        
        // Product Management
        Route::apiResource('products', \App\Http\Controllers\Api\Vendor\VendorProductController::class);
        Route::post('products/{product}/images', [\App\Http\Controllers\Api\Vendor\VendorProductController::class, 'uploadImages']);

        // Variant Management
        Route::post('products/{product}/variants', [\App\Http\Controllers\Api\Vendor\VendorProductController::class, 'storeVariant']);
        Route::put('products/{product}/variants/{variant}', [\App\Http\Controllers\Api\Vendor\VendorProductController::class, 'updateVariant']);
        Route::delete('products/{product}/variants/{variant}', [\App\Http\Controllers\Api\Vendor\VendorProductController::class, 'destroyVariant']);
        Route::post('products/{product}/variants/bulk-update', [\App\Http\Controllers\Api\Vendor\VendorProductController::class, 'bulkUpdateVariants']);
        
        // Order Management
        Route::get('orders', [\App\Http\Controllers\Api\Vendor\VendorOrderController::class, 'index']);
        Route::get('orders/{order}', [\App\Http\Controllers\Api\Vendor\VendorOrderController::class, 'show']);
        Route::patch('orders/{order}/status', [\App\Http\Controllers\Api\Vendor\VendorOrderController::class, 'updateStatus']);
    });
});

// ─────────────────────────────────────────────────────────────────────────────
// User / Customer Panel API
// ─────────────────────────────────────────────────────────────────────────────
Route::prefix('v1/user')->as('user.')->group(function () {
    Route::post('/login', [\App\Http\Controllers\Api\User\UserAuthController::class, 'login']);
    Route::post('/register', [\App\Http\Controllers\Api\User\UserAuthController::class, 'register']);

    Route::middleware(['auth:sanctum'])->group(function () {


    // Profile
    Route::get('/profile', [\App\Http\Controllers\Api\User\UserAuthController::class, 'profile']);
    Route::put('/profile', [\App\Http\Controllers\Api\User\UserAuthController::class, 'updateProfile']);
    Route::post('/change-password', [\App\Http\Controllers\Api\User\UserAuthController::class, 'changePassword']);
    Route::post('/avatar', [\App\Http\Controllers\Api\User\UserAuthController::class, 'updateAvatar']);

    // Orders
    Route::get('/orders', [\App\Http\Controllers\Api\User\UserOrderController::class, 'index']);
    Route::post('/orders', [\App\Http\Controllers\Api\User\UserOrderController::class, 'store']);
    Route::get('/orders/{id}', [\App\Http\Controllers\Api\User\UserOrderController::class, 'show']);
    Route::post('/orders/{id}/cancel', [\App\Http\Controllers\Api\User\UserOrderController::class, 'cancel']);
    Route::post('/orders/{id}/return', [\App\Http\Controllers\Api\User\UserOrderController::class, 'requestReturn']);

    // Addresses
    Route::get('/addresses', [\App\Http\Controllers\Api\User\UserAddressController::class, 'index']);
    Route::post('/addresses', [\App\Http\Controllers\Api\User\UserAddressController::class, 'store']);
    Route::put('/addresses/{id}', [\App\Http\Controllers\Api\User\UserAddressController::class, 'update']);
    Route::delete('/addresses/{id}', [\App\Http\Controllers\Api\User\UserAddressController::class, 'destroy']);
    Route::patch('/addresses/{id}/set-default', [\App\Http\Controllers\Api\User\UserAddressController::class, 'setDefault']);

    // Wishlist
    Route::get('/wishlist', [\App\Http\Controllers\Api\User\UserWishlistController::class, 'index']);
    Route::post('/wishlist/toggle', [\App\Http\Controllers\Api\User\UserWishlistController::class, 'toggle']);
    Route::post('/wishlist/{id}/move-to-cart', [\App\Http\Controllers\Api\User\UserWishlistController::class, 'moveToCart']);

    // Wallet & Loyalty
    Route::get('/wallet', [\App\Http\Controllers\Api\User\UserWalletController::class, 'show']);
    Route::get('/wallet/transactions', [\App\Http\Controllers\Api\User\UserWalletController::class, 'transactions']);
    Route::get('/loyalty', [\App\Http\Controllers\Api\User\UserWalletController::class, 'loyalty']);
    });
});


// ─────────────────────────────────────────────────────────────────────────────
// Admin Panel API
// ─────────────────────────────────────────────────────────────────────────────
Route::prefix('v1/admin')->as('admin.')->group(function () {
    // Public/Auth
    Route::post('/login', [\App\Http\Controllers\Api\Admin\AdminAuthController::class, 'login']);

    // Protected Routes
    Route::middleware(['auth:sanctum', \App\Http\Middleware\AdminMiddleware::class])->group(function () {
        Route::get('/profile', [\App\Http\Controllers\Api\Admin\AdminAuthController::class, 'profile']);
        Route::post('/logout', [\App\Http\Controllers\Api\Admin\AdminAuthController::class, 'logout']);
        
        // Dashboard Overview
        Route::get('/dashboard', [\App\Http\Controllers\Api\Admin\AdminDashboardController::class, 'overview']);

        // Vendor Management
        Route::get('/vendors', [\App\Http\Controllers\Api\Admin\AdminVendorController::class, 'index']);
        Route::get('/vendors/{id}', [\App\Http\Controllers\Api\Admin\AdminVendorController::class, 'show']);
        Route::put('/vendors/{id}', [\App\Http\Controllers\Api\Admin\AdminVendorController::class, 'update']);
        Route::patch('/vendors/{id}/status', [\App\Http\Controllers\Api\Admin\AdminVendorController::class, 'updateStatus']);
        Route::post('/vendors/{id}/toggle-featured', [\App\Http\Controllers\Api\Admin\AdminVendorController::class, 'toggleFeatured']);
        Route::post('/vendors/{id}/impersonate', [\App\Http\Controllers\Api\Admin\AdminVendorController::class, 'impersonate']);

        // Product Management
        Route::get('/products', [\App\Http\Controllers\Api\Admin\AdminProductController::class, 'index']);
        Route::get('/products/{id}', [\App\Http\Controllers\Api\Admin\AdminProductController::class, 'show']);
        Route::patch('/products/{id}/status', [\App\Http\Controllers\Api\Admin\AdminProductController::class, 'updateStatus']);

        // User Management
        Route::get('/users', [\App\Http\Controllers\Api\Admin\AdminUserController::class, 'index']);
        Route::get('/users/{id}', [\App\Http\Controllers\Api\Admin\AdminUserController::class, 'show']);
        Route::patch('/users/{id}/status', [\App\Http\Controllers\Api\Admin\AdminUserController::class, 'updateStatus']);

        // Catalog Management
        Route::apiResource('categories', \App\Http\Controllers\Api\Admin\AdminCategoryController::class);
        Route::apiResource('brands', \App\Http\Controllers\Api\Admin\AdminBrandController::class);

        // Financial Management
        Route::get('/finance', [\App\Http\Controllers\Api\Admin\AdminFinanceController::class, 'index']);
        Route::patch('/finance/withdrawals/{id}', [\App\Http\Controllers\Api\Admin\AdminFinanceController::class, 'updateWithdrawalStatus']);

        // Promotions & Coupons
        Route::apiResource('coupons', \App\Http\Controllers\Api\Admin\AdminCouponController::class);
        Route::apiResource('flash-sales', \App\Http\Controllers\Api\Admin\AdminFlashSaleController::class);
        Route::post('/flash-sales/{id}/products', [\App\Http\Controllers\Api\Admin\AdminFlashSaleController::class, 'addProducts']);

        // CMS / Pages
        Route::apiResource('pages', \App\Http\Controllers\Api\Admin\AdminPageController::class);

        // System Settings
        Route::get('/settings', [\App\Http\Controllers\Api\Admin\AdminSettingsController::class, 'index']);
        Route::post('/settings', [\App\Http\Controllers\Api\Admin\AdminSettingsController::class, 'update']);
        Route::get('/activity-logs', [\App\Http\Controllers\Api\Admin\AdminActivityController::class, 'index']);
        
        // Slider Management
        Route::apiResource('sliders', \App\Http\Controllers\Api\Admin\AdminSliderController::class);
        Route::post('/sliders/reorder', [\App\Http\Controllers\Api\Admin\AdminSliderController::class, 'reorder']);

        // Advanced Operations
        Route::apiResource('languages', \App\Http\Controllers\Api\Admin\AdminLanguageController::class);
        Route::get('/notifications', [\App\Http\Controllers\Api\Admin\AdminNotificationController::class, 'index']);
        Route::patch('/notifications/{id}/read', [\App\Http\Controllers\Api\Admin\AdminNotificationController::class, 'markAsRead']);
        Route::post('/notifications/read-all', [\App\Http\Controllers\Api\Admin\AdminNotificationController::class, 'markAllAsRead']);
        Route::delete('/notifications/{id}', [\App\Http\Controllers\Api\Admin\AdminNotificationController::class, 'destroy']);
    });
});
