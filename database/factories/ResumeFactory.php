<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Resume>
 */
class ResumeFactory extends Factory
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
            'time' => $this->faker->randomElement(['2020 - 2023', '2021 - present', '2023', '2024', '2025', '375', '254', '1', '33']),
            'order' => $this->faker->numberBetween(1, 5),
            'icon' => $this->faker->randomElement(['Plane', '2023', '2024', '2025', '375', '254', '1', '33']),
            'is_published' => $this->faker->boolean(),
            'slug' => $this->faker->slug(),

        ];
    }
}
