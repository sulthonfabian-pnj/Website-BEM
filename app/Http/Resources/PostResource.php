<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'         => $this->id,
            'title'      => $this->title,
            'slug'       => $this->slug,
            'category'   => $this->category,
            'type'       => $this->type,
            'status'     => $this->status,
            'thumbnail'  => $this->thumbnail,
            'thumbnail_public_id' => $this->thumbnail_public_id,

            'content'    => $this->whenLoaded('postContent', function () {
                return $this->postContent->content;
            }),

            'link'       => $this->link,
            'event_date' => $this->event_date ? $this->event_date->format('d M Y H:i') : null,
            'creator_name' => $this->creator->username ?? 'System',
            'updater_name' => $this->updater->username ?? null,
            'created_at' => $this->created_at->format('d M Y H:i'),
            'updated_at' => $this->updated_at->format('d M Y H:i'),
        ];
    }
}
