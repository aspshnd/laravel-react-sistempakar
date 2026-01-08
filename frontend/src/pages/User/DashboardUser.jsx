// src/pages/DashboardUser.jsx
import { useEffect, useState } from 'react';
import api from '../../services/api';
import {
  Home,
  Menu,
  HelpCircle,
  FileText,
  Heart,
  Calendar,
  Layers,
  Info,
  ChevronDown
} from 'lucide-react';

export default function DashboardUser() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [openMenus, setOpenMenus] = useState(['dashboard']);
  const [diagnoses, setDiagnoses] = useState([]);

  useEffect(() => {
    let ignore = false;
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/';
      return;
    }

    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    api.get('/user')
      .then(res => {
        if (!ignore) setUser(res.data.user || res.data);
      })
      .catch(() => {
        localStorage.clear();
        window.location.href = '/';
      });

    api.get('/diagnosis/user')
      .then(res => setDiagnoses(res.data))
      .catch(err => {
        console.error("ERROR DIAGNOSIS:", err.response);
      });

    return () => { ignore = true; };
  }, []);

  /* ===================== STATISTIK ===================== */
  const totalDiagnosis = diagnoses.length;

  const lastDiagnosis =
    diagnoses.length > 0
      ? [...diagnoses].sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        )[0]
      : null;

  const getLastConsultation = () => {
    if (!lastDiagnosis) return "-";
    const last = new Date(lastDiagnosis.created_at);
    const now = new Date();
    const diff = Math.floor((now - last) / (1000 * 60 * 60 * 24));
    if (diff === 0) return "Hari ini";
    if (diff === 1) return "1 hari lalu";
    return `${diff} hari lalu`;
  };

  const getHealthStatus = () => {
    if (!lastDiagnosis) return "Belum Ada";
    const penyakit = lastDiagnosis.penyakit.toLowerCase();
    if (penyakit.includes("normal")) return "Normal";
    if (penyakit.includes("ringan")) return "Perlu Perhatian";
    return "Perlu Penanganan";
  };
  /* ==================================================== */

  const toggleMenu = (menuId) => {
    setOpenMenus(prev =>
      prev.includes(menuId)
        ? prev.filter(id => id !== menuId)
        : [...prev, menuId]
    );
    setActiveMenu(menuId);
  };

  const menuItems = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: Home,
      children: [{ title: 'Dashboard Utama', href: '/dashboard-user' }]
    },
    {
      id: "gejala-solusi",
      title: "Gejala & Solusi",
      icon: Layers,
      children: [{ title: "Lihat Gejala & Solusi", href: "/dashboard-gejala-solusi-user" }],
    },
    {
      id: 'konsultasi',
      title: 'Konsultasi Gejala',
      icon: Heart,
      children: [{ title: 'Mulai Diagnosis', href: '/dashboard-konsultasi' }]
    },
    {
      id: 'riwayat',
      title: 'Riwayat Diagnosis',
      icon: FileText,
      children: [{ title: 'Lihat Riwayat', href: '/dashboard-diagnosis' }]
    },
    {
      id: 'instruction',
      title: 'Panduan Penggunaan',
      icon: HelpCircle,
      children: [{ title: 'Cara Menggunakan', href: '/dashboard-instructions' }]
    },
    {
      id: 'about',
      title: 'Tentang Aplikasi',
      icon: Info,
      children: [{ title: 'Developer', href: '/dashboard-developer-user' }]
    }
  ];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-sky-100 via-blue-50 to-white">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-64" : "w-16"} bg-gradient-to-b from-sky-700 to-sky-600 text-white flex flex-col shadow-lg`}>
        <div className="p-4 border-b border-sky-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-white rounded flex items-center justify-center">
                <img src="/sehatkulitkepala.png" alt="Logo" />
              </div>
              {sidebarOpen && <span className="font-bold text-lg">KepaSehat</span>}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hover:bg-sky-600 p-1 rounded">
              <Menu size={20} />
            </button>
          </div>
        </div>

        <nav className="flex-1 px-2 py-4">
          {menuItems.map(item => (
            <div key={item.id}>
              <button
                onClick={() => toggleMenu(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-sky-600 ${
                  activeMenu === item.id ? "bg-sky-600" : ""
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon size={20} />
                  {sidebarOpen && <span>{item.title}</span>}
                </div>
                {sidebarOpen && <ChevronDown size={16} />}
              </button>

              {sidebarOpen && openMenus.includes(item.id) && (
                <div className="ml-6 mt-2 space-y-1">
                  {item.children.map((child, i) => (
                    <a
                      key={i}
                      href={child.href}
                      className="block text-sm p-2 rounded hover:bg-sky-600"
                    >
                      {child.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen">
        <main className="flex-1 overflow-auto p-6">
          <h1 className="text-3xl font-bold text-sky-800 mb-2">
            Dashboard Pengguna
          </h1>
          <p className="text-gray-600 mb-8">
            Selamat datang, <strong>{user?.name || "User"}</strong>!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Stat title="Total Diagnosis Saya" value={totalDiagnosis} icon={FileText} />
            <Stat title="Konsultasi Terakhir" value={getLastConsultation()} icon={Calendar} />
            <Stat title="Status Kesehatan" value={getHealthStatus()} icon={Heart} />
          </div>

          <div className="bg-white/80 rounded-xl p-6 shadow border">
            <h3 className="text-lg font-semibold mb-4 text-sky-800">Informasi Terbaru</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>🧴 Fitur diagnosis otomatis telah ditingkatkan.</li>
              <li>💆‍♀️ 5 gejala baru ditambahkan.</li>
              <li>🧠 Simpan hasil diagnosis di menu Riwayat.</li>
            </ul>
          </div>
        </main>

        {/* FOOTER (DITAMBAHKAN) */}
        <footer className="bg-white border-t border-sky-100 px-6 py-4 flex-shrink-0">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div className="flex space-x-4">
              <a href="#" className="hover:text-sky-700">Bantuan</a>
              <a href="#" className="hover:text-sky-700">Lisensi</a>
            </div>
            <div className="flex items-center space-x-1">
              <span>2025, dibuat dengan</span>
              <Heart size={14} className="text-red-500" />
              <span>untuk kesehatan kulit kepala</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

/* Komponen Statistik */
function Stat({ title, value, icon: Icon }) {
  return (
    <div className="bg-white/80 p-6 rounded-xl shadow border flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-600">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <Icon size={28} className="text-sky-600" />
    </div>
  );
}
