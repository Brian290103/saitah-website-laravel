<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Blog extends Model
{
    use HasFactory;
    use HasUuids;
    protected $fillable = [
        'title',
        'subtitle',
        'description',
        'blog_category_id',
        'media_id',
        'is_published',
        'tags',
        'slug',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'description' => 'array',
    ];

    public function blogCategory(): BelongsTo
    {
        return $this->belongsTo(BlogCategory::class);
    }
    public function media(): BelongsTo
    {
        return $this->belongsTo(Media::class);
    }
}
