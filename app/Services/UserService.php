<?php

namespace App\Services;

use App\Models\User;
use App\Repositories\UserRepository;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class UserService
{
    public function __construct(protected UserRepository $userRepository) {}

    public function signIn(array $credentials)
    {
        $user = $this->userRepository->findByEmail($credentials['email']);

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Kredensial yang diberikan tidak cocok dengan data kami.'],
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return [
            'user' => $user,
            'token' => $token
        ];
    }

    public function createAccount(array $data, User $currentUser)
    {
        if ($currentUser->role !== 'SuperAdmin') {
            abort(403, 'Hanya SuperAdmin yang dapat membuat akun baru.');
        }

        return $this->userRepository->create($data);
    }

    public function changePassword(string $userId, string $oldPassword, string $newPassword)
    {
        $user = $this->userRepository->findById($userId);

        if (! Hash::check($oldPassword, $user->password)) {
            throw ValidationException::withMessages([
                'old_password' => ['Password lama tidak sesuai.'],
            ]);
        }

        return $this->userRepository->updatePassword($userId, $newPassword);
    }

    public function getUsers(?string $search)
    {
        return $this->userRepository->getPaginatedUsers($search, 15);
    }

    public function signOut($user)
    {
        $user->currentAccessToken()->delete();
    }

    public function updateUser(string $id, array $data, User $currentUser)
    {
        if ($currentUser->role !== 'SuperAdmin') {
            abort(403, 'Hanya SuperAdmin yang dapat memperbarui akun pengguna.');
        }

        $user = $this->userRepository->findById($id);

        if (empty($data['password'])) {
            unset($data['password']);
        }

        return $this->userRepository->update($user, $data);
    }

    public function deleteUser(string $id, User $currentUser)
    {
        if ($currentUser->role !== 'SuperAdmin') {
            abort(403, 'Hanya SuperAdmin yang dapat menghapus akun pengguna.');
        }

        $user = $this->userRepository->findById($id);

        if ($currentUser->id === $user->id) {
            abort(400, 'Anda tidak dapat menghapus akun Anda sendiri.');
        }

        return $this->userRepository->delete($user);
    }
}
