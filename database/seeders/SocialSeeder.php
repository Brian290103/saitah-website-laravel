<?php

namespace Database\Seeders;

use App\Models\Social;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SocialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Social::factory()->create([
            'title' => 'Facebook',
            'url' => 'https://facebook.com',
            'icon' => 'Facebook',
            'is_published' => true,
        ]);
        Social::factory()->create([
            'title' => 'Twitter',
            'url' => 'https://x.com',
            'icon' => 'Twitter',
            'is_published' => true,
        ]);
        Social::factory()->create([
            'title' => 'Instagram',
            'url' => 'https://instagram.com',
            'icon' => 'Instagram',
            'is_published' => true,
        ]);
        Social::factory()->create([
            'title' => 'LinkedIn',
            'url' => 'https://linkedIn.com/in/brian-saitabau',
            'icon' => 'LinkedIn',
            'is_published' => true,
        ]);
        Social::factory()->create([
            'title' => 'Github',
            'url' => 'https://github.com/Brian290103',
            'icon' => 'Github',
            'is_published' => true,
        ]);
    }
}
