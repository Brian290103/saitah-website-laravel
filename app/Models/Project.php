<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Project extends Model
{
    use HasFactory;
    use HasUuids;
    protected $fillable = [
        'title',
        'subtitle',
        'description',
        'project_category_id',
        'media_id',
        'is_published',
        'link',
        'slug',
    ];

    protected $casts = [
        'is_published' => 'boolean',
    ];

    public function projectCategory(): BelongsTo
    {
        return $this->belongsTo(ProjectCategory::class);
    }
    public function media(): BelongsTo
    {
        return $this->belongsTo(Media::class);
    }

}
