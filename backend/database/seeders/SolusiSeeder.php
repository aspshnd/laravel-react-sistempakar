<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Solusi;

class SolusiSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['penyakit'=>'Dermatitis Seboroik','solusi'=>'Gunakan shampoo anti ketombe 2-3 kali/minggu, hindari stres berlebihan.'],
            ['penyakit'=>'Alopecia','solusi'=>'Konsumsi suplemen biotin, hindari penggunaan bahan kimia keras pada rambut.'],
            ['penyakit'=>'Psoriasis','solusi'=>'Oleskan krim kortikosteroid sesuai anjuran dokter, hindari menggaruk kulit kepala.'],
            ['penyakit'=>'Fungal Infection','solusi'=>'Gunakan shampoo antifungal, jaga kebersihan rambut dan kulit kepala.'],
            ['penyakit'=>'Kekeringan Kulit Kepala','solusi'=>'Gunakan conditioner dan minyak alami seperti minyak zaitun atau kelapa.']
        ];

        foreach($data as $item){
            Solusi::create($item);
        }
    }
}
