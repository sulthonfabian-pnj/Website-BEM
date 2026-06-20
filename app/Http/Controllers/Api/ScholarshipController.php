<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Scholarship;
use App\Http\Resources\ScholarshipResource;

class ScholarshipController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search');
        $status = $request->query('status');

        $scholarships = Scholarship::query()
            ->with(['creator', 'updater'])
            ->when($search, function ($query) use ($search) {
                $query->where(function($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('provider', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($status, function ($query) use ($status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(15);

        return ScholarshipResource::collection($scholarships);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'provider' => 'required|string|max:255',
            'description' => 'nullable|string',
            'apply_url' => 'required|url|max:255',
            'status' => 'nullable|in:Buka,Tutup',
            'deadline' => 'nullable|date',
        ]);

        $validated['created_by'] = $request->user()->id;

        $scholarship = Scholarship::create($validated);

        return response()->json([
            'message' => 'Info beasiswa berhasil ditambahkan.',
            'data' => new ScholarshipResource($scholarship)
        ], 201);
    }

    public function show(string $id)
    {
        $scholarship = Scholarship::with(['creator', 'updater'])->findOrFail($id);

        return new ScholarshipResource($scholarship);
    }

    public function update(Request $request, string $id)
    {
        $scholarship = Scholarship::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'provider' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'apply_url' => 'sometimes|required|url|max:255',
            'status' => 'nullable|in:Buka,Tutup',
            'deadline' => 'nullable|date',
        ]);

        $validated['updated_by'] = $request->user()->id;

        $scholarship->update($validated);

        return response()->json([
            'message' => 'Info beasiswa berhasil diperbarui.',
            'data' => new ScholarshipResource($scholarship)
        ]);
    }

    public function destroy(string $id)
    {
        $scholarship = Scholarship::findOrFail($id);
        $scholarship->delete();

        return response()->json([
            'message' => 'Info beasiswa berhasil dihapus.'
        ]);
    }
}
