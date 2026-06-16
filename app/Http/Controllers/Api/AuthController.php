<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\UserService;
use App\Http\Resources\UserResource;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function __construct(protected UserService $userService) {}

    public function signIn(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $result = $this->userService->signIn($request->only('email', 'password'));

        return response()->json([
            'message' => 'Login berhasil',
            'data' => new UserResource($result['user']),
            'token' => $result['token'],
        ]);
    }

    public function signOut(Request $request)
    {
        $this->userService->signOut($request->user());

        return response()->json([
            'message' => 'Berhasil logout. Token telah dicabut.'
        ]);
    }
}
