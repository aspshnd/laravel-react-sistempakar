<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('solusis', function (Blueprint $table) {
            $table->string('penyakit')->unique()->after('id');
            $table->text('solusi')->after('penyakit');
        });
    }

    public function down(): void
    {
        Schema::table('solusis', function (Blueprint $table) {
            $table->dropColumn(['penyakit', 'solusi']);
        });
    }
};
