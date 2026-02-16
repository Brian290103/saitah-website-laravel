<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Settings extends Model
{
    use HasFactory;
    use HasUuids;
    protected $fillable = [
        'logo_name',
        'media_id',
        'username',
        'skills',
        'about_short',
        'about_long',
        'cv',
        'experience',
        'completed_projects',
        'happy_clients',
        'location',
        'phone',
        'email',
    ];
    public function media(): BelongsTo
    {
        return $this->belongsTo(Media::class);
    }
}
