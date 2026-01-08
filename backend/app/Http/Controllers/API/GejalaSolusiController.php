<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\GejalaSolusi;
use Illuminate\Http\Request;

class GejalaSolusiController extends Controller
{
    public function index()
    {
        return response()->json(GejalaSolusi::all());
    }

    public function store(Request $request)
    {
        $request->validate([
            'gejala' => 'required|string',
            'solusi' => 'required|string',
        ]);

        $item = GejalaSolusi::create($request->all());
        return response()->json($item, 201);
    }

    public function show($id)
    {
        $item = GejalaSolusi::findOrFail($id);
        return response()->json($item);
    }

    public function update(Request $request, $id)
    {
        $item = GejalaSolusi::findOrFail($id);

        $request->validate([
            'gejala' => 'required|string',
            'solusi' => 'required|string',
        ]);

        $item->update($request->all());
        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = GejalaSolusi::findOrFail($id);
        $item->delete();
        return response()->json(null, 204);
    }
}
