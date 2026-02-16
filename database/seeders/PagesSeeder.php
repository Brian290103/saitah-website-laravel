<?php

namespace Database\Seeders;

use App\Models\Media;
use App\Models\Pages;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PagesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Pages::factory()->create([
            "name" => "Home",
            "title" => "Brian Saitabau | Software & Web Developer Kenya | Custom Solutions",
            "description" => "Expert software and web developer based in Kenya, crafting innovative solutions. From startups to enterprises, I deliver top-notch projects. Let's build your digital future together.",
            "media_id" => Media::first(),
            "keywords" => "software development Kenya, web development Kenya, custom software, web applications, mobile app development, IT solutions, Kenya, Brian Saitabau",
        ]);
        Pages::factory()->create([
            "name" => "About",
            "title" => "Brian Saitabau | Expert Software Developer Kenya | About Me",
            "description" => "Discover the passion and expertise behind Brian Saitabau, a skilled software developer based in Kenya. Learn about my experience, skills, and commitment to delivering exceptional IT solutions.",
            "media_id" => Media::first(),
            "keywords" => "Brian Saitabau, software developer, Kenya, web development, mobile app development, full-stack developer, IT expert, about me",
        ]);
        Pages::factory()->create([
            "name" => "Projects",
            "title" => "Brian Saitabau | Software Development Portfolio | Kenya",
            "description" => "Discover innovative software and web development projects. Explore my portfolio showcasing expertise in React, Laravel, and more. Hire a skilled developer in Kenya.",
            "media_id" => Media::first(),
            "keywords" => "Software development portfolio, web development projects,Kenya,React,Laravel, NextJs,Tailwind CSS,Figma, Adobe",
        ]);
        Pages::factory()->create([
            "name" => "Blog",
            "title" => "Brian Saitabau's Blog | Software Development Insights | Kenya",
            "description" => "Dive into the world of software development with Brian Saitabau. Get expert insights, tips, and tutorials on web development, mobile apps, and technology trends.",
            "media_id" => Media::first(),
            "keywords" => "software development blog, Kenya, web development, mobile app development, technology trends, programming tutorials",
        ]);
        Pages::factory()->create([
            "name" => "Contact",
            "title" => "Contact Brian Saitabau | Software Developer Kenya",
            "description" => "Get in touch with Brian Saitabau, a software developer based in Kenya. Find contact information, email, phone number, and social media links here.",
            "media_id" => Media::first(),
            "keywords" => "Contact Me, LinkedIn,Facebook, Twitter, Instagram, Whatsapp, Email, IT Specialist, Software Developer, Web Developer",
        ]);
    }
}
