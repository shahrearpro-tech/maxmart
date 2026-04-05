<?php

namespace App\Http\Controllers\Api\User;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderReturn;
use Illuminate\Http\Request;

class UserOrderController extends Controller
{
    /** POST /api/v1/user/orders */
    public function store(Request $request)
    {
        $data = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|numeric|min:0',
            'shipping_address' => 'required|string',
            'payment_method' => 'required|string',
            'total_amount' => 'required|numeric|min:0',
        ]);

        $order = Order::create([
            'user_id' => $request->user()->id,
            'total_amount' => $data['total_amount'],
            'shipping_address' => $data['shipping_address'],
            'payment_method' => $data['payment_method'],
            'status' => 'pending',
            'payment_status' => 'pending',
        ]);

        foreach ($data['items'] as $item) {
            $product = \App\Models\Product::find($item['product_id']);
            \App\Models\OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['product_id'],
                'vendor_id' => $product->vendor_id,
                'quantity' => $item['quantity'],
                'price' => $item['price'],
                'vendor_earning' => $item['price'] * $item['quantity'] * 0.9, // Mock 10% commission
            ]);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Order created successfully',
            'order' => $order->load('items')
        ], 201);
    }

    /** GET /api/v1/user/orders */
    public function index(Request $request)
    {
        $orders = $request->user()
            ->orders()
            ->with(['items.product'])
            ->paginate(10);

        // Append computed flags
        $orders->getCollection()->transform(function ($order) {
            $order->append(['is_cancellable', 'is_returnable']);
            return $order;
        });

        return response()->json($orders);
    }

    /** GET /api/v1/user/orders/{id} */
    public function show(Request $request, string $id)
    {
        $order = Order::where('user_id', $request->user()->id)
            ->with(['items.product.vendor', 'returns'])
            ->findOrFail($id);

        $order->append(['is_cancellable', 'is_returnable']);

        return response()->json($order);
    }

    /** POST /api/v1/user/orders/{id}/cancel */
    public function cancel(Request $request, string $id)
    {
        $order = Order::where('user_id', $request->user()->id)->findOrFail($id);

        if (!$order->is_cancellable) {
            return response()->json(['message' => 'This order cannot be cancelled.'], 422);
        }

        $order->update(['status' => 'cancelled']);

        return response()->json(['message' => 'Order cancelled successfully.', 'order' => $order->fresh()]);
    }

    /** POST /api/v1/user/orders/{id}/return */
    public function requestReturn(Request $request, string $id)
    {
        $order = Order::where('user_id', $request->user()->id)->findOrFail($id);

        if (!$order->is_returnable) {
            return response()->json(['message' => 'This order is not eligible for a return.'], 422);
        }

        $data = $request->validate(['reason' => 'required|string|max:1000']);

        $return = OrderReturn::create([
            'order_id' => $order->id,
            'user_id'  => $request->user()->id,
            'reason'   => $data['reason'],
        ]);

        return response()->json($return, 201);
    }
}
