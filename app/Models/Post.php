<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasUuids;

    protected $guarded = ['id'];

    protected $fillable = [
        'title',
        'slug',
        'category',
        'type',
        'status',
        'thumbnail',
        'thumbnail_public_id',
        'link',
        'excerpt',
        'event_date',
        'created_by',
        'updated_by'
    ];

    protected $casts = [
        'event_date' => 'datetime',
    ];

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function postContent()
    {
        return $this->hasOne(PostContent::class);
    }
}
