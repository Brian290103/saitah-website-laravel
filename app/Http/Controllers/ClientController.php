<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Controllers\ProfileController;
use App\Models\Blog;
use App\Models\Pages;
use App\Models\Project;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;



class ClientController extends Controller
{
    public function welcome()
    {
        $page = Pages::with(['media'])->where('name', 'Home')->first();

        $seo = [
            "title" => $page->title,
            "description" => $page->description,
            "keywords" => $page->keywords,
            "site_name" => "Saitah",
            "site_type" => "Portfolio",
            "created_on" => $page->created_at,
            "url" => "https://saitah.com",
            "image" => "https://saitah.com" . $page->media->url,
        ];

        // dd($seo);
        return Inertia::render('Welcome', ['seo' => $seo]);
    }
    public function about()
    {
        $page = Pages::with(['media'])->where('name', 'About')->first();

        $seo = [
            "title" => $page->title,
            "description" => $page->description,
            "keywords" => $page->keywords,
            "site_name" => "Saitah",
            "site_type" => "Portfolio",
            "created_on" => $page->created_at,
            "url" => "https://saitah.com/about",
            "image" => "https://saitah.com" . $page->media->url,
        ];

        // dd($seo);
        return Inertia::render('About', ['seo' => $seo]);
    }

    public function projects()
    {
        $page = Pages::with(['media'])->where('name', 'Projects')->first();

        $seo = [
            "title" => $page->title,
            "description" => $page->description,
            "keywords" => $page->keywords,
            "site_name" => "Saitah",
            "site_type" => "Portfolio",
            "created_on" => $page->created_at,
            "url" => "https://saitah.com/projects",
            "image" => "https://saitah.com" . $page->media->url,
        ];

        return Inertia::render('Projects', [
            'projects' => Project::with(['media', 'projectCategory'])->where('is_published', true)->inRandomOrder()->paginate(6),
            'seo' => $seo
        ]);
    }
    public function project($id)
    {

        $project = Project::with(['media', 'projectCategory'])->findOrFail($id);

        $page = Pages::with(['media'])->where('name', 'Projects')->first();

        $seo = [
            "title" => $page->title,
            "description" => $project->subtitle,
            "keywords" => $page->keyword,
            "site_name" => "Saitah",
            "site_type" => "Article",
            "created_on" => $project->created_at,
            "url" => "https://saitah.com/projects/" . $project->id,
            "image" => "https://saitah.com" . $project->media->url,
        ];

        return Inertia::render('Project', [
            'project' => $project,
            'seo' => $seo
        ]);
    }

    public function blog()
    {
        $page = Pages::with(['media'])->where('name', 'Blog')->first();

        $seo = [
            "title" => $page->title,
            "description" => $page->description,
            "keywords" => $page->keywords,
            "site_name" => "Saitah",
            "site_type" => "Portfolio",
            "created_on" => $page->created_at,
            "url" => "https://saitah.com/blog",
            "image" => "https://saitah.com" . $page->media->url,
        ];


        return Inertia::render('Blog', [
            'blogs' => Blog::with(['media', 'blogCategory'])->where('is_published', true)->inRandomOrder()->paginate(6),
            'otherPosts' => Blog::with(['media', 'blogCategory'])->where('is_published', true)->latest()->limit(5)->get(),
            'seo' => $seo,
        ]);
    }
    public function blogSearch(Request $request)
    {
        $page = Pages::with(['media'])->where('name', 'Blog')->first();

        $seo = [
            "title" => $page->title,
            "description" => $page->description,
            "keywords" => $page->keywords,
            "site_name" => "Saitah",
            "site_type" => "Portfolio",
            "created_on" => $page->created_at,
            "url" => "https://saitah.com/blog",
            "image" => "https://saitah.com" . $page->media->url,
        ];


        $queryText = $request->input('query');
        // dd($queryText);
        $blogs = Blog::where('type', '!=', 'flash')
            ->where(function ($query) use ($queryText) {
                $query->where('title', 'like', '%' . $queryText . '%')
                    ->orWhere('description', 'like', '%' . $queryText . '%')
                    ->orWhere('subtitle', 'like', '%' . $queryText . '%')
                    ->orWhere('tags', 'like', '%' . $queryText . '%');
            })
            ->with([
                'media',
                'blogCategory'
            ])
            ->latest()
            ->paginate(6);

        return Inertia::render('Blog', [
            'blogs' => $blogs,
            'query' => $queryText,
            'otherPosts' => Blog::with(['media', 'blogCategory'])->where('is_published', true)->latest()->limit(5)->get(),
            'seo' => $seo,
        ]);
    }

    public function article($id)
    {


        $blog = Blog::with(['media', 'blogCategory'])->findOrFail($id);

        $page = Pages::with(['media'])->where('name', 'Blog')->first();

        $seo = [
            "title" => $blog->title,
            "description" => $blog->subtitle,
            "keywords" => $page->keywords . ", " . $blog->tags,
            "site_name" => "Saitah",
            "site_type" => "Article",
            "created_on" => $blog->created_at,
            "url" => "https://saitah.com/blog/" . $blog->id,
            "image" => "https://saitah.com" . $blog->media->url,
        ];

        return Inertia::render('BlogArticle', [
            'project' => $blog,
            'seo' => $seo,
        ]);
    }

    public function contact()
    {
        $page = Pages::with(['media'])->where('name', 'Contact')->first();

        $seo = [
            "title" => $page->title,
            "description" => $page->description,
            "keywords" => $page->keywords,
            "site_name" => "Saitah",
            "site_type" => "Portfolio",
            "created_on" => $page->created_at,
            "url" => "https://saitah.com",
            "image" => "https://saitah.com" . $page->media->url,
        ];

        return Inertia::render('Contact', ['seo' => $seo]);
    }
}
