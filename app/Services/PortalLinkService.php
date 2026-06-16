<?php

// app/Services/PortalLinkService.php

namespace App\Services;

use App\Repositories\PortalLinkRepository;

class PortalLinkService
{
    public function __construct(protected PortalLinkRepository $portalLinkRepository) {}

    public function getAll(?string $search)
    {
        return $this->portalLinkRepository->getPaginated($search, 15);
    }

    public function getById(string $id)
    {
        return $this->portalLinkRepository->findById($id);
    }

    public function createLink(array $data, string $userId)
    {
        $data['created_by'] = $userId;

        return $this->portalLinkRepository->create($data);
    }

    public function updateLink(string $id, array $data, string $userId)
    {
        $portalLink = $this->portalLinkRepository->findById($id);

        $data['updated_by'] = $userId;

        return $this->portalLinkRepository->update($portalLink, $data);
    }

    public function deleteLink(string $id)
    {
        $portalLink = $this->portalLinkRepository->findById($id);
        return $this->portalLinkRepository->delete($portalLink);
    }
}
