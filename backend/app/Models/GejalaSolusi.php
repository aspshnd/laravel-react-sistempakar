<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class GejalaSolusi extends Model
{
    use HasFactory;

    protected $table = 'gejala_solusi';

    protected $fillable = [
        'gejala',
        'solusi',
    ];
}
