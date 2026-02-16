<?php

use App\Models\Media;
use App\Models\ProjectCategory;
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
        Schema::create('projects', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->string('title');
            $table->string('subtitle');
            $table->json('description');
            $table->foreignUuid('project_category_id')->constrained()->onDelete('restrict');
            $table->foreignUuid('media_id')->constrained()->onDelete('restrict');
            $table->boolean('is_published')->default(false);
            $table->string('link');
            $table->string('slug');
            $table->timestamps();
        });
    }


    public function category(): BelongsTo
    {
        return $this->belongsTo(ProjectCategory::class);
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
        Schema::dropIfExists('projects');
    }
};
