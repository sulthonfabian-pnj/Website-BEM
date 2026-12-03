<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Internship extends Model
{
    use HasUuids;

    protected $guarded = ['id'];

    protected $fillable = [
        'title',
        'company',
        'work_system',
        'location',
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
