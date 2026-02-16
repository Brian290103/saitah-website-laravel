<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Social>
 */
class SocialFactory extends Factory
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
            'url' => $this->faker->url(),
            'icon' => $this->faker->randomElement(['Facebook', 'Twitter', 'Youtube', 'Github', 'LinkedIn', 'Whatsapp', 'Instagram']),
            'is_published' => $this->faker->boolean(),
            'slug' => $this->faker->slug(),

        ];
    }
}
