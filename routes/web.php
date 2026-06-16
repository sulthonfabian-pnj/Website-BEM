<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// Fallback route to catch all web routes and pass them to the React SPA (React Router)
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '.*');
