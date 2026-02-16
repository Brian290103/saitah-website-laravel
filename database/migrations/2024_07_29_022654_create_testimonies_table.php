<?php

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('testimonies', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->string('name');
            $table->longText('message');
            $table->foreignUuid('media_id')->constrained()->onDelete('restrict');
            $table->boolean('is_published')->default(false);
            $table->string('slug');
            $table->timestamps();
        });
    }

    public function media(): BelongsTo
    {
        return $this->belongsTo(Media::class);
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('testimonies');
    }
};
