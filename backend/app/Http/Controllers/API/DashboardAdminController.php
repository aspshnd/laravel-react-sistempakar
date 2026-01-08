<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use App\Models\User;

class DashboardAdminController extends Controller
{
    public function statistik()
    {
        return response()->json([
            'total_user' => DB::table('users')->count(),
            'total_gejala' => DB::table('gejalas')->count(),
            'total_diagnosis' => DB::table('diagnoses')->count(),
            'diagnosis_hari_ini' => DB::table('diagnoses')
                ->whereDate('created_at', now()->toDateString())
                ->count(),
        ]);
    }
}
