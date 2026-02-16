<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Service>
 */
class ServiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $this->faker->name(),
            'subtitle' => $this->faker->sentence(),
            'description' => $this->faker->paragraph(),
            'order' => $this->faker->numberBetween(1, 5),
            'icon' => $this->faker->randomElement(['Plane', 'Tablet', 'PenTool', 'StickyNote', 'Presentation']),
            'is_published' => $this->faker->boolean(),
            'slug' => $this->faker->slug(),

        ];
    }
}
