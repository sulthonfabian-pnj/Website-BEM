<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\Competition;
use App\Models\Document;
use App\Models\Internship;
use App\Models\PortalLink;
use App\Models\Post;
use App\Models\Scholarship;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class AdminStatsController extends Controller
{
    public function index()
    {
        $totalPosts = Post::count();
        $publishedPosts = Post::where('status', 'Published')->count();
        $draftPosts = Post::where('status', 'Draft')->count();

        $totalAchievements = Achievement::count();
        $totalScholarships = Scholarship::count();
        $openScholarships = Scholarship::where('status', 'Buka')->count();
        $totalCompetitions = Competition::count();
        $openCompetitions = Competition::where('status', 'Buka')->count();
        $totalInternships = Internship::count();
        $openInternships = Internship::where('status', 'Buka')->count();
        $totalDocuments = Document::count();
        $totalPortalLinks = PortalLink::count();
        $totalUsers = User::count();

        $postsByCategory = Post::select('category', DB::raw('COUNT(*) as total'))
            ->groupBy('category')
            ->get()
            ->map(function ($row) {
                return [
                    'category' => $row->category === 'Orasi' ? 'Kajian' : $row->category,
                    'raw_category' => $row->category,
                    'total' => (int) $row->total,
                ];
            });

        $achievementsByJurusan = Achievement::select('jurusan', DB::raw('COUNT(*) as total'))
            ->groupBy('jurusan')
            ->orderByDesc('total')
            ->get()
            ->map(fn ($row) => [
                'jurusan' => $row->jurusan,
                'total' => (int) $row->total,
            ]);

        $achievementsByCategory = Achievement::select('team_category', DB::raw('COUNT(*) as total'))
            ->groupBy('team_category')
            ->get()
            ->map(fn ($row) => [
                'team_category' => $row->team_category,
                'total' => (int) $row->total,
            ]);

        $achievementsByType = Achievement::select('achievement_type', DB::raw('COUNT(*) as total'))
            ->groupBy('achievement_type')
            ->get()
            ->map(fn ($row) => [
                'achievement_type' => $row->achievement_type,
                'total' => (int) $row->total,
            ]);

        $recentPosts = Post::with('creator:id,username')
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn ($post) => [
                'id' => $post->id,
                'title' => $post->title,
                'slug' => $post->slug,
                'category' => $post->category === 'Orasi' ? 'Kajian' : $post->category,
                'status' => $post->status,
                'creator_name' => $post->creator->username ?? 'System',
                'created_at' => $post->created_at->timezone('Asia/Jakarta')->format('d M Y H:i'),
            ]);

        $recentAchievements = Achievement::latest('achieved_at')
            ->latest()
            ->limit(5)
            ->get()
            ->map(fn ($ach) => [
                'id' => $ach->id,
                'student_name' => $ach->student_name,
                'jurusan' => $ach->jurusan,
                'competition_name' => $ach->competition_name,
                'award' => $ach->award,
                'team_category' => $ach->team_category,
                'achieved_at' => $ach->achieved_at ? $ach->achieved_at->format('d M Y') : '-',
            ]);

        return response()->json([
            'data' => [
                'counts' => [
                    'posts' => $totalPosts,
                    'posts_published' => $publishedPosts,
                    'posts_draft' => $draftPosts,
                    'achievements' => $totalAchievements,
                    'scholarships' => $totalScholarships,
                    'scholarships_open' => $openScholarships,
                    'competitions' => $totalCompetitions,
                    'competitions_open' => $openCompetitions,
                    'internships' => $totalInternships,
                    'internships_open' => $openInternships,
                    'documents' => $totalDocuments,
                    'portal_links' => $totalPortalLinks,
                    'users' => $totalUsers,
                ],
                'distributions' => [
                    'posts_by_category' => $postsByCategory,
                    'achievements_by_jurusan' => $achievementsByJurusan,
                    'achievements_by_team_category' => $achievementsByCategory,
                    'achievements_by_type' => $achievementsByType,
                ],
                'recent' => [
                    'posts' => $recentPosts,
                    'achievements' => $recentAchievements,
                ],
            ],
        ]);
    }
}
