<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\UserService;
use App\Http\Resources\UserResource;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function __construct(protected UserService $userService) {}

    public function index(Request $request)
    {
        $users = $this->userService->getUsers($request->query('search'));

        return UserResource::collection($users);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'username' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
            'departemen' => 'required|string|max:255',
            'jabatan' => 'required|string|max:255',
            'role' => 'required|in:Admin,SuperAdmin',
        ]);

        $user = $this->userService->createAccount($validated, $request->user());

        return response()->json([
            'message' => 'Akun berhasil dibuat.',
            'data' => new UserResource($user)
        ], 201);
    }

    public function changePassword(Request $request)
    {
        $request->validate([
            'old_password' => 'required|string',
            'new_password' => 'required|string|min:6|confirmed',
        ]);

        $this->userService->changePassword(
            $request->user()->id,
            $request->old_password,
            $request->new_password
        );

        return response()->json([
            'message' => 'Password berhasil diubah.'
        ]);
    }

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'username' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|string|email|max:255|unique:users,email,' . $id,
            'password' => 'nullable|string|min:8',
            'departemen' => 'sometimes|required|string|max:255',
            'jabatan' => 'sometimes|required|string|max:255',
            'role' => 'sometimes|required|in:Admin,SuperAdmin',
        ]);

        $user = $this->userService->updateUser($id, $validated, $request->user());

        return response()->json([
            'message' => 'User berhasil diperbarui.',
            'data' => new UserResource($user)
        ]);
    }

    public function destroy(Request $request, string $id)
    {
        $this->userService->deleteUser($id, $request->user());

        return response()->json([
            'message' => 'User berhasil dihapus.'
        ]);
    }
}
