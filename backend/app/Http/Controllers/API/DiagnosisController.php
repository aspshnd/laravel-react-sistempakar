<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class DiagnosisController extends Controller
{
    /**
     * Ambil daftar gejala
     */
    public function listGejala()
    {
        $gejalas = DB::table('gejalas')
            ->select('id', 'nama')
            ->orderBy('nama')
            ->get();

        return response()->json($gejalas);
    }

    /**
     * Simpan hasil diagnosis (CF combine)
     */
    public function storeGejala(Request $request)
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'User belum login'], 401);
        }

        // VALIDASI INPUT
        $request->validate([
            'gejala' => 'required|array|min:1',
            'gejala.*.id' => 'required|integer',
            'gejala.*.cf_user' => 'required|numeric|min:0|max:1',
        ]);

        // Mapping CF User
        $cfUser = [];
        foreach ($request->gejala as $g) {
            $cfUser[$g['id']] = $g['cf_user'];
        }

        // Ambil rule CF pakar beserta nama gejala dan foto
        $rules = DB::table('gejala_solusi')
            ->join('solusis', 'gejala_solusi.solusi_id', '=', 'solusis.id')
            ->join('gejalas', 'gejalas.id', '=', 'gejala_solusi.gejala_id')
            ->whereIn('gejala_solusi.gejala_id', array_keys($cfUser))
            ->select(
                'gejala_solusi.gejala_id',
                'gejala_solusi.solusi_id',
                'gejala_solusi.nilai_cf as cf_pakar',
                'solusis.penyakit',
                'solusis.solusi',
                'solusis.foto_penyakit',
                'solusis.foto_solusi',
                'gejalas.nama as gejala_nama'
            )
            ->get();

        if ($rules->isEmpty()) {
            return response()->json(['message' => 'Rule tidak ditemukan'], 404);
        }

        // HITUNG CF COMBINE
        $hasil = [];

        foreach ($rules as $r) {
            $cfGejala = $r->cf_pakar * $cfUser[$r->gejala_id];

            if (!isset($hasil[$r->solusi_id])) {
                $hasil[$r->solusi_id] = [
                    'penyakit'      => $r->penyakit,
                    'solusi'        => $r->solusi,
                    'cf'            => $cfGejala,
                    'gejala_user'   => [$r->gejala_nama],
                    'foto_penyakit' => $r->foto_penyakit,
                    'foto_solusi'   => $r->foto_solusi
                ];
            } else {
                $cfLama = $hasil[$r->solusi_id]['cf'];
                $cfBaru = $cfGejala;
                $hasil[$r->solusi_id]['cf'] = $cfLama + $cfBaru * (1 - $cfLama);
                $hasil[$r->solusi_id]['gejala_user'][] = $r->gejala_nama;
            }
        }

        // Ambil best CF
        $hasil = array_values($hasil);
        usort($hasil, fn($a, $b) => $b['cf'] <=> $a['cf']);
        $best = $hasil[0];

        // Simpan HANYA best ke database
        DB::table('diagnoses')->insert([
            'user_id'       => $user->id,
            'penyakit'      => $best['penyakit'],
            'solusi'        => $best['solusi'],
            'nilai_cf'      => round($best['cf'], 3),
            'foto_penyakit' => $best['foto_penyakit'],
            'foto_solusi'   => $best['foto_solusi'],
            'gejala_user'   => json_encode(array_values($best['gejala_user'])),
            'created_at'    => now(),
        ]);

        return response()->json([
            'message' => 'Diagnosis berhasil disimpan',
            'data'    => $best
        ]);

    }

    /**
     * Ambil riwayat hasil diagnosis user
     */
    public function getResult()
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'User tidak ditemukan'], 401);
        }

        $hasil = DB::table('diagnoses')
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get()
            ->map(function($item) {
                $item->gejala_user = json_decode($item->gejala_user);
                return $item;
            });

        return response()->json($hasil);
    }

    /**
     * Ambil semua diagnosis user
     */
    public function userDiagnosis()
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $diagnoses = DB::table('diagnoses')
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get()
            ->map(function($item) {
                $item->gejala_user = json_decode($item->gejala_user);
                return $item;
            });

        return response()->json($diagnoses);
    }
}
