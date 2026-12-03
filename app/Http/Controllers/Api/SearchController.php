<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\Competition;
use App\Models\Document;
use App\Models\PortalLink;
use App\Models\Post;
use App\Models\Scholarship;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $q = trim((string) $request->query('q', ''));

        if ($q === '' || mb_strlen($q) < 2) {
            return response()->json(['data' => []]);
        }

        $posts = Post::where('status', 'Published')
            ->where(function ($query) use ($q) {
                $query->where('title', 'like', "%{$q}%")
                    ->orWhere('excerpt', 'like', "%{$q}%")
                    ->orWhereHas('postContent', function ($cq) use ($q) {
                        $cq->where('content', 'like', "%{$q}%");
                    });
            })
            ->latest()
            ->limit(5)
            ->get()
            ->map(function ($post) {
                $categoryLabel = $post->category === 'Orasi' ? 'Kajian' : $post->category;
                return [
                    'id'          => $post->id,
                    'title'       => $post->title,
                    'slug'        => $post->slug,
                    'url'         => "/posts/{$post->slug}",
                    'thumbnail'   => $post->thumbnail,
                    'description' => $categoryLabel . ' • ' . ($post->excerpt ?: 'Publikasi BEM PNJ'),
                    'type'        => 'Postingan',
                ];
            });

        $links = PortalLink::where(function ($query) use ($q) {
                $query->where('title', 'like', "%{$q}%")
                    ->orWhere('description', 'like', "%{$q}%");
            })
            ->latest()
            ->limit(4)
            ->get()
            ->map(function ($link) {
                return [
                    'id'          => $link->id,
                    'title'       => $link->title,
                    'link'        => $link->url,
                    'url'         => '/student-links?tab=links&search=' . urlencode($link->title),
                    'description' => $link->description ?: $link->url,
                    'type'        => 'Link Portal',
                ];
            });

        $documents = Document::where(function ($query) use ($q) {
                $query->where('title', 'like', "%{$q}%")
                    ->orWhere('description', 'like', "%{$q}%")
                    ->orWhere('category', 'like', "%{$q}%");
            })
            ->latest()
            ->limit(4)
            ->get()
            ->map(function ($doc) {
                return [
                    'id'          => $doc->id,
                    'title'       => $doc->title,
                    'link'        => $doc->file_url,
                    'url'         => '/student-links?tab=documents&search=' . urlencode($doc->title),
                    'description' => ($doc->category ?: 'Dokumen') . ' • ' . ($doc->description ?: 'Pusat Unduhan'),
                    'type'        => 'Dokumen',
                ];
            });

        $scholarships = Scholarship::where(function ($query) use ($q) {
                $query->where('title', 'like', "%{$q}%")
                    ->orWhere('provider', 'like', "%{$q}%")
                    ->orWhere('description', 'like', "%{$q}%");
            })
            ->latest()
            ->limit(4)
            ->get()
            ->map(function ($sch) {
                return [
                    'id'          => $sch->id,
                    'title'       => $sch->title,
                    'link'        => $sch->apply_url,
                    'url'         => '/student-links?tab=scholarships&search=' . urlencode($sch->title),
                    'description' => $sch->provider . ' • Status: ' . $sch->status,
                    'type'        => 'Beasiswa',
                ];
            });

        $competitions = Competition::where(function ($query) use ($q) {
                $query->where('title', 'like', "%{$q}%")
                    ->orWhere('provider', 'like', "%{$q}%")
                    ->orWhere('category', 'like', "%{$q}%")
                    ->orWhere('description', 'like', "%{$q}%");
            })
            ->latest()
            ->limit(4)
            ->get()
            ->map(function ($comp) {
                return [
                    'id'          => $comp->id,
                    'title'       => $comp->title,
                    'link'        => $comp->apply_url,
                    'url'         => '/student-links?tab=competitions&search=' . urlencode($comp->title),
                    'description' => $comp->provider . ' • ' . $comp->scale . ' (' . $comp->status . ')',
                    'type'        => 'Lomba',
                ];
            });

        $achievements = Achievement::where(function ($query) use ($q) {
                $query->where('student_name', 'like', "%{$q}%")
                    ->orWhere('competition_name', 'like', "%{$q}%")
                    ->orWhere('award', 'like', "%{$q}%")
                    ->orWhere('jurusan', 'like', "%{$q}%");
            })
            ->orderByDesc('achieved_at')
            ->limit(4)
            ->get()
            ->map(function ($ach) {
                $firstStudent = trim(preg_replace('/^\s*(?:\(\d+\)|\d+[.)]|[-•])\s*/', '', explode("\n", (string) $ach->student_name)[0]));
                return [
                    'id'          => $ach->id,
                    'title'       => $ach->student_name . ' — ' . $ach->award,
                    'url'         => '/prestasi?search=' . urlencode($firstStudent ?: $ach->competition_name),
                    'thumbnail'   => $ach->photo_url,
                    'description' => $ach->competition_name . ' • ' . $ach->jurusan,
                    'type'        => 'Prestasi',
                ];
            });

        $results = collect()
            ->concat($posts)
            ->concat($documents)
            ->concat($scholarships)
            ->concat($competitions)
            ->concat($achievements)
            ->concat($links)
            ->values();

        return response()->json([
            'data' => $results,
        ]);
    }
}
