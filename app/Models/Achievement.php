<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Achievement extends Model
{
    use HasUuids;

    protected $guarded = ['id'];

    protected $fillable = [
        'student_name',
        'nim',
        'jurusan',
        'prodi',
        'team_category',
        'achievement_type',
        'competition_name',
        'award',
        'achieved_at',
        'description',
        'photo_url',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'achieved_at' => 'date',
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
