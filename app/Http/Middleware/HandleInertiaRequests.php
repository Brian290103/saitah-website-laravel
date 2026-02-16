<?php

namespace App\Http\Middleware;

use App\Models\Blog;
use App\Models\Folder;
use App\Models\Milestone;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\Resume;
use App\Models\Service;
use App\Models\Settings;
use App\Models\Social;
use App\Models\User;
use App\Models\Wishlist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): string|null
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {

        if (Auth::user()) {
            if (Auth::user()->hasRole('admin')) {

                // dd(Settings::with(['media'])->first());
                return [
                    ...parent::share($request),
                    'auth' => [
                        'user' => $request->user(),
                    ],
                    'role' => "super",
                    'folders' => Folder::with(['media'])->get(),
                    'settings' => Settings::with(['media'])->first(),
                    'social' => Social::where('is_published', true)->get(),
                    'services' => Service::where('is_published', true)->get(),
                    'resume' => Resume::where('is_published', true)->get(),
                    'projects' => Project::with(['media', 'projectCategory'])->where('is_published', true)->inRandomOrder()->limit(6)->get(),
                    'projectCategories' => ProjectCategory::where('is_published', true)->get(),
                    'blogs' => Blog::with(['media', 'blogCategory'])->where('is_published', true)->inRandomOrder()->limit(3)->get(),


                ];


                // End of Admin Inertia Requests
            } else if (Auth::user()->hasRole('user')) {

                return [
                    ...parent::share($request),
                    'auth' => [
                        'user' => $request->user(),
                    ],
                    'role' => "unauthenticated",
                    'settings' => Settings::with(['media'])->first(),
                    'social' => Social::where('is_published', true)->get(),
                    'services' => Service::where('is_published', true)->get(),
                    'resume' => Resume::where('is_published', true)->get(),
                    'projects' => Project::with(['media', 'projectCategory'])->where('is_published', true)->inRandomOrder()->limit(6)->get(),
                    'projectCategories' => ProjectCategory::where('is_published', true)->get(),
                    'blogs' => Blog::with(['media', 'blogCategory'])->where('is_published', true)->inRandomOrder()->limit(3)->get(),


                ];

            }
        } else {
            return [
                ...parent::share($request),
                'auth' => [
                    'user' => $request->user(),
                ],
                'role' => "unauthenticated",
                'settings' => Settings::with(['media'])->first(),
                'social' => Social::where('is_published', true)->get(),
                'services' => Service::where('is_published', true)->get(),
                'resume' => Resume::where('is_published', true)->get(),
                'projects' => Project::with(['media', 'projectCategory'])->where('is_published', true)->inRandomOrder()->limit(6)->get(),
                'projectCategories' => ProjectCategory::where('is_published', true)->get(),
                'blogs' => Blog::with(['media', 'blogCategory'])->where('is_published', true)->inRandomOrder()->limit(3)->get(),

            ];
        }
    }
}