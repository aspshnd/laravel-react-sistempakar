<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EmosiController;


Route::get('/', function () {
    return view('welcome');
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/emosi', [EmosiController::class, 'index']);
});
// Halaman dashboard admin (akses via browser)
Route::middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/admin/dashboard', function () {
        return view('admin.dashboard');
    });
});

// Halaman dashboard user
Route::middleware(['auth', 'role:user'])->group(function () {
    Route::get('/user/dashboard', function () {
        return view('user.dashboard');
    });
});

