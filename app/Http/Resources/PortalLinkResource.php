<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PortalLinkResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'url' => $this->url,
            'description' => $this->description,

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
