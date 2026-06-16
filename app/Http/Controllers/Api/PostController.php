<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\PostListResource;
use App\Services\PostService;
use App\Http\Resources\PostResource;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function __construct(protected PostService $postService) {}

    public function index(Request $request)
    {
        $perPage = $request->query('per_page', 10);
        $search = $request->query('search');
        $category = $request->query('category');

        $posts = $this->postService->getAll($search, $category, $perPage);

        return PostListResource::collection($posts);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'               => 'required|string|max:255',
            'category'            => 'required|in:News,Orasi,Prestasi,Event',
            'status'              => 'required|in:Draft,Published,Archived',
            'type'                => 'nullable|string',
            'thumbnail'           => 'nullable|url', 
            'thumbnail_public_id' => 'nullable|string',
            'content'             => 'required_if:category,News,Orasi|nullable|string',
            'link'                => 'required_if:category,Prestasi|nullable|url',
            'event_date'          => 'required_if:category,Event|nullable|date',
        ]);

        $post = $this->postService->createPost($validated, $request->user()->id);

        return response()->json([
            'message' => 'Post berhasil dibuat.',
            'data'    => new PostResource($post)
        ], 201);
    }

    public function show(string $identifier)
    {
        return new PostResource($this->postService->getByIdOrSlug($identifier));
    }

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'title'               => 'sometimes|required|string|max:255',
            'category'            => 'sometimes|required|in:News,Orasi,Prestasi,Event',
            'status'              => 'sometimes|required|in:Draft,Published,Archived',
            'type'                => 'nullable|string',
            'thumbnail'           => 'nullable|url',
            'thumbnail_public_id' => 'nullable|string',
            'content'             => 'nullable|string',
            'link'                => 'nullable|url',
            'event_date'          => 'nullable|date',
        ]);

        $post = $this->postService->updatePost($id, $validated, $request->user()->id);

        return response()->json([
            'message' => 'Post berhasil diperbarui.',
            'data'    => new PostResource($post)
        ]);
    }

    public function destroy(string $id)
    {
        $this->postService->deletePost($id);

        return response()->json([
            'message' => 'Post beserta gambar berhasil dihapus.'
        ]);
    }
}
