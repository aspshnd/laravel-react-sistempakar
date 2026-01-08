<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Gejala;
use Illuminate\Http\Request;

class GejalaController extends Controller
{
    public function index() {
        return response()->json(Gejala::all());
    }

    public function store(Request $request) {
        $request->validate([
            'kode' => 'required|string|max:50|unique:gejalas,kode',
            'nama' => 'required|string|max:255'
        ]);
        return response()->json(Gejala::create($request->all()), 201);
    }

    public function show($id) {
        return response()->json(Gejala::findOrFail($id));
    }

    public function update(Request $request, $id) {
        $gejala = Gejala::findOrFail($id);
        $request->validate([
            'kode' => 'required|string|max:50|unique:gejalas,kode,' . $id,
            'nama' => 'required|string|max:255'
        ]);
        $gejala->update($request->all());
        return response()->json($gejala);
    }

    public function destroy($id) {
        Gejala::findOrFail($id)->delete();
        return response()->json(['message'=>'Gejala dihapus']);
    }
}
