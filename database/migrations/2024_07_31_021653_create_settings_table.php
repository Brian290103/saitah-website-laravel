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
        Schema::create('settings', function (Blueprint $table) {
            $table->uuid("id")->primary();
            $table->string('logo_name');
            $table->foreignUuid('media_id')->constrained()->onDelete('restrict');
            $table->string('username');
            $table->longText('skills');
            $table->longText('about_short');
            $table->longText('about_long');
            $table->longText('cv');
            $table->integer('experience')->default(1);
            $table->integer('completed_projects')->default(1);
            $table->integer('happy_clients')->default(1);
            $table->string('location');
            $table->string('phone');
            $table->string('email');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};
