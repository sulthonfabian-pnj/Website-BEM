<?php

namespace App\Repositories;

use App\Models\PortalLink;

class PortalLinkRepository
{
    public function getPaginated(?string $search, int $perPage = 15)
    {
        return PortalLink::query()
            ->with(['creator', 'updater']) 
            ->when($search, function ($query) use ($search) {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            })
            ->latest()
            ->paginate($perPage);
    }

    public function findById(string $id)
    {
        return PortalLink::findOrFail($id);
    }

    public function create(array $data)
    {
        return PortalLink::create($data);
    }

    public function update(PortalLink $portalLink, array $data)
    {
        $portalLink->update($data);
        return $portalLink;
    }

    public function delete(PortalLink $portalLink)
    {
        return $portalLink->delete();
    }
}
