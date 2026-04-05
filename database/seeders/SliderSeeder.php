<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Slider;

class SliderSeeder extends Seeder
{
    public function run(): void
    {
        Slider::truncate();

        Slider::create([
            'image' => '/storage/sliders/banner_fashion.png',
            'title' => 'Summer Collection 2026',
            'subtitle' => 'Discover the hottest trends of the season. Up to 50% off on selected fashion items, shoes & accessories.',
            'button_text' => 'Shop Now',
            'button_link' => '/shop',
            'order' => 1,
            'status' => true,
        ]);

        Slider::create([
            'image' => '/storage/sliders/banner_electronics.png',
            'title' => 'Tech Deals Week',
            'subtitle' => 'Latest smartphones, earbuds & smartwatches at unbeatable prices. Free shipping on orders over ৳2000.',
            'button_text' => 'Explore Deals',
            'button_link' => '/category/electronics',
            'order' => 2,
            'status' => true,
        ]);

        Slider::create([
            'image' => '/storage/sliders/banner_home.png',
            'title' => 'Transform Your Space',
            'subtitle' => 'Premium home decor & furniture collection. Create your dream living space with our curated selections.',
            'button_text' => 'View Collection',
            'button_link' => '/category/home-living',
            'order' => 3,
            'status' => true,
        ]);
    }
}
