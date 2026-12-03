<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('achievements', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->text('student_name');
            $table->string('nim')->nullable();
            $table->string('jurusan')->index();
            $table->string('prodi')->nullable();
            $table->enum('team_category', ['Individu', 'Kelompok'])->default('Individu')->index();
            $table->enum('achievement_type', ['Akademik', 'Non-Akademik'])->default('Akademik')->index();
            $table->string('competition_name', 500);
            $table->string('award');
            $table->date('achieved_at')->nullable()->index();
            $table->text('description')->nullable();
            $table->string('photo_url', 500)->nullable();

            $table->uuid('created_by');
            $table->uuid('updated_by')->nullable();

            $table->foreign('created_by')->references('id')->on('users')->cascadeOnDelete();
            $table->foreign('updated_by')->references('id')->on('users')->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('achievements');
    }
};
