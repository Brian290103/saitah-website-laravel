<?php

use App\Http\Controllers\MediaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UsersController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\CoachController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\SeoController;
use App\Http\Controllers\PageSettingsController;
use App\Http\Controllers\MailController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\TestimonyController;
use App\Http\Controllers\CommentsController;
use App\Http\Controllers\TestimonyVideosController;

// Route::controller(ClientController::class)->group(function () {
//     Route::get("/", "index")->name("welcome");

// });

Route::controller(MailController::class)->group(function () {
    Route::get("/contact", "contact")->name("contact");
    Route::post("/send-mail", "maildata")->name("sendmail");
});





Route::get('/dashboard', function () {
    return Inertia::render('Admin/Dashboard');
})->middleware(['auth', 'verified', 'role:admin'])->name('dashboard');

Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {

    Route::controller(MediaController::class)->group(function () {
        Route::get('/media', 'index')->name('media.index');
        Route::get('/media/get', 'get')->name('media.get');
        Route::post('/media/store', 'store')->name('media.store');
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
