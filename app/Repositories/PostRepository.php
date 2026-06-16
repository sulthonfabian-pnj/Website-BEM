<?php

namespace App\Repositories;

use App\Models\Post;

class PostRepository
{
    public function getPaginated(?string $search, ?string $category, int $perPage)
    {
        return Post::query()
            ->when($category, function ($query) use ($category) {
                $query->where('category', $category);
            })
            ->when($search, function ($query) use ($search) {
                $query->where('title', 'like', "%{$search}%");
            })
            ->with(['creator:id,username', 'updater:id,username'])
            ->latest()
            ->paginate($perPage);
    }

    public function findByIdOrSlug(string $identifier)
    {
        return Post::with('postContent')
            ->where('id', $identifier)
            ->orWhere('slug', $identifier)
            ->firstOrFail();
    }

    public function create(array $data)
    {
        return Post::create($data);
    }

    public function update(Post $post, array $data)
    {
        $post->update($data);
        return $post;
    }

    public function delete(Post $post)
    {
        return $post->delete();
    }
}
