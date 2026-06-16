<?php

// app/Http/Controllers/Api/PortalLinkController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\PortalLinkService;
use App\Http\Resources\PortalLinkResource;
use Illuminate\Http\Request;

class PortalLinkController extends Controller
{
    public function __construct(protected PortalLinkService $portalLinkService) {}

    public function index(Request $request)
    {
        $links = $this->portalLinkService->getAll($request->query('search'));

        return PortalLinkResource::collection($links);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'url' => 'required|url|max:255',
            'description' => 'nullable|string',
        ]);

        $link = $this->portalLinkService->createLink($validated, $request->user()->id);

        return response()->json([
            'message' => 'Portal link berhasil dibuat.',
            'data' => new PortalLinkResource($link)
        ], 201);
    }

    public function show(string $id)
    {
        $link = $this->portalLinkService->getById($id);

        return new PortalLinkResource($link);
    }

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'url' => 'sometimes|required|url|max:255',
            'description' => 'nullable|string',
        ]);

        $link = $this->portalLinkService->updateLink($id, $validated, $request->user()->id);

        return response()->json([
            'message' => 'Portal link berhasil diperbarui.',
            'data' => new PortalLinkResource($link)
        ]);
    }

    public function destroy(string $id)
    {
        $this->portalLinkService->deleteLink($id);

        return response()->json([
            'message' => 'Portal link berhasil dihapus.'
        ]);
    }
}
