<?php

namespace App\Repositories;

use App\Models\User;

class UserRepository
{
    public function getPaginatedUsers(?string $search, int $perPage = 15)
    {
        return User::query()
            ->when($search, function ($query) use ($search) {
                $query->where('username', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('departemen', 'like', "%{$search}%")
                    ->orWhere('jabatan', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate($perPage);
    }

    public function findByEmail(string $email)
    {
        return User::where('email', $email)->first();
    }

    public function findById(string $id)
    {
        return User::findOrFail($id);
    }

    public function create(array $data)
    {
        return User::create($data);
    }

    public function updatePassword(string $id, string $newPassword)
    {
        $user = $this->findById($id);
        $user->update(['password' => $newPassword]);
        return $user;
    }

    public function update(User $user, array $data)
    {
        $user->update($data);
        return $user;
    }

    public function delete(User $user)
    {
        return $user->delete();
    }
}
