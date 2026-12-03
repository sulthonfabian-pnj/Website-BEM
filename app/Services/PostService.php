<?php

namespace App\Services;

use App\Repositories\PostRepository;
use Illuminate\Support\Str;
use Cloudinary\Cloudinary;
use Illuminate\Support\Facades\DB;

class PostService
{
    public function __construct(protected PostRepository $postRepository) {}

    private function cloudinary()
    {
        return new Cloudinary(config('services.cloudinary.url') ?? env('CLOUDINARY_URL'));
    }

    public function getAll(?string $search, ?string $category, int $perPage = 10, bool $onlyPublished = true, ?string $status = null, string $sort = 'terbaru')
    {
        return $this->postRepository->getPaginated($search, $category, $perPage, $onlyPublished, $status, $sort);
    }

    public function getByIdOrSlug(string $identifier, bool $onlyPublished = false)
    {
        return $this->postRepository->findByIdOrSlug($identifier, $onlyPublished);
    }

    public function createPost(array $data, string $userId)
    {
        $data['created_by'] = $userId;
        $data['slug'] = Str::slug($data['title']) . '-' . Str::random(5);

        $content = $data['content'] ?? null;
        unset($data['content']);

        if ($content) {
            $plainText = $this->extractPlainTextFromJson($content);
            $data['excerpt'] = Str::limit($plainText, 150, '...'); 
        }

        return DB::transaction(function () use ($data, $content) {
            $post = $this->postRepository->create($data);

            if ($content) {
                $post->postContent()->create(['content' => $content]);
            }

            return $post->load('postContent');
        });
    }

    public function updatePost(string $id, array $data, string $userId)
    {
        $post = $this->postRepository->findByIdOrSlug($id);
        $data['updated_by'] = $userId;

        $newContent = $data['content'] ?? null;
        unset($data['content']);

        // Generate Excerpt baru saat di-update!
        if ($newContent !== null) {
            $plainText = $this->extractPlainTextFromJson($newContent);
            $data['excerpt'] = Str::limit($plainText, 150, '...');
        }

        // Jika user mengganti thumbnail, hapus thumbnail lama di Cloudinary
        if (isset($data['thumbnail_public_id']) && $data['thumbnail_public_id'] !== $post->thumbnail_public_id) {
            if ($post->thumbnail_public_id) {
                $this->cloudinary()->uploadApi()->destroy($post->thumbnail_public_id);
            }
        }

        return DB::transaction(function () use ($post, $data, $newContent) {
            $post = $this->postRepository->update($post, $data);

            if ($newContent !== null) {
                // Ekstrak ID lama dan baru untuk hapus gambar yang tidak terpakai dari Blocknote
                $oldContent = $post->postContent ? $post->postContent->content : '';
                $oldIds = $this->extractPublicIds($oldContent);
                $newIds = $this->extractPublicIds($newContent);
                $toDelete = array_diff($oldIds, $newIds);

                foreach ($toDelete as $idDel) {
                    $this->cloudinary()->uploadApi()->destroy($idDel);
                }

                $post->postContent()->updateOrCreate(
                    ['post_id' => $post->id],
                    ['content' => $newContent]
                );
            }

            return $post->load('postContent');
        });
    }

    public function deletePost(string $id)
    {
        $post = $this->postRepository->findByIdOrSlug($id);
        $cloudinary = $this->cloudinary();

        // Hapus thumbnail
        if ($post->thumbnail_public_id) {
            $cloudinary->uploadApi()->destroy($post->thumbnail_public_id);
        }

        // Hapus gambar-gambar di dalam konten
        if ($post->postContent) {
            $contentIds = $this->extractPublicIds($post->postContent->content);
            foreach ($contentIds as $cId) {
                $cloudinary->uploadApi()->destroy($cId);
            }
        }

        return $this->postRepository->delete($post);
    }

    private function extractPublicIds(?string $json): array
    {
        if (!$json) return [];
        $blocks = json_decode($json, true);
        if (!$blocks) return [];
        $ids = [];
        $walk = function ($nodes) use (&$walk, &$ids) {
            foreach ($nodes as $node) {
                if (($node['type'] ?? '') === 'image') {
                    $url = $node['props']['url'] ?? '';
                    if (str_contains($url, 'cloudinary')) {
                        $parts = explode('/upload/', $url);
                        if (count($parts) > 1) {
                            $path = preg_replace('/^v\d+\//', '', $parts[1]);
                            $ids[] = preg_replace('/\.[^.]+$/', '', $path);
                        }
                    }
                }
                if (!empty($node['children'])) $walk($node['children']);
            }
        };
        $walk($blocks);
        return array_unique($ids);
    }

    private function extractPlainTextFromJson(?string $json): string
    {
        if (!$json) return '';
        $blocks = json_decode($json, true);
        if (!$blocks || json_last_error() !== JSON_ERROR_NONE) return strip_tags($json);

        $plainText = '';
        foreach ($blocks as $block) {
            if (isset($block['content']) && is_array($block['content'])) {
                foreach ($block['content'] as $inline) {
                    if (isset($inline['text'])) {
                        $plainText .= $inline['text'] . ' ';
                    }
                }
            }
        }
        return trim($plainText);
    }
}
