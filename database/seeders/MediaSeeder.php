<?php

namespace Database\Seeders;

use App\Models\Folder;
use App\Models\Media;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MediaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Media::factory()->create([
            'name' => 'A profile image of Brian Saitabau',
            'alt' => 'A photo of Brian Saitabau, software and web developer from Kenya',
            'url' => '/uploads/user/e0daf34c-8c4c-4113-bf6f-29f694f152a3.jpg',
            'folder_id' => Folder::first(),

        ]);
        Media::factory()->create([
            'name' => 'Blog 1',
            'alt' => 'blog image',
            'url' => '/uploads/user/29c3cdea-f01e-471d-8f9a-680916b3fe31.jpg',
            'folder_id' => Folder::first(),
        ]);
        Media::factory()->create([
            'name' => 'Profile Holder',
            'alt' => 'profile holder image',
            'url' => '/uploads/user/8374b4cb-795c-4066-b555-9cf57d037783.png',
            'folder_id' => Folder::first(),

        ]);
        Media::factory()->create([
            'name' => 'Blog 2',
            'alt' => 'blog image',
            'url' => '/uploads/user/a77bf0fe-12e7-461e-9df6-09e98d349381.jpg',
            'folder_id' => Folder::first(),

        ]);


    }
}
