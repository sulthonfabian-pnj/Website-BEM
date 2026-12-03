<?php

namespace App\Repositories;

use App\Models\Post;

class PostRepository
{
    public function getPaginated(?string $search, ?string $category, int $perPage, bool $onlyPublished = true, ?string $status = null, string $sort = 'terbaru')
    {
        return Post::query()
            ->when($onlyPublished, function ($query) {
                $query->where('status', 'Published');
            })
            ->when(!$onlyPublished && $status, function ($query) use ($status) {
                $query->where('status', $status);
            })
            ->when($category, function ($query) use ($category) {
                $query->where('category', $category);
            })
            ->when($search, function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('excerpt', 'like', "%{$search}%");
                });
            })
            ->with(['creator:id,username', 'updater:id,username'])
            ->when($sort === 'terlama', function ($query) {
                $query->oldest();
            }, function ($query) {
                $query->latest();
            })
            ->paginate($perPage);
    }

    public function findByIdOrSlug(string $identifier, bool $onlyPublished = false)
    {
        return Post::with(['postContent', 'creator:id,username', 'updater:id,username'])
            ->when($onlyPublished, function ($query) {
                $query->where('status', 'Published');
            })
            ->where(function ($query) use ($identifier) {
                $query->where('id', $identifier)
                    ->orWhere('slug', $identifier);
            })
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
