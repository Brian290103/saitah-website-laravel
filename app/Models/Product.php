<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use HasFactory;
    use HasUuids;
    protected $fillable = [
        'user_id',
        'name',
        'description',
        'sizes',
        'images',
        'colors',
        'phone',
        'price',
        'initial',
        'type',
        'slug',
    ];

    protected $casts = [
        'sizes' => 'array',
        'images' => 'array',
        'colors' => 'array',
        'created_at' => 'datetime:Y-m-d',
        'updated_at' => 'datetime:Y-m-d',
    ];

    public function wishlist(): HasMany
    {
        return $this->hasMany(Wishlist::class);
    }
}
