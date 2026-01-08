<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Solusi;
use Illuminate\Http\Request;

class SolusiController extends Controller
{
    // Menampilkan semua solusi
    public function index() {
        return response()->json(Solusi::all());
    }

    // Menyimpan solusi baru
    public function store(Request $request)
    {
        $request->validate([
            'penyakit' => 'required|string|max:255|unique:solusis,penyakit',
            'solusi' => 'required|string', // text bisa tetap pakai string
            'foto_penyakit'  => 'nullable|string',
            'foto_solusi'    => 'nullable|string',
        ]);

        $solusi = Solusi::create($request->only(['penyakit', 'solusi', 'foto_penyakit', 'foto_solusi']));

        return response()->json($solusi, 201);
    }

    // Menampilkan solusi berdasarkan id
    public function show($id)
    {
        $solusi = Solusi::findOrFail($id);
        return response()->json($solusi, 200);
    }

    // Mengupdate solusi berdasarkan id
    public function update(Request $request, $id)
    {
        $solusi = Solusi::findOrFail($id);

        $request->validate([
            'penyakit' => 'required|string|max:255|unique:solusis,penyakit,' . $id,
            'solusi' => 'required|string', // text bisa tetap pakai string
            'foto_penyakit'  => 'nullable|string',
            'foto_solusi'    => 'nullable|string',
        ]);

        $solusi->update($request->only(['penyakit', 'solusi', 'foto_penyakit', 'foto_solusi']));

        return response()->json($solusi, 200);
    }

    // Menghapus solusi berdasarkan id
    public function destroy($id)
    {
        $solusi = Solusi::findOrFail($id);
        $solusi->delete();

        return response()->json(['message' => 'Solusi dihapus'], 200);
    }
}
