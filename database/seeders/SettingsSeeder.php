<?php

namespace Database\Seeders;

use App\Models\Media;
use App\Models\Settings;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SettingsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */

    public function run(): void
    {

        Settings::factory()->create([
            'logo_name' => 'Saitah',
            'media_id' => Media::first(),
            'username' => 'Brian Saitabau',
            'skills' => 'Software Developer',
            'about_short' => 'Iam versatile software developer specializing in website development, software solutions, and mobile applications.',
            'about_long' => "<p>I've always been fascinated by technology, and my curiosity led me to pursue a career in software development. With a strong foundation in web and mobile technologies, I've honed my skills in crafting innovative solutions. My proficiency in React, Laravel, and Next.js, combined with expertise in database management and design, empowers me to deliver full-stack applications that exceed expectations.</p><p><strong>Experience Summary:</strong></p><p>With 3 years of hands-on experience in the software development industry, I have honed my skills in crafting innovative and effective solutions. My passion for technology drives me to stay updated with the latest industry trends, ensuring I deliver cutting-edge products.</p><p><strong>Technical Skills:</strong></p><p><strong>Proficient in:</strong> React, Laravel, Next.js, JavaScript, HTML, CSS, Python, SQL, Git </p><p><strong>Experienced in:</strong> Database design and management, API integration, UI/UX design, responsive web development</p>",
            'cv' => "/cv.pdf",
            'experience' => 3,
            'completed_projects' => 20,
            'happy_clients' => 30,
            'location' => 'P.O. Box 11 - 20500, Narok',
            'phone' => '254797147842',
            'email' => 'briansaitabau29@gmail.com',
        ]);
    }
}
