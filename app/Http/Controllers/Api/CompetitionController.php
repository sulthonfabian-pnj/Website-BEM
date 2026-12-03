<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CompetitionResource;
use App\Models\Competition;
use Illuminate\Http\Request;

class CompetitionController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search');
        $status = $request->query('status');
        $category = $request->query('category');
        $scale = $request->query('scale');
        $perPage = min(max((int) $request->query('per_page', 15), 1), 100);

        $competitions = Competition::query()
            ->with(['creator', 'updater'])
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('provider', 'like', "%{$search}%")
                      ->orWhere('category', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($status, fn ($query) => $query->where('status', $status))
            ->when($category, fn ($query) => $query->where('category', $category))
            ->when($scale, fn ($query) => $query->where('scale', $scale))
            ->orderByRaw("CASE WHEN status = 'Buka' THEN 0 ELSE 1 END")
            ->orderByRaw('CASE WHEN deadline IS NULL THEN 1 ELSE 0 END')
            ->orderBy('deadline', 'asc')
            ->latest()
            ->paginate($perPage);

        return CompetitionResource::collection($competitions);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'            => 'required|string|max:255',
            'category'         => 'nullable|string|max:100',
            'scale'            => 'nullable|string|max:100',
            'participant_type' => 'nullable|string|max:100',
            'provider'         => 'required|string|max:255',
            'description'      => 'nullable|string',
            'apply_url'        => 'required|url|max:500',
            'status'           => 'nullable|in:Buka,Tutup',
            'deadline'         => 'nullable|date',
        ]);

        $validated['category'] = $validated['category'] ?? 'Umum';
        $validated['scale'] = $validated['scale'] ?? 'Nasional';
        $validated['participant_type'] = $validated['participant_type'] ?? 'Individu/Tim';
        $validated['status'] = $validated['status'] ?? 'Buka';
        $validated['created_by'] = $request->user()->id;

        $competition = Competition::create($validated);

        return response()->json([
            'message' => 'Info lomba berhasil ditambahkan.',
            'data'    => new CompetitionResource($competition),
        ], 201);
    }

    public function show(string $id)
    {
        $competition = Competition::with(['creator', 'updater'])->findOrFail($id);

        return new CompetitionResource($competition);
    }

    public function update(Request $request, string $id)
    {
        $competition = Competition::findOrFail($id);

        $validated = $request->validate([
            'title'            => 'sometimes|required|string|max:255',
            'category'         => 'nullable|string|max:100',
            'scale'            => 'nullable|string|max:100',
            'participant_type' => 'nullable|string|max:100',
            'provider'         => 'sometimes|required|string|max:255',
            'description'      => 'nullable|string',
            'apply_url'        => 'sometimes|required|url|max:500',
            'status'           => 'nullable|in:Buka,Tutup',
            'deadline'         => 'nullable|date',
        ]);

        $validated['updated_by'] = $request->user()->id;

        $competition->update($validated);

        return response()->json([
            'message' => 'Info lomba berhasil diperbarui.',
            'data'    => new CompetitionResource($competition),
        ]);
    }

    public function destroy(string $id)
    {
        $competition = Competition::findOrFail($id);
        $competition->delete();

        return response()->json([
            'message' => 'Info lomba berhasil dihapus.',
        ]);
    }
}
