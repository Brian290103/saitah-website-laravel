<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Testimony extends Model
{
    use HasFactory;
    use HasUuids;

    protected $fillable = [
        'name',
        'message',
        'media_id',
        'is_published',
        'slug',
    ];

    protected $casts = [
        'is_published' => 'boolean',
    ];
    public function media(): BelongsTo
    {
        return $this->belongsTo(Media::class);
    }
}
