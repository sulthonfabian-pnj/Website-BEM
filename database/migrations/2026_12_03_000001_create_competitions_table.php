<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('competitions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('title');
            $table->string('category')->default('Umum');
            $table->string('scale')->default('Nasional');
            $table->string('participant_type')->default('Individu/Tim');
            $table->string('provider');
            $table->text('description')->nullable();
            $table->string('apply_url', 500);
            $table->enum('status', ['Buka', 'Tutup'])->default('Buka');
            $table->date('deadline')->nullable();

            $table->uuid('created_by');
            $table->uuid('updated_by')->nullable();

            $table->foreign('created_by')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('updated_by')->references('id')->on('users')->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('competitions');
    }
};
