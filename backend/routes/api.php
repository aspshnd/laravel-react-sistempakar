<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Http\Controllers\API\DiagnosisController;
use App\Http\Controllers\API\GejalaController;
use App\Http\Controllers\API\SolusiController;
use App\Http\Controllers\API\GejalaSolusiController;
use App\Http\Controllers\API\DashboardAdminController;
use App\Http\Controllers\API\AdminController;
use App\Http\Controllers\API\AdminUserController;

// === REGISTER ===
Route::post('/register', function (Request $request) {
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|unique:users',
        'password' => 'required|string|min:6',
    ]);

    $user = User::create([
        'name' => $validated['name'],
        'email' => $validated['email'],
        'password' => Hash::make($validated['password']),
        'role' => 'user', // default role publik
    ]);

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'message' => 'Registrasi berhasil',
        'access_token' => $token,
        'token_type' => 'Bearer',
        'user' => $user,
    ]);
});

// === LOGIN ===
Route::post('/login', function (Request $request) {
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    $user = User::where('email', $credentials['email'])->first();

    if (!$user || !Hash::check($credentials['password'], $user->password)) {
        return response()->json(['message' => 'Login gagal, periksa kembali email dan password'], 401);
    }

    // Hapus token lama agar hanya 1 session aktif
    $user->tokens()->delete();

    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'access_token' => $token,
        'token_type' => 'Bearer',
        'user' => $user,
    ]);
});

// === LOGOUT ===
Route::middleware('auth:sanctum')->post('/logout', function (Request $request) {
    $request->user()->tokens()->delete();
    return response()->json(['message' => 'Logout berhasil']);
});

// === GET USER ===
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return response()->json([
        'user' => $request->user()
    ]);
});

// Dashboard Admin Statistik
Route::middleware('auth:sanctum')->get('dashboard/admin/statistik',[DashboardAdminController::class, 'statistik']
);

// Admin User Management
Route::middleware(['auth:sanctum'])->group(function () {

    Route::get('/dashboard/admin/users', [AdminController::class, 'users']);

});

// Admin User Management
Route::middleware(['auth:sanctum'])->group(function () {

    Route::get('/dashboard/admin/users', [AdminUserController::class, 'index']);
    Route::post('/dashboard/admin/users', [AdminUserController::class, 'store']);
    Route::put('/dashboard/admin/users/{id}', [AdminUserController::class, 'update']);
    Route::delete('/dashboard/admin/users/{id}', [AdminUserController::class, 'destroy']);

});




// Api Gejala & solusi
//Route::middleware('auth:sanctum')->group(function () {
    //Route::apiResource('gejala', GejalaController::class);
    //Route::apiResource('solusi', SolusiController::class);
//});

//Gejala
Route::get('gejalas', [GejalaController::class, 'index']);
Route::post('gejalas', [GejalaController::class, 'store']);
Route::get('gejalas/{id}', [GejalaController::class, 'show']);
Route::put('gejalas/{id}', [GejalaController::class, 'update']);
Route::delete('gejalas/{id}', [GejalaController::class, 'destroy']);

//Solusi
Route::get('solusis', [SolusiController::class, 'index']);
Route::post('solusis', [SolusiController::class, 'store']);
Route::get('solusis/{id}', [SolusiController::class, 'show']);
Route::put('solusis/{id}', [SolusiController::class, 'update']);
Route::delete('solusis/{id}', [SolusiController::class, 'destroy']);

//Gejala Solusi
Route::get('gejala-solusi', [GejalaSolusiController::class, 'index']);
Route::post('gejala-solusi', [GejalaSolusiController::class, 'store']);
Route::get('gejala-solusi/{id}', [GejalaSolusiController::class, 'show']);
Route::put('gejala-solusi/{id}', [GejalaSolusiController::class, 'update']);
Route::delete('gejala-solusi/{id}', [GejalaSolusiController::class, 'destroy']);

// Diagnosis
Route::middleware('auth:sanctum')->group(function () {
    Route::get('gejalas', [DiagnosisController::class, 'listGejala']);
    Route::post('diagnosis/store', [DiagnosisController::class, 'storeGejala']);
    Route::get('diagnosis/result', [DiagnosisController::class, 'getResult']);
    Route::get('diagnosis/user', [DiagnosisController::class, 'userDiagnosis']);
});

