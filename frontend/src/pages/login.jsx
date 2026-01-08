// src/pages/login.jsx
import { useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { Brain, Droplets } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Email dan password harus diisi!');
      return;
    }

    try {
      const res = await api.post('/login', { email, password });
      
      // 🧩 Tambahan: log hasil dari backend ke console
      console.log('Respon login dari server:', res.data);

      const { access_token, user } = res.data;

      if (!access_token) {
        alert('Token tidak ditemukan, login gagal!');
        return;
      }

      if (!user || !user.role) {
        alert('Role pengguna tidak ditemukan!');
        return;
      }

      // Simpan token & role
      localStorage.setItem('token', access_token);
      localStorage.setItem('role', user.role);

      // Set header Authorization
      api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

      // Arahkan user berdasarkan role
      navigate(user.role === 'admin' ? '/dashboard-admin' : '/dashboard-user');
    } catch (err) {
      // 🧩 Tambahan: log error detail ke console
      console.error('Error login:', err.response?.data || err.message);

      const message = err.response?.data?.message || 'Login gagal, periksa email dan password!';
      alert(message);
    }
  };

return (
    <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center bg-gradient-to-r from-sky-100 to-blue-50 px-6">
      {/* Bagian kiri - Info aplikasi */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center lg:text-left mb-10 lg:mb-0"
      >
        <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
          <img
              src="/sehatkulitkepala.png" // ubah sesuai nama file logo kamu
              alt="Logo Aplikasi"
              className="w-12 h-12 rounded-full shadow-md object-cover"
          />
          <h1 className="text-3xl md:text-4xl font-bold text-sky-700">
            Sistem Pakar Kulit Kepala
          </h1>
        </div>
        <p className="text-gray-700 max-w-md mx-auto lg:mx-0 mb-6">
          Aplikasi untuk mendiagnosis permasalahan pada kulit kepala.
          Dapatkan hasil analisis cepat dan akurat berdasarkan gejala yang kamu alami.
        </p>

        <p className="text-gray-700 max-w-md mx-auto lg:mx-0 mb-4">
            Baru pertama kali di sini? Yuk, lihat{" "}
          <Link to="/instructions" className="font-semibold text-sky-600 hover:underline">
            petunjuk penggunaan
          </Link>{" "}
            dulu!
        </p>

        <p className="text-sm text-gray-500">© 2025 Sistem Pakar Kulit Kepala</p>

      </motion.div>

      {/* Bagian kanan - Form Login */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex items-center justify-center"
      >
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Login
          </h2>
          <input
            className="w-full p-3 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-sky-500 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <input
            className="w-full p-3 mb-4 border border-gray-300 rounded focus:ring-2 focus:ring-sky-500 focus:outline-none"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button
            type="submit"
            className="w-full bg-sky-600 text-white p-3 rounded-lg hover:bg-sky-700 transition">
            Login
          </button>
          <p className="text-sm text-center text-gray-600 mt-4">
              Belum punya akun?{" "}
            <Link to="/register" className="font-semibold text-sky-600 hover:underline">
              Daftar di sini
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
