<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('blogs', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->string('title');
            $table->longText('subtitle');
            // $table->longText('description');
            $table->json('description');
            $table->longText('tags');
            $table->foreignUuid('blog_category_id')->constrained()->onDelete('restrict');
            $table->foreignUuid('media_id')->constrained()->onDelete('restrict');
            $table->boolean('is_published')->default(false);
            $table->string('slug');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blogs');
    }
};
