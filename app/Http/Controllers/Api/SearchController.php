<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PortalLink;
use App\Models\Post;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $q = $request->query('q');

        if (!$q || strlen($q) < 2) {
            return response()->json(['data' => []]);
        }

        $posts = Post::where('status', 'Published')
            ->where(function ($query) use ($q) {
                $query->where('title', 'like', "%{$q}%")
                    ->orWhere('content', 'like', "%{$q}%");
            })
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($post) {
                return [
                    'id'          => $post->id,
                    'title'       => $post->title,
                    'slug'        => $post->slug,
                    'thumbnail'   => $post->thumbnail,
                    'description' => $post->category . ' • ' . $post->status,
                    'type'        => 'Postingan',
                ];
            });

        $links = PortalLink::where('title', 'like', "%{$q}%")
            ->orWhere('description', 'like', "%{$q}%")
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($link) {
                return [
                    'id'          => $link->id,
                    'title'       => $link->title,
                    'link'        => $link->url,
                    'description' => $link->description,
                    'type'        => 'Link Portal',
                ];
            });

        $results = $posts->concat($links);

        return response()->json([
            'data' => $results
        ]);
    }
}
