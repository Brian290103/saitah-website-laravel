<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Media extends Model
{
    use HasFactory;
    use HasUuids;
    protected $fillable = [
        'name',
        'alt',
        'folder_id',
        'url',
        'slug',
    ];

    public function folder(): BelongsTo
    {
        return $this->belongsTo(Folder::class);
    }
    public function projects(): HasMany
    {
        return $this->belongsTo(Project::class);
    }
}
