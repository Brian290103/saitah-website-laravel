<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\KanbanController;
use App\Http\Controllers\KnowledgeController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\TickerStatusController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\UsersController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

// Welcome
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Auth Middleware
Route::middleware(['auth', 'verified'])->group(function () {
    Route::controller(DashboardController::class)->group(function () {
        Route::get('/dashboard', 'index')->name('dashboard');
    });
    Route::controller(MediaController::class)->group(function () {
        Route::post('/upload', 'upload')->name('upload');
    });
    Route::controller(KanbanController::class)->group(function () {
        Route::get('/kanban', 'index')->name('kanban');
    });
    Route::controller(TicketController::class)->group(function () {
        Route::get('/user/ticket', 'index')->name('user.ticket');
        Route::get('/user/ticket/create', 'create')->name('user.ticket.create');
        Route::post('/user/ticket/store', 'store')->name('user.ticket.store');

        Route::get('/user/ticket/{id}/edit', 'edit')->name('user.ticket.edit');
        Route::post('/user/ticket/{id}/update', 'update')->name('user.ticket.update');
        Route::delete('/user/ticket/delete/{id}', 'delete')->name('user.ticket.delete');

        Route::get('/user/ticket/{id}/view', 'view')->name('user.ticket.view');

        // ASSIGN
        Route::post('/user/ticket/assign/{ticketId}', 'assign')->name('user.ticket.assign');
        Route::post('/user/ticket/assign/{id}/update/{ticketId}', 'reassign')->name('user.ticket.reassign');

        // COMPLETE
        Route::post('/user/ticket/complete/{ticketId}', 'complete')->name('user.ticket.complete');

        // REPLY
        Route::post('/user/ticket/reply/{ticketId}', 'reply')->name('user.ticket.reply');
        Route::delete('/user/ticket/reply/delete/{id}', 'deleteReply')->name('user.ticket.reply.delete');
        Route::post('/user/ticket/reply/{id}/update', 'updateReply')->name('user.ticket.reply.update');

        // My Notes
        Route::post('/user/ticket/note/{ticketId}', 'storeNote')->name('user.ticket.note');
        Route::delete('/user/ticket/note/delete/{id}', 'deleteNote')->name('user.ticket.note.delete');
        Route::post('/user/ticket/note/{id}/update', 'updateNote')->name('user.ticket.note.update');

    });
    Route::controller(ReportController::class)->group(function () {
        Route::get('/user/report', 'index')->name('user.report');
        Route::get('/user/report/create', 'create')->name('user.report.create');
        Route::get('/user/report/print/{id}', 'print')->name('user.report.print');
        Route::post('/user/report/{type}/store', 'store')->name('user.report.store');
        Route::get('/user/report/{id}/edit', 'edit')->name('user.report.edit');
        Route::post('/user/report/{id}/update', 'update')->name('user.report.update');
        Route::delete('/user/report/delete/{id}', 'delete')->name('user.report.delete');
    });
    Route::controller(KnowledgeController::class)->group(function () {
        Route::get('/user/knowledge', 'index')->name('user.knowledge');
        Route::get('/user/knowledge/create', 'create')->name('user.knowledge.create');
        Route::post('/user/knowledge/store', 'store')->name('user.knowledge.store');
        Route::get('/user/knowledge/{id}/edit', 'edit')->name('user.knowledge.edit');
        Route::post('/user/knowledge/{id}/update', 'update')->name('user.knowledge.update');
        Route::delete('/user/knowledge/delete/{id}', 'delete')->name('user.knowledge.delete');
    });
});

