import { motion } from "framer-motion";
import { BookOpen, Info, ClipboardList, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";

export default function Instructions() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-sky-100 to-blue-50 py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <img
              src="/sehatkulitkepala.png"
              alt="Logo Aplikasi"
              className="w-14 h-14 rounded-full shadow-md object-cover"
            />
            <h1 className="text-3xl md:text-4xl font-bold text-sky-700">
              Petunjuk Penggunaan
            </h1>
          </div>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            Panduan bagi pengguna untuk menggunakan sistem pakar diagnosis permasalahan kulit kepala
            berbasis metode <span className="font-semibold text-sky-600">Certainty Factor</span>.
          </p>
        </motion.div>

        {/* Langkah-langkah penggunaan */}
        <div className="space-y-8 text-gray-700">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-4 items-start"
          >
            <Info className="w-10 h-10 text-sky-600 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold text-sky-700 mb-2">
                1. Deskripsi Aplikasi
              </h2>
              <p>
                Aplikasi ini merupakan sistem pakar yang membantu pengguna
                mendiagnosis permasalahan pada kulit kepala berdasarkan gejala
                yang dirasakan. Sistem menggunakan metode <em>Certainty Factor</em>
                untuk menghitung tingkat kepastian hasil diagnosis.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-4 items-start"
          >
            <ClipboardList className="w-10 h-10 text-sky-600 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold text-sky-700 mb-2">
                2. Langkah-langkah Penggunaan
              </h2>
              <ol className="list-decimal list-inside space-y-2">
                <li>Buka halaman utama aplikasi.</li>
                <li>Pilih menu <strong>Login</strong> dan masukkan email serta password Anda.</li>
                <li>Setelah berhasil login, sistem akan menampilkan dashboard sesuai peran Anda (Admin atau Pengguna).</li>
                <li>
                  Pengguna dapat memilih menu <strong>Konsultasi</strong>, lalu menjawab pertanyaan gejala
                  sesuai kondisi kulit kepala.
                </li>
                <li>
                  Klik <strong>Proses Diagnosa</strong> untuk melihat hasil berupa nama penyakit, tingkat
                  kepastian, deskripsi, dan saran penanganan.
                </li>
              </ol>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-4 items-start"
          >
            <BookOpen className="w-10 h-10 text-sky-600 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold text-sky-700 mb-2">
                3. Tips Penggunaan
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Jawab setiap pertanyaan gejala dengan jujur untuk hasil yang akurat.</li>
                <li>Gunakan aplikasi ini sebagai alat bantu, bukan pengganti konsultasi dokter.</li>
                <li>Jika gejala tidak membaik, segera temui ahli kesehatan kulit kepala.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-4 items-start"
          >
            <Lightbulb className="w-10 h-10 text-sky-600 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold text-sky-700 mb-2">
                4. Bantuan & Kontak
              </h2>
              <p>
                Jika Anda mengalami kendala, silakan hubungi tim pengembang melalui email:{" "}
                <a
                  href="mailto:support@diagnosiskulitkepala.id"
                  className="text-sky-600 underline"
                >
                  support@diagnosiskulitkepala.id
                </a>
                .
              </p>
            </div>
          </motion.div>
        </div>
        <Link to="/login" className="mt-10 inline-block bg-sky-600 text-white px-5 py-2 rounded-lg hover:bg-sky-700 transition"> ← Kembali ke Login </Link>
    </div>
      <p className="text-center text-gray-500 text-sm mt-6">
        © 2025 Sistem Pakar Kulit Kepala — All Rights Reserved.
      </p>
    </div>
  );
}
