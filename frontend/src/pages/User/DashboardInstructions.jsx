import { Info, ChevronRight } from "lucide-react";

export default function Instructions() {
  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-sky-100 via-blue-50 to-white">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center text-sm text-sky-700 space-x-2">
        <Info size={16} />
        <ChevronRight size={14} />
        <span>Instruksi Penggunaan</span>
      </div>

      <h1 className="text-2xl font-bold text-sky-800 mb-6">Cara Menggunakan Sistem Diagnosis KepaSehat</h1>

      <div className="space-y-4 text-gray-700">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-sky-100">
          <h2 className="font-semibold text-sky-700 mb-2">1. Pilih Gejala</h2>
          <p>Pilih gejala yang Anda rasakan pada kulit kepala. Anda bisa memilih lebih dari satu gejala sekaligus.</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-sky-100">
          <h2 className="font-semibold text-sky-700 mb-2">2. Lakukan Diagnosa</h2>
          <p>Setelah memilih gejala, klik tombol <strong>"Lakukan Diagnosa"</strong>. Sistem akan menghitung kemungkinan penyakit berdasarkan gejala yang dipilih menggunakan metode Certainty Factor.</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-sky-100">
          <h2 className="font-semibold text-sky-700 mb-2">3. Lihat Hasil Diagnosis</h2>
          <p>Hasil diagnosis akan menampilkan kemungkinan penyakit, nilai CF (tingkat keyakinan), dan saran solusi atau perawatan yang bisa dilakukan.</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-sky-100">
          <h2 className="font-semibold text-sky-700 mb-2">4. Catatan Penting</h2>
          <p>Hasil diagnosis bersifat **informasi**. Untuk diagnosis pasti, konsultasikan ke dokter atau ahli kesehatan kulit kepala.</p>
        </div>
      </div>
    </div>
  );
}
