<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Ticket;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard/Index');
    }

    public static function getUserId()
    {
        return Auth()->user()->id;
    }
    public static function getUploadPath()
    {
        return "uploads/user/";
    }

    public static function generateSlug($title)
    {
        // Convert the title to lowercase
        $slug = strtolower($title);

        // Replace special characters and spaces with hyphens
        $slug = preg_replace('/[^a-z0-9-]+/', '-', $slug);

        // Remove leading and trailing hyphens
        $slug = trim($slug, '-');

        return $slug;
    }
}
