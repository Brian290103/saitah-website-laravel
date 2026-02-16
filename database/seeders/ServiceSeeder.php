<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Service::factory()->create([
            'title' => 'Web Development',
            'subtitle' => 'Creating dynamic and responsive websites tailored to your needs using the latest technologies.',
            'description' => '<p>At the forefront of innovation, I offer comprehensive web development services that transform your ideas into fully functional, visually stunning websites.</p><p> Leveraging a robust technology stack including <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong>, <strong>PHP</strong>, and frameworks such as <strong>React</strong>, <strong>Next.js</strong>, and <strong>Tailwind</strong>, I build websites that are not only aesthetically pleasing but also highly responsive and user-friendly.</p>',
            'order' => 1,
            'icon' => 'Globe',
            'is_published' => true,
        ]);
        Service::factory()->create([
            'title' => 'UI/UX Design',
            'subtitle' => 'Designing intuitive and engaging user interfaces for a seamless user experience.',
            'description' => '<p>A great product is defined by its user experience, and I specialize in crafting UI/UX designs that are both visually appealing and intuitively functional. </p><p>By employing user-centered design principles and modern tools such as <strong>Figma</strong>, <strong>A. Illustrator</strong>, <strong>XD</strong>, I create interfaces that are easy to navigate, aesthetically pleasing, and aligned with your brand identity.</p>',
            'order' => 1,
            'icon' => 'Paintbrush',
            'is_published' => true,
        ]);
        Service::factory()->create([
            'title' => 'Application Development',
            'subtitle' => 'Developing robust and scalable applications for web, mobile, and desktop platforms.',
            'description' => '<p>My application development services are designed to meet the diverse needs of clients across various platforms, including web, mobile, and desktop. </p><p>With proficiency in languages like <strong>Java</strong>, <strong>C,</strong> <strong>C++</strong>, <strong>Python</strong>,and <strong>PHP</strong>, and using frameworks such as <strong>Laravel</strong> and <strong>Node</strong> for backend and <strong>React</strong> and <strong>Next.js</strong> for frontend, I build applications that are powerful, scalable, and tailored to your specific requirements. </p><p>From Android apps using <strong>SQLite</strong>, <strong>Firebase</strong> and <strong>MongoDB</strong> to cross-platform desktop applications, I ensure that each solution is crafted with precision, optimized for performance, and tested rigorously for reliability.</p>',
            'order' => 1,
            'icon' => 'Codesandbox',
            'is_published' => true,
        ]);
    }
}
