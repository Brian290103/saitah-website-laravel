<?php

namespace Database\Factories;

use App\Models\Media;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Settings>
 */
class SettingsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'logo_name' => $this->faker->name(),
            'media_id' => Media::factory(),
            'username' => $this->faker->name(),
            'skills' => $this->faker->text(),
            'about_short' => $this->faker->sentence(),
            'about_long' => $this->faker->paragraph(),
            'cv' => $this->faker->url(),
            'experience' => $this->faker->numberBetween(0, 10),
            'completed_projects' => $this->faker->numberBetween(0, 200),
            'happy_clients' => $this->faker->numberBetween(0, 400),
            'location' => $this->faker->address(),
            'phone' => $this->faker->numberBetween(1, 10),
            'email' => $this->faker->email(),
        ];
    }
}
