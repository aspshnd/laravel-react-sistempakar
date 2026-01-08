// File: src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ProtectedRoute({ children, allowedRole }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const token = localStorage.getItem('token');
      const role = localStorage.getItem('role');

      console.log("🔍 Token ditemukan:", token);
      console.log("🔍 Role di localStorage:", role);

      if (!token) {
        console.log("🚫 Tidak ada token, redirect ke login");
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        // Set header Authorization
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Ambil data user dari backend
        const res = await api.get('/user');
        const currentUser = res.data.user || res.data;

        // Gunakan role dari localStorage kalau belum ada dari backend
        if (!currentUser.role && role) {
          currentUser.role = role;
        }

        setUser(currentUser);
      } catch (err) {
        console.error("❌ Gagal ambil user:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  // ===== Loading state =====
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600">Memverifikasi akses...</p>
        </div>
      </div>
    );
  }

  // ===== Belum login =====
  if (!user) {
    console.warn("🚫 Tidak ada user terautentikasi. Redirect ke /login");
    return <Navigate to="/login" replace />;
  }

  // ===== Cek role (akses halaman tertentu) =====
  if (allowedRole && user.role !== allowedRole) {
    console.warn(
      `🚫 Role tidak sesuai: dibutuhkan "${allowedRole}", tetapi user memiliki "${user.role}"`
    );
    // 👇 Ganti redirect ke tampilan debug dulu biar jelas
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-red-50">
        <h1 className="text-2xl font-bold text-red-600">Akses Ditolak</h1>
        <p className="text-gray-700 mt-2">
          Halaman ini hanya untuk <strong>{allowedRole}</strong>, tetapi Anda login sebagai{" "}
          <strong>{user.role}</strong>.
        </p>
        <a href="/" className="mt-4 text-blue-600 underline">
          Kembali ke Beranda
        </a>
      </div>
    );
  }

  // ===== Semua valid =====
  console.log("✅ Akses diizinkan ke:", window.location.pathname, "oleh user:", user);
  return children;
}
