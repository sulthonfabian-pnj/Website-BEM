<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AchievementResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $achievedDate = $this->achieved_at ? Carbon::parse($this->achieved_at) : null;

        return [
            'id' => $this->id,
            'student_name' => $this->student_name,
            'nim' => $this->nim,
            'jurusan' => $this->jurusan,
            'prodi' => $this->prodi,
            'team_category' => $this->team_category,
            'achievement_type' => $this->achievement_type,
            'competition_name' => $this->competition_name,
            'award' => $this->award,
            'achieved_at' => $achievedDate ? $achievedDate->format('Y-m-d') : null,
            'achieved_at_formatted' => $achievedDate
                ? $achievedDate->timezone('Asia/Jakarta')->translatedFormat('d M Y')
                : '-',
            'description' => $this->description,
            'photo_url' => $this->photo_url ?: '/images/prestasi/default-avatar.webp',

            'creator_name' => $this->creator->username ?? 'System',
            'updater_name' => $this->updater->username ?? null,
            'created_by' => $this->created_by,
            'updated_by' => $this->updated_by,

            'created_at' => Carbon::parse($this->created_at)
                ->timezone('Asia/Jakarta')
                ->format('d M Y H:i'),
            'updated_at' => Carbon::parse($this->updated_at)
                ->timezone('Asia/Jakarta')
                ->format('d M Y H:i'),
        ];
    }
}
