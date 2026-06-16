<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->uuid('id')->primary();

            $table->string('title');
            $table->string('slug')->unique();
            $table->enum('category', ['News', 'Orasi', 'Prestasi', 'Event']);
            $table->enum('status', ['Draft', 'Published', 'Archived'])->default('Draft');
            $table->string('type')->nullable();

            $table->string('thumbnail')->nullable();
            $table->string('thumbnail_public_id')->nullable();

            $table->string('link')->nullable();
            $table->dateTime('event_date')->nullable();

            $table->uuid('created_by');
            $table->uuid('updated_by')->nullable();

            $table->foreign('created_by')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('updated_by')->references('id')->on('users')->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};
