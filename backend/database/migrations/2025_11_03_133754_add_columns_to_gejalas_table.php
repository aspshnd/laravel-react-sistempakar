<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('gejalas', function (Blueprint $table) {
            $table->string('kode')->unique()->after('id');
            $table->string('nama')->after('kode');
        });
    }

    public function down(): void
    {
        Schema::table('gejalas', function (Blueprint $table) {
            $table->dropColumn(['kode', 'nama']);
        });
    }
};
