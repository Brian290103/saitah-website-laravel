<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * The current password being used by the factory.
     */
    protected static ?string $password;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $profiles = [
            '/profiles/profile-1.jpg',
            '/profiles/profile-2.jpg',
            '/profiles/profile-3.jpg',
            '/profiles/profile-4.jpg',
            '/profiles/profile-5.jpg',
            '/profiles/profile-6.jpg',
            '/profiles/profile-7.jpg',
            '/profiles/profile-8.jpg',
            '/profiles/profile-9.jpg',
            '/profiles/profile-10.jpg',
            '/profiles/profile-11.jpg',
            '/profiles/profile-12.jpg',
            '/profiles/profile-13.jpg',
        ];

        return [
            'firstname' => $this->faker->firstName(),
            'lastname' => $this->faker->lastName(),
            'email' => $this->faker->unique()->safeEmail(),
            'gender' => $this->faker->randomElement(['male', 'female']),
            'image' => $this->faker->randomElement($profiles),
            'country' => $this->faker->randomElement(['93', '244', '44', '49', '91', '375', '254', '1', '33']),
            'phone' => $this->faker->unique()->randomNumber(9, true),
            'address' => $this->faker->address(),
            'email_verified_at' => now(),
            'password' => Hash::make('password'), // password
            'remember_token' => Str::random(10),
        ];
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn(array $attributes) => [
            'email_verified_at' => null,
        ]);
    }
}