// Admin Middleware
Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::controller(UsersController::class)->group(function () {
        Route::get('/admin/admins', 'indexAdmin')->name('admin.admins');
        Route::get('/admin/admins/create', 'createAdmin')->name('admin.admins.create');
        Route::post('/admin/admins/store', 'storeAdmin')->name('admin.admins.store');
        Route::get('/admin/admins/{id}/edit', 'editAdmin')->name('admin.admins.edit');
        Route::post('/admin/admins/{id}/update', 'update')->name('admin.admins.update');
        Route::delete('/admin/admins/delete/{id}', 'delete')->name('admin.admins.delete');


        // HODS
        Route::get('/admin/hods', 'indexHod')->name('admin.hods');
        Route::get('/admin/hods/create', 'createHod')->name('admin.hods.create');
        Route::post('/admin/hods/store', 'storeHod')->name('admin.hods.store');
        Route::get('/admin/hods/{id}/edit', 'editHod')->name('admin.hods.edit');
        Route::post('/admin/hods/{id}/update', 'update')->name('admin.hods.update');
        Route::delete('/admin/hods/delete/{id}', 'delete')->name('admin.hods.delete');

        // TEAM MEMBERS
        Route::get('/admin/teams', 'indexTeam')->name('admin.teams');
        Route::get('/admin/teams/create', 'createTeam')->name('admin.teams.create');
        Route::post('/admin/teams/store', 'storeTeam')->name('admin.teams.store');
        Route::get('/admin/teams/{id}/edit', 'editTeam')->name('admin.teams.edit');
        Route::post('/admin/teams/{id}/update', 'update')->name('admin.teams.update');
        Route::delete('/admin/teams/delete/{id}', 'delete')->name('admin.teams.delete');

        // Users
        Route::get('/admin/users', 'indexUser')->name('admin.users');
        Route::get('/admin/users/create', 'createUser')->name('admin.users.create');
        Route::post('/admin/users/store', 'storeUser')->name('admin.users.store');
        Route::get('/admin/users/{id}/edit', 'editUser')->name('admin.users.edit');
        Route::post('/admin/users/{id}/update', 'update')->name('admin.users.update');
        Route::delete('/admin/users/delete/{id}', 'delete')->name('admin.users.delete');
    });

    Route::controller(DepartmentController::class)->group(function () {
        Route::get('/admin/departments', 'index')->name('admin.departments');
        Route::get('/admin/departments/create', 'create')->name('admin.departments.create');
        Route::post('/admin/departments/store', 'store')->name('admin.departments.store');
        Route::get('/admin/departments/{id}/edit', 'edit')->name('admin.departments.edit');
        Route::post('/admin/departments/{id}/update', 'update')->name('admin.departments.update');
        Route::delete('/admin/departments/delete/{id}', 'delete')->name('admin.departments.delete');
    });

    Route::controller(TickerStatusController::class)->group(function () {
        Route::get('/admin/ticket-status', 'index')->name('admin.ticket.status');
    });

    Route::controller(TicketController::class)->group(function () {
        Route::get('/admin/ticket', 'index')->name('admin.ticket');
        Route::get('/admin/ticket/active', 'active')->name('admin.ticket.active');
        Route::get('/admin/ticket/closed', 'closed')->name('admin.ticket.closed');
        Route::get('/admin/ticket/pending', 'pending')->name('admin.ticket.pending');
        Route::get('/admin/ticket/paused', 'paused')->name('admin.ticket.paused');

        Route::get('/admin/ticket/{id}/view', 'view')->name('admin.ticket.view');

        // ASSIGN
        Route::post('/admin/ticket/assign/{ticketId}', 'assign')->name('admin.ticket.assign');
        Route::post('/admin/ticket/assign/{id}/update/{ticketId}', 'reassign')->name('admin.ticket.reassign');

        // REPLY
        Route::post('/admin/ticket/reply/{ticketId}', 'reply')->name('admin.ticket.reply');
        Route::delete('/admin/ticket/reply/delete/{id}', 'deleteReply')->name('admin.ticket.reply.delete');
        Route::post('/admin/ticket/reply/{id}/update', 'updateReply')->name('admin.ticket.reassign');

    });

});


// HOD Middleware
Route::middleware(['auth', 'verified', 'role:hod'])->group(function () {

    Route::controller(TicketController::class)->group(function () {
        Route::get('/hod/ticket', 'index')->name('hod.ticket');
        Route::get('/hod/ticket/active', 'active')->name('hod.ticket.active');
        Route::get('/hod/ticket/closed', 'closed')->name('hod.ticket.closed');
        Route::get('/hod/ticket/pending', 'pending')->name('hod.ticket.pending');
        Route::get('/hod/ticket/paused', 'paused')->name('hod.ticket.paused');

        Route::get('/hod/ticket/{id}/view', 'view')->name('hod.ticket.view');

        // ASSIGN
        Route::post('/hod/ticket/assign/{ticketId}', 'assign')->name('hod.ticket.assign');
        Route::post('/hod/ticket/assign/{id}/update/{ticketId}', 'reassign')->name('hod.ticket.reassign');

        // REPLY
        Route::post('/hod/ticket/reply/{ticketId}', 'reply')->name('hod.ticket.reply');
        Route::delete('/hod/ticket/reply/delete/{id}', 'deleteReply')->name('hod.ticket.reply.delete');
        Route::post('/hod/ticket/reply/{id}/update', 'updateReply')->name('hod.ticket.reassign');

    });
});

// Team Middleware
Route::middleware(['auth', 'verified', 'role:team'])->group(function () {

    Route::controller(TicketController::class)->group(function () {
        Route::get('/team/ticket', 'index')->name('team.ticket');
        Route::get('/team/ticket/active', 'active')->name('team.ticket.active');
        Route::get('/team/ticket/closed', 'closed')->name('team.ticket.closed');
        Route::get('/team/ticket/pending', 'pending')->name('team.ticket.pending');
        Route::get('/team/ticket/paused', 'paused')->name('team.ticket.paused');

        Route::get('/team/ticket/{id}/view', 'view')->name('team.ticket.view');

        // REPLY
        Route::post('/team/ticket/reply/{ticketId}', 'reply')->name('team.ticket.reply');
        Route::delete('/team/ticket/reply/delete/{id}', 'deleteReply')->name('team.ticket.reply.delete');
        Route::post('/team/ticket/reply/{id}/update', 'updateReply')->name('team.ticket.reassign');

    });
});

// Team Middleware
Route::middleware(['auth', 'verified', 'role:user'])->group(function () {

    Route::controller(TicketController::class)->group(function () {
        Route::get('/user/ticket', 'index')->name('user.ticket');
        Route::get('/user/ticket/active', 'active')->name('user.ticket.active');
        Route::get('/user/ticket/closed', 'closed')->name('user.ticket.closed');
        Route::get('/user/ticket/pending', 'pending')->name('user.ticket.pending');
        Route::get('/user/ticket/paused', 'paused')->name('user.ticket.paused');

        Route::get('/user/ticket/{id}/view', 'view')->name('user.ticket.view');

    });
});

// Profile Middleware
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
