<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Pages extends Model
{
    use HasFactory;
    use HasUuids;
    protected $fillable = [
        'name',
        'title',
        'description',
        'media_id',
        'keywords',
    ];

    public function media(): BelongsTo
    {
        return $this->belongsTo(Media::class);
    }
}
