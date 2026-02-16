<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;
    use HasUuids;
    protected $fillable = [
        'title',
        'subtitle',
        'description',
        'icon',
        'order',
        'is_published',
        'slug',
    ];

    protected $casts = [
        'is_published' => 'boolean',
    ];
}
