<?php

use App\Http\Controllers\Api\AchievementController;
use App\Http\Controllers\Api\AdminStatsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CompetitionController;
use App\Http\Controllers\Api\DocumentController;
use App\Http\Controllers\Api\ImageUploadController;
use App\Http\Controllers\Api\InternshipController;
use App\Http\Controllers\Api\PortalLinkController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\ScholarshipController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:login')->post('/sign-in', [AuthController::class, 'signIn']);

Route::middleware('throttle:api')->group(function () {
    Route::get('/search', [SearchController::class, 'index']);
    Route::apiResource('portal-links', PortalLinkController::class)->only(['index', 'show']);
    Route::apiResource('posts', PostController::class)->only(['index', 'show']);
    Route::apiResource('documents', DocumentController::class)->only(['index', 'show']);
    Route::apiResource('scholarships', ScholarshipController::class)->only(['index', 'show']);
    Route::apiResource('competitions', CompetitionController::class)->only(['index', 'show']);
    Route::apiResource('internships', InternshipController::class)->only(['index', 'show']);
    Route::apiResource('achievements', AchievementController::class)->only(['index', 'show']);
});

Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    Route::post('/sign-out', [AuthController::class, 'signOut']);
    Route::get('/admin/stats', [AdminStatsController::class, 'index']);

    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::put('/users/{id}', [UserController::class, 'update']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);
    Route::post('/users/change-password', [UserController::class, 'changePassword']);

    Route::apiResource('portal-links', PortalLinkController::class)->except(['index', 'show']);
    Route::apiResource('posts', PostController::class)->except(['index', 'show']);
    Route::apiResource('documents', DocumentController::class)->except(['index', 'show']);
    Route::apiResource('scholarships', ScholarshipController::class)->except(['index', 'show']);
    Route::apiResource('competitions', CompetitionController::class)->except(['index', 'show']);
    Route::apiResource('internships', InternshipController::class)->except(['index', 'show']);
    Route::apiResource('achievements', AchievementController::class)->except(['index', 'show']);

    Route::get('/generate-signature', [ImageUploadController::class, 'generateSignature']);
    Route::post('/delete-image', [ImageUploadController::class, 'deleteImage']);
});
