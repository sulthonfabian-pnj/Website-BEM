<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CompetitionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'category' => $this->category,
            'scale' => $this->scale,
            'participant_type' => $this->participant_type,
            'provider' => $this->provider,
            'description' => $this->description,
            'apply_url' => $this->apply_url,
            'status' => $this->status,
            'deadline' => $this->deadline ? Carbon::parse($this->deadline)->format('Y-m-d') : null,
            'deadline_formatted' => $this->deadline
                ? Carbon::parse($this->deadline)->timezone('Asia/Jakarta')->format('d M Y')
                : 'Tanpa Batas',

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
