<?php

namespace Database\Factories;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Faker\Generator as Faker;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $sizes = ['sm', 'md', 'lg', 'xl'];
        $colors = ['#FFFFFF', '#000000', '#008000', '#FF0000']; // White, Black, Green, Red
        $images = [
            '/uploads/01.jpeg',
            '/uploads/02.jpeg',
            '/uploads/03.jpeg',
            '/uploads/04.jpeg',
            '/uploads/05.jpeg',
            '/uploads/06.jpeg',
            '/uploads/07.jpeg',
            '/uploads/08.jpeg',
            '/uploads/09.jpeg',
        ];
        $tshirtNames = [
            'Classic White Tee',
            'Vintage Black Tee',
            'Graphic Print Tee',
            'Sporty Blue Tee',
            'Casual Grey Tee',
            'Summer Yellow Tee',
            'Urban Green Tee',
            'Retro Red Tee',
            'Minimalist Tee',
            'Bold Striped Tee',
            'Comfy Cotton Tee',
            'Stylish Slim Fit Tee',
            'Eco-Friendly Tee',
            'Cool V-Neck Tee',
            'Trendy Pocket Tee',
            'Plain Navy Tee',
            'Relaxed Fit Tee',
            'Abstract Art Tee',
            'Pop Culture Tee',
            'Classic Fit Tee',
            'Modern Crew Neck Tee',
            'Chic Graphic Tee',
            'Hipster Black Tee',
            'Bright Orange Tee',
            'Monochrome Tee',
            'Edgy Skull Tee',
            'Floral Pattern Tee',
            'Camo Print Tee',
            'Dynamic Blue Tee',
            'Chill Grey Tee',
            'Artisan Print Tee',
            'Funky Tie-Dye Tee',
            'Sleek Black Tee',
            'Classic Polo Tee',
            'Elegant Tee',
            'Basic White Tee',
            'Cool Blue Tee',
            'Energetic Red Tee',
            'Stylish Green Tee',
            'Urban Chic Tee',
            'Comfort Fit Tee',
            'Graphic Statement Tee',
            'Retro Classic Tee',
            'Vintage Washed Tee',
            'Fresh Mint Tee',
            'Street Style Tee',
            'Casual Everyday Tee',
            'Sporty Fit Tee',
            'Minimal Design Tee'
        ];


        return [
            'user_id' => User::inRandomOrder()->first()->id, // Assuming you have a User model
            'name' => $this->faker->randomElement($tshirtNames),
            'price' => $this->faker->randomFloat(2, 10, 100),
            'initial' => $this->faker->randomFloat(2, 10, 100),
            'brand' => $this->faker->company,
            'material' => $this->faker->word,
            'sizes' => json_encode($this->faker->randomElements($sizes, rand(1, 4))),
            'images' => json_encode($this->faker->randomElements($images, 3)),
            'colors' => json_encode($this->faker->randomElements($colors, rand(1, 4))),
            'description' => $this->faker->paragraph(10),
            'type' => $this->faker->randomElement(['flash', 'normal', 'featured']),
            'slug' => $this->faker->slug(),
            'created_at' => now(),
            'updated_at' => now(),
        ];
    }
}
