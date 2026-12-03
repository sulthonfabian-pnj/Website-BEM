<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\AchievementResource;
use App\Models\Achievement;
use Illuminate\Http\Request;

class AchievementController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search');
        $jurusan = $request->query('jurusan');
        $teamCategory = $request->query('team_category');
        $achievementType = $request->query('achievement_type');
        $sort = $request->query('sort', 'terbaru');
        $perPage = min(max((int) $request->query('per_page', 12), 1), 100);

        $achievements = Achievement::query()
            ->with(['creator', 'updater'])
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('student_name', 'like', "%{$search}%")
                      ->orWhere('competition_name', 'like', "%{$search}%")
                      ->orWhere('award', 'like', "%{$search}%")
                      ->orWhere('jurusan', 'like', "%{$search}%")
                      ->orWhere('prodi', 'like', "%{$search}%")
                      ->orWhere('nim', 'like', "%{$search}%");
                });
            })
            ->when($jurusan && $jurusan !== 'Semua', function ($query) use ($jurusan) {
                $query->where('jurusan', $jurusan);
            })
            ->when($teamCategory && $teamCategory !== 'Semua', function ($query) use ($teamCategory) {
                $query->where('team_category', $teamCategory);
            })
            ->when($achievementType && $achievementType !== 'Semua', function ($query) use ($achievementType) {
                $query->where('achievement_type', $achievementType);
            })
            ->when($sort === 'terlama', function ($query) {
                $query->orderByRaw('CASE WHEN achieved_at IS NULL THEN 1 ELSE 0 END')
                      ->orderBy('achieved_at', 'asc')
                      ->oldest();
            }, function ($query) use ($sort) {
                if ($sort === 'nama_az') {
                    $query->orderBy('student_name', 'asc');
                } elseif ($sort === 'nama_za') {
                    $query->orderBy('student_name', 'desc');
                } else {
                    $query->orderByRaw('CASE WHEN achieved_at IS NULL THEN 1 ELSE 0 END')
                          ->orderBy('achieved_at', 'desc')
                          ->latest();
                }
            })
            ->paginate($perPage);

        return AchievementResource::collection($achievements);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_name'     => 'required|string|max:1000',
            'nim'              => 'nullable|string|max:255',
            'jurusan'          => 'required|string|max:255',
            'prodi'            => 'nullable|string|max:255',
            'team_category'    => 'required|in:Individu,Kelompok',
            'achievement_type' => 'required|in:Akademik,Non-Akademik',
            'competition_name' => 'required|string|max:500',
            'award'            => 'required|string|max:255',
            'achieved_at'      => 'nullable|date',
            'description'      => 'nullable|string',
            'photo_url'        => ['nullable', 'string', 'max:500', 'regex:/^(https?:\/\/|\/)/i'],
        ]);

        $validated['created_by'] = $request->user()->id;

        $achievement = Achievement::create($validated);

        return response()->json([
            'message' => 'Data prestasi mahasiswa berhasil ditambahkan.',
            'data'    => new AchievementResource($achievement),
        ], 201);
    }

    public function show(string $id)
    {
        $achievement = Achievement::with(['creator', 'updater'])->findOrFail($id);

        return new AchievementResource($achievement);
    }

    public function update(Request $request, string $id)
    {
        $achievement = Achievement::findOrFail($id);

        $validated = $request->validate([
            'student_name'     => 'sometimes|required|string|max:1000',
            'nim'              => 'nullable|string|max:255',
            'jurusan'          => 'sometimes|required|string|max:255',
            'prodi'            => 'nullable|string|max:255',
            'team_category'    => 'sometimes|required|in:Individu,Kelompok',
            'achievement_type' => 'sometimes|required|in:Akademik,Non-Akademik',
            'competition_name' => 'sometimes|required|string|max:500',
            'award'            => 'sometimes|required|string|max:255',
            'achieved_at'      => 'nullable|date',
            'description'      => 'nullable|string',
            'photo_url'        => ['nullable', 'string', 'max:500', 'regex:/^(https?:\/\/|\/)/i'],
        ]);

        $validated['updated_by'] = $request->user()->id;

        $achievement->update($validated);

        return response()->json([
            'message' => 'Data prestasi mahasiswa berhasil diperbarui.',
            'data'    => new AchievementResource($achievement),
        ]);
    }

    public function destroy(string $id)
    {
        $achievement = Achievement::findOrFail($id);
        $achievement->delete();

        return response()->json([
            'message' => 'Data prestasi mahasiswa berhasil dihapus.',
        ]);
    }
}
