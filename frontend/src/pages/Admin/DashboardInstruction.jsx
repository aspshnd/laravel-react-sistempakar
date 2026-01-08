// File: src/pages/admin/InstructionsAdmin.jsx
import { motion } from "framer-motion";
import { BookOpen, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function InstructionsAdmin() {
  const [instructions, setInstructions] = useState([]);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchInstructions = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/instruction", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setInstructions(response.data);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat data instruction dari backend. Pastikan login sebagai admin.");
      }
    };

    if (token) fetchInstructions();
  }, [token]);

  return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-6 h-6 text-sky-600" />
          <h1 className="text-2xl font-bold text-sky-700">
            Panduan Penggunaan Admin
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow p-6"
        >
          <p className="text-gray-700 mb-4">
            Halaman ini berisi panduan untuk <strong>Admin</strong> dalam mengelola data dan
            memantau aktivitas pengguna di sistem pakar diagnosis permasalahan kulit kepala.
          </p>

          <ol className="list-decimal list-inside space-y-4 text-gray-700">
            <li>
              <strong>Dashboard Utama:</strong> berisi ringkasan statistik seperti total pengguna,
              jenis gejala, kasus terdiagnosis, dan konsultasi hari ini.
            </li>
            <li>
              <strong>Data User:</strong> menampilkan daftar pengguna terdaftar, serta aktivitas
              diagnosis mereka. Admin dapat memantau atau menghapus akun bila diperlukan.
            </li>
            <li>
              <strong>Data Gejala dan Penyakit:</strong> gunakan menu ini untuk menambah, mengedit,
              atau menghapus data gejala dan penyakit. Pastikan data sesuai dengan kaidah medis.
            </li>
            <li>
              <strong>Aturan CF:</strong> kelola nilai certainty factor untuk hubungan antara
              gejala dan penyakit agar hasil diagnosis lebih akurat.
            </li>
            <li>
              <strong>Laporan Diagnosa:</strong> pantau hasil diagnosa pengguna untuk melihat tren
              atau pola masalah kulit kepala yang sering muncul.
            </li>
            <li>
              <strong>Logout:</strong> selalu lakukan logout setelah selesai menggunakan sistem
              untuk menjaga keamanan akun admin.
            </li>
          </ol>
          <div className="mt-8">
            <p className="text-sm text-gray-500">
              Catatan: Pastikan Anda tidak menghapus data penting tanpa konfirmasi.
            </p>
          </div>
        </motion.div>
    </div>
  );
}
