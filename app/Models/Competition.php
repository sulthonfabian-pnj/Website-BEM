<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Competition extends Model
{
    use HasUuids;

    protected $guarded = ['id'];

    protected $fillable = [
        'title',
        'category',
        'scale',
        'participant_type',
        'provider',
        'description',
        'apply_url',
        'status',
        'deadline',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'deadline' => 'date',
    ];

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
