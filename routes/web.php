<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\MetaController;
use App\Http\Controllers\PagesController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ResumeController;
use App\Http\Controllers\ServicesController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\SocialController;
use App\Http\Controllers\TestimonyController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;



Route::controller(ClientController::class)->group(function () {
    Route::get('/', 'welcome')->name('welcome');
    Route::get('/about', 'about')->name('about');
    Route::get('/projects', 'projects')->name('projects');
    Route::get('/projects/{slug}', 'project')->name('project');
    Route::get('/blog', 'blog')->name('blog');
    Route::get('/blog/{id}', 'article')->name('article');
    Route::get('/blog/search/article', 'blogSearch')->name('blog.search');
    Route::get('/contact', 'contact')->name('contact');
});

Route::controller(MetaController::class)->group(function () {
    Route::get('/meta', 'getMeta')->name('meta');
});

// ADMIN MIDDLEWARE
Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {

    // DASHBOARD CONTROLLER
    Route::controller(DashboardController::class)->group(function () {
        Route::get('/admin/dashboard', 'index')->name('admin.dashboard');
    });

    Route::controller(MediaController::class)->group(function () {
        Route::get('/admin/media', 'index')->name('admin.media');
        Route::get('/admin/media/folder/{id}', 'indexFolder')->name('admin.media.folder');
        Route::post('/admin/media/upload', 'upload')->name('admin.media.upload');
        Route::post('/admin/media/asset/{id}/update', 'updateAsset')->name('admin.media.asset.update');
        Route::post('/admin/media/folder/{id}/update', 'updateFolder')->name('admin.media.folder.update');
        Route::post('/admin/media/folder/store', 'storeFolder')->name('admin.media.folder.store');
        Route::post('/admin/media/asset/store', 'storeAsset')->name('admin.media.asset.store');
        Route::delete('/admin/media/asset/delete/{id}', 'deleteAsset')->name('admin.media.asset.delete');
        Route::delete('/admin/media/folder/delete/{id}', 'deleteFolder')->name('admin.media.folder.delete');

    });
    Route::controller(ResumeController::class)->group(function () {
        Route::get('/admin/resume', 'index')->name('admin.resume');
        Route::post('/admin/resume/store', 'store')->name('admin.resume.store');
        Route::post('/admin/resume/{id}/update', 'update')->name('admin.resume.update');
        Route::delete('/admin/resume/{id}/delete', 'delete')->name('admin.resume.delete');
    });
    Route::controller(ProjectController::class)->group(function () {
        Route::get('/admin/project', 'index')->name('admin.project');
        Route::post('/admin/project/store', 'store')->name('admin.project.store');
        Route::post('/admin/project/{id}/update', 'update')->name('admin.project.update');
        Route::delete('/admin/project/{id}/delete', 'delete')->name('admin.project.delete');

        Route::post('/admin/project/category/store', 'storeCategory')->name('admin.project.category.store');
        Route::post('/admin/project/category/{id}/update', 'updateCategory')->name('admin.project.category.update');
        Route::delete('/admin/project/category/{id}/delete', 'deleteCategory')->name('admin.project.category.delete');
    });

    Route::controller(ServicesController::class)->group(function () {
        Route::get('/admin/service', 'index')->name('admin.service');
        Route::post('/admin/service/store', 'store')->name('admin.service.store');
        Route::post('/admin/service/{id}/update', 'update')->name('admin.service.update');
        Route::delete('/admin/service/{id}/delete', 'delete')->name('admin.service.delete');
    });
    Route::controller(SocialController::class)->group(function () {
        Route::get('/admin/social', 'index')->name('admin.social');
        Route::post('/admin/social/store', 'store')->name('admin.social.store');
        Route::post('/admin/social/{id}/update', 'update')->name('admin.social.update');
        Route::delete('/admin/social/{id}/delete', 'delete')->name('admin.social.delete');
    });
    Route::controller(TestimonyController::class)->group(function () {
        Route::get('/admin/testimony', 'index')->name('admin.testimony');
        Route::post('/admin/testimony/store', 'store')->name('admin.testimony.store');
        Route::post('/admin/testimony/{id}/update', 'update')->name('admin.testimony.update');
        Route::delete('/admin/testimony/{id}/delete', 'delete')->name('admin.testimony.delete');
    });

    Route::controller(BlogController::class)->group(function () {
        Route::get('/admin/blog', 'index')->name('admin.blog');
        Route::post('/admin/blog/store', 'store')->name('admin.blog.store');
        Route::post('/admin/blog/{id}/update', 'update')->name('admin.blog.update');
        Route::delete('/admin/blog/{id}/delete', 'delete')->name('admin.blog.delete');

        Route::post('/admin/blog/category/store', 'storeCategory')->name('admin.blog.category.store');
        Route::post('/admin/blog/category/{id}/update', 'updateCategory')->name('admin.blog.category.update');
        Route::delete('/admin/blog/category/{id}/delete', 'deleteCategory')->name('admin.blog.category.delete');
    });

    Route::controller(SettingsController::class)->group(function () {
        Route::get('/admin/settings', 'index')->name('admin.settings');
        // Route::post('/admin/settings/store', 'store')->name('admin.settings.store');
        Route::post('/admin/settings/{id}/update', 'update')->name('admin.settings.update');
        // Route::delete('/admin/settings/{id}/delete', 'delete')->name('admin.settings.delete');
    });


    Route::controller(PagesController::class)->group(function () {
        Route::get('/admin/pages', 'index')->name('admin.pages');
        // Route::post('/admin/pages/store', 'store')->name('admin.pages.store');
        Route::post('/admin/pages/{id}/update', 'update')->name('admin.pages.update');
        // Route::delete('/admin/pages/{id}/delete', 'delete')->name('admin.pages.delete');
    });
});

// REDIRECT TO ADMIN DASHBOARD
Route::get('/dashboard', function () {
    // return Inertia::render('Dashboard');
    return redirect()->route('admin.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
