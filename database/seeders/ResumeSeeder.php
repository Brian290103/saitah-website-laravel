<?php

namespace Database\Seeders;

use App\Models\Resume;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ResumeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Resume::factory()->create([
            'title' => 'Bsc. Information Technology',
            'subtitle' => 'Kaimosi Friends University',
            'description' => 'Pursuing a degree in Information Technology with a focus on software development, networking, and database management.',
            'time' => '2021 - present',
            'order' => 1,
            'icon' => 'GraduationCap',
            'is_published' => true,
        ]);
        Resume::factory()->create([
            'title' => 'Industrial Attachment',
            'subtitle' => 'Kaimosi Friends University',
            'description' => 'Gained practical experience in IT operations and support during 3 months industrial attachment at Kaimosi Friends University.',
            'time' => '2023',
            'order' => 2,
            'icon' => 'Factory',
            'is_published' => true,
        ]);
        Resume::factory()->create([
            'title' => 'Networking Master Class',
            'subtitle' => 'Wentzo - Kenya',
            'description' => 'Completed an intensive master class on advanced networking techniques and practices.',
            'time' => '2024',
            'order' => 3,
            'icon' => 'Asterisk',
            'is_published' => true,
        ]);
        Resume::factory()->create([
            'title' => 'Internship',
            'subtitle' => 'Maasai Mara University',
            'description' => 'Gained practical experience in IT operations and support during an internship at Maasai Mara University.',
            'time' => '2024',
            'order' => 4,
            'icon' => 'WorkflowIcon',
            'is_published' => true,
        ]);
    }
}
