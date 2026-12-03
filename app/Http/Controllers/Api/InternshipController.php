<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\InternshipResource;
use App\Models\Internship;
use Illuminate\Http\Request;

class InternshipController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search');
        $status = $request->query('status');
        $workSystem = $request->query('work_system');
        $perPage = min(max((int) $request->query('per_page', 15), 1), 100);

        $internships = Internship::query()
            ->with(['creator', 'updater'])
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('company', 'like', "%{$search}%")
                      ->orWhere('location', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($status, fn ($query) => $query->where('status', $status))
            ->when($workSystem, fn ($query) => $query->where('work_system', $workSystem))
            ->orderByRaw("CASE WHEN status = 'Buka' THEN 0 ELSE 1 END")
            ->latest()
            ->paginate($perPage);

        return InternshipResource::collection($internships);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'company'     => 'required|string|max:255',
            'work_system' => 'nullable|in:Onsite,Remote,Hybrid',
            'location'    => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'apply_url'   => 'required|url|max:500',
            'status'      => 'nullable|in:Buka,Tutup',
            'deadline'    => 'nullable|date',
        ]);

        $validated['work_system'] = $validated['work_system'] ?? 'Onsite';
        $validated['status'] = $validated['status'] ?? 'Buka';
        $validated['created_by'] = $request->user()->id;

        $internship = Internship::create($validated);

        return response()->json([
            'message' => 'Info magang berhasil ditambahkan.',
            'data'    => new InternshipResource($internship),
        ], 201);
    }

    public function show(string $id)
    {
        $internship = Internship::with(['creator', 'updater'])->findOrFail($id);

        return new InternshipResource($internship);
    }

    public function update(Request $request, string $id)
    {
        $internship = Internship::findOrFail($id);

        $validated = $request->validate([
            'title'       => 'sometimes|required|string|max:255',
            'company'     => 'sometimes|required|string|max:255',
            'work_system' => 'nullable|in:Onsite,Remote,Hybrid',
            'location'    => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'apply_url'   => 'sometimes|required|url|max:500',
            'status'      => 'nullable|in:Buka,Tutup',
            'deadline'    => 'nullable|date',
        ]);

        $validated['updated_by'] = $request->user()->id;

        $internship->update($validated);

        return response()->json([
            'message' => 'Info magang berhasil diperbarui.',
            'data'    => new InternshipResource($internship),
        ]);
    }

    public function destroy(string $id)
    {
        $internship = Internship::findOrFail($id);
        $internship->delete();

        return response()->json([
            'message' => 'Info magang berhasil dihapus.',
        ]);
    }
}
