<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Api\V1\BookingController;
//use App\Http\Controllers\Api\V1\BookingAnalyticsController;
use Illuminate\Support\Facades\Route;


Route::get('tenants', [DashboardController::class, 'tenants']); // Login route
Route::post('login', [AuthController::class, 'login']); // Login route
Route::middleware('auth:sanctum')->get('user', [AuthController::class, 'user']); // Protected route to get the authenticated user
Route::middleware('auth:sanctum')->post('logout', [AuthController::class, 'logout']); // Logout route
Route::get('/login', function() {
    return 'login page';
})->name('login');

/*
|--------------------------------------------------------------------------
| Booking Module - API V1
|--------------------------------------------------------------------------
| Handles reservation lifecycles and administrative reporting.
| Scope: Multi-tenant authenticated users.
*/

Route::prefix('v1')
    ->middleware('auth:sanctum')
    ->group(function () {

        // Core Booking Management (CRUD)
        Route::apiResource('bookings', BookingController::class);

        // Aggregated reporting and data insights
        //Route::get('analytics/bookings', [BookingAnalyticsController::class, 'index']);
        

    });

    Route::get('overview', [DashboardController::class, 'overview'])->middleware('auth:sanctum');
    Route::get('recent', [DashboardController::class, 'recentBookings'])->middleware('auth:sanctum');
    Route::get('chart', [DashboardController::class, 'getMonthlyBooking'])->middleware('auth:sanctum');

