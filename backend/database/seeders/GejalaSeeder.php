<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Gejala;

class GejalaSeeder extends Seeder
{
    public function run(): void
    {
        $data = [
            ['kode'=>'G001','nama'=>'Kulit kepala gatal'],
            ['kode'=>'G002','nama'=>'Ketombe'],
            ['kode'=>'G003','nama'=>'Rontok berlebihan'],
            ['kode'=>'G004','nama'=>'Kering dan pecah-pecah'],
            ['kode'=>'G005','nama'=>'Bercak merah'],
        ];

        foreach($data as $item){
            Gejala::create($item);
        }
    }
}
