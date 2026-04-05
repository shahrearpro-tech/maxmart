<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Slider;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AdminSliderController extends Controller
{
    public function index()
    {
        $sliders = Slider::orderBy('order')->get();
        return response()->json(['data' => $sliders]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'image' => 'required|image|max:5120',
            'title' => 'required|string|max:255',
            'subtitle' => 'required|string',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|string|max:255',
            'order' => 'integer',
            'status' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('sliders', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $validated['order'] = $validated['order'] ?? (Slider::max('order') + 1);
        $validated['status'] = $validated['status'] ?? true;

        $slider = Slider::create($validated);
        return response()->json(['data' => $slider, 'message' => 'Slider created successfully'], 201);
    }

    public function show(Slider $slider)
    {
        return response()->json(['data' => $slider]);
    }

    public function update(Request $request, Slider $slider)
    {
        $validated = $request->validate([
            'image' => 'nullable|image|max:5120',
            'title' => 'sometimes|string|max:255',
            'subtitle' => 'sometimes|string',
            'button_text' => 'nullable|string|max:255',
            'button_link' => 'nullable|string|max:255',
            'order' => 'integer',
            'status' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            // Delete old image
            if ($slider->image) {
                $oldPath = str_replace('/storage/', '', $slider->image);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('image')->store('sliders', 'public');
            $validated['image'] = '/storage/' . $path;
        } else {
            unset($validated['image']);
        }

        $slider->update($validated);
        return response()->json(['data' => $slider, 'message' => 'Slider updated successfully']);
    }

    public function destroy(Slider $slider)
    {
        if ($slider->image) {
            $oldPath = str_replace('/storage/', '', $slider->image);
            Storage::disk('public')->delete($oldPath);
        }
        $slider->delete();
        return response()->json(['message' => 'Slider deleted successfully']);
    }

    public function reorder(Request $request)
    {
        $request->validate([
            'orders' => 'required|array',
            'orders.*.id' => 'required|exists:sliders,id',
            'orders.*.order' => 'required|integer',
        ]);

        foreach ($request->orders as $item) {
            Slider::where('id', $item['id'])->update(['order' => $item['order']]);
        }

        return response()->json(['message' => 'Slider order updated successfully']);
    }
}
