<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

use Carbon\Carbon;

class DocumentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'file_url' => $this->file_url,
            'description' => $this->description,
            'category' => $this->category,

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
