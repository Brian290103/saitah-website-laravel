<?php

namespace Database\Factories;

use App\Models\Folder;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Media>
 */
class MediaFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */

    public function definition(): array
    {
        $images = [
            '/uploads/user/29c3cdea-f01e-471d-8f9a-680916b3fe31.jpg',
            '/uploads/user/8374b4cb-795c-4066-b555-9cf57d037783.png',
            '/uploads/user/a77bf0fe-12e7-461e-9df6-09e98d349381.jpg',
            '/uploads/user/e0daf34c-8c4c-4113-bf6f-29f694f152a3.jpg',
        ];
        return [
            'name' => $this->faker->name(),
            'alt' => $this->faker->sentence(),
            'folder_id' => Folder::factory(),
            'url' => $this->faker->randomElement($images),
            'slug' => $this->faker->slug(),
        ];
    }
}
