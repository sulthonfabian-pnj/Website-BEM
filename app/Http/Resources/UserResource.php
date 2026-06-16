<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'username' => $this->username,
            'email' => $this->email,
            'departemen' => $this->departemen,
            'jabatan' => $this->jabatan,
            'role' => $this->role,
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
