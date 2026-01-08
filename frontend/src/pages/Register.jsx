// src/pages/Register.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../services/api";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("Semua kolom wajib diisi!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Konfirmasi password tidak cocok!");
      return;
    }

    try {
      await api.post("/register", { name, email, password });
      alert("Registrasi berhasil! Silakan login.");
      navigate("/login");
    } catch (err) {
      const message = err.response?.data?.message || "Registrasi gagal!";
      alert(message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center bg-gradient-to-r from-sky-100 to-blue-50 px-6">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center lg:text-left mb-10 lg:mb-0"
      >
        <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
          <img
            src="/sehatkulitkepala.png"
            alt="Logo Aplikasi"
            className="w-12 h-12 rounded-full shadow-md object-cover"
          />
          <h1 className="text-3xl md:text-4xl font-bold text-sky-700">
            Sistem Pakar Kulit Kepala
          </h1>
        </div>
        <p className="text-gray-700 max-w-md mx-auto lg:mx-0 mb-6">
          Daftarkan akun Anda untuk mulai menggunakan sistem pakar diagnosis
          kulit kepala.
        </p>
        <p className="text-sm text-gray-500">© 2025 Sistem Pakar Kulit Kepala</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex items-center justify-center"
      >
        <form
          onSubmit={handleRegister}
          className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Registrasi Pengguna
          </h2>
          <input
            className="w-full p-3 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-sky-500 focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Lengkap"
          />
          <input
            className="w-full p-3 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-sky-500 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            type="password"
            className="w-full p-3 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-sky-500 focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <input
            type="password"
            className="w-full p-3 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-sky-500 focus:outline-none"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Konfirmasi Password"
          />
          <button
            type="submit"
            className="w-full bg-sky-600 text-white p-3 rounded-lg hover:bg-sky-700 transition"
          >
            Daftar
          </button>
          <p className="text-sm text-center text-gray-600 mt-4">
            Sudah punya akun?{" "}
            <Link to="/login" className="text-sky-600 hover:underline">
              Login di sini
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
