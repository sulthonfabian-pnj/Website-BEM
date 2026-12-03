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
        $perPage = (int) $request->query('per_page', 10);
        $search = $request->query('search');
        $category = $request->query('category');
        $status = $request->query('status');
        $sort = $request->query('sort', 'terbaru');

        $isAdminAuthenticated = $request->user('sanctum') !== null;
        $scope = $request->query('scope');
        // Public requests always see Published only; authenticated admins see all statuses unless ?scope=public is explicitly passed
        $onlyPublished = !$isAdminAuthenticated || $scope === 'public';

        $posts = $this->postService->getAll($search, $category, $perPage, $onlyPublished, $status, $sort);

        return PostListResource::collection($posts);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'               => 'required|string|max:255',
            'category'            => 'required|in:News,Orasi,Prestasi,Event',
            'status'              => 'required|in:Draft,Published,Archived',
            'type'                => 'nullable|string',
            'thumbnail'           => 'nullable|string|max:500', 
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

    public function show(Request $request, string $identifier)
    {
        $isAdminAuthenticated = $request->user('sanctum') !== null;
        $onlyPublished = !$isAdminAuthenticated || $request->query('scope') === 'public';

        return new PostResource($this->postService->getByIdOrSlug($identifier, $onlyPublished));
    }

    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'title'               => 'sometimes|required|string|max:255',
            'category'            => 'sometimes|required|in:News,Orasi,Prestasi,Event',
            'status'              => 'sometimes|required|in:Draft,Published,Archived',
            'type'                => 'nullable|string',
            'thumbnail'           => 'nullable|string|max:500',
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
