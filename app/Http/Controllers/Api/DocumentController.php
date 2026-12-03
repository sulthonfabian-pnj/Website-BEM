<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Document;
use App\Http\Resources\DocumentResource;

class DocumentController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search');
        $category = $request->query('category');

        $documents = Document::query()
            ->with(['creator', 'updater'])
            ->when($search, function ($query) use ($search) {
                $query->where(function($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($category, function ($query) use ($category) {
                $query->where('category', $category);
            })
            ->latest()
            ->paginate(15);

        return DocumentResource::collection($documents);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'file_url' => ['required', 'string', 'max:500', 'regex:/^(https?:\/\/|\/)/i'],
            'description' => 'nullable|string',
            'category' => 'nullable|string|max:100',
        ]);

        $validated['created_by'] = $request->user()->id;

        $document = Document::create($validated);

        return response()->json([
            'message' => 'Berkas berhasil ditambahkan.',
            'data' => new DocumentResource($document)
        ], 201);
    }

    public function show(string $id)
    {
        $document = Document::with(['creator', 'updater'])->findOrFail($id);

        return new DocumentResource($document);
    }

    public function update(Request $request, string $id)
    {
        $document = Document::findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'file_url' => ['sometimes', 'required', 'string', 'max:500', 'regex:/^(https?:\/\/|\/)/i'],
            'description' => 'nullable|string',
            'category' => 'nullable|string|max:100',
        ]);

        $validated['updated_by'] = $request->user()->id;

        $document->update($validated);

        return response()->json([
            'message' => 'Berkas berhasil diperbarui.',
            'data' => new DocumentResource($document)
        ]);
    }

    public function destroy(string $id)
    {
        $document = Document::findOrFail($id);
        $document->delete();

        return response()->json([
            'message' => 'Berkas berhasil dihapus.'
        ]);
    }
}
