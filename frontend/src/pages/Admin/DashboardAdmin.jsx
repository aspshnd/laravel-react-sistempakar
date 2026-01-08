// src/pages/DashboardGuru.jsx
import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  Menu,
  HelpCircle,
  User,
  Settings,
  ShieldCheck,
  LogOut,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Users,
  Calendar,
  Info,
  FileText,
  Heart
} from 'lucide-react';

export default function DashboardAdmin() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [openMenus, setOpenMenus] = useState(['dashboard']);

  const [statistik, setStatistik] = useState({
    total_user: 0,
    total_gejala: 0,
    total_diagnosis: 0,
    diagnosis_hari_ini: 0,
  });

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
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
      });
    
    api.get('/dashboard/admin/statistik')
      .then(res => {
        if (!ignore) setStatistik(res.data);
      })
      .catch(err => {
        console.error("Gagal mengambil statistik admin", err);
      });

    const handlePopState = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      ignore = true;
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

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
      children: [{ title: 'Dashboard Utama', href: '/dashboard-admin' }]
    },
    {
      id: 'data-user',
      title: 'Data User',
      icon: User,
      children: [{ title: 'Data User', href: '/dashboard-data-user' }]
    },
    {
      id: 'data-gejala',
      title: 'Data Gejala',
      icon: Heart, 
      children: [{ title: 'Kelola Gejala', href: '/dashboard-gejala' }]
    },
    {
      id: 'data-solusi',
      title: 'Data Penyakit & Solusi',
      icon: ShieldCheck,
      children: [{ title: 'Kelola Penyakit & Solusi', href: '/dashboard-solusi' }]
    },
    {
      id: 'instruction',
      title: 'Instructions',
      icon: HelpCircle,
      children: [{ title: 'Instructions', href: '/dashboard-instruction' }]
    },
    {
      id: 'about',
      title: 'About',
      icon: Info,
      children: [{ title: 'Developer', href: '/dashboard-developer' }]
    }
  ];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-sky-100 via-blue-50 to-white">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-16"} bg-gradient-to-b from-sky-700 to-sky-600 text-white flex flex-col shadow-lg`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-sky-500 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded bg-white flex items-center justify-center overflow-hidden">
                <img
                  src="/sehatkulitkepala.png"
                  alt="Logo KepaSehat"
                  className="w-full h-full object-contain"
                />
              </div>
              {sidebarOpen && (
                <span className="font-bold text-lg tracking-wide">KepaSehat</span>
              )}
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 hover:bg-sky-600 rounded transition"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          {menuItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => toggleMenu(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-lg hover:bg-sky-600 transition-colors ${
                  activeMenu === item.id ? "bg-sky-600" : ""
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon size={20} />
                  {sidebarOpen && <span>{item.title}</span>}
                </div>
                {sidebarOpen && (
                  <ChevronDown
                    size={16}
                    className={`transform transition-transform ${
                      openMenus.includes(item.id) ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>

              {sidebarOpen && openMenus.includes(item.id) && (
                <div className="ml-6 mt-2 space-y-1">
                  {item.children.map((child, index) => (
                    <a
                      key={index}
                      href={child.href}
                      className="block p-2 text-sm text-sky-100 hover:text-white hover:bg-sky-600 rounded transition"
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
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-sky-100 flex-shrink-0">
          <div className="flex items-center justify-between px-6 py-4">
            {/* User Profile */}
            <div className="ml-auto relative group">
              <button className="flex items-center space-x-3 p-2 hover:bg-sky-50 rounded-lg">
                <div className="w-8 h-8 bg-sky-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                {user && (
                  <div className="text-left">
                    <div className="text-sm text-gray-500">Halo,</div>
                    <div className="font-semibold text-sky-700">{user.name}</div>
                  </div>
                )}
                <ChevronDown size={16} className="text-gray-500" />
              </button>

              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-4 border-b border-sky-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-sky-600 rounded-full flex items-center justify-center">
                      <User size={18} className="text-white" />
                    </div>
                    {user && (
                      <div>
                        <div className="font-semibold text-sky-700">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="py-2">
                  <a href="#" className="flex items-center space-x-2 px-4 py-2 hover:bg-sky-50 text-gray-700">
                    <User size={16} /><span>Profil Saya</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 px-4 py-2 hover:bg-sky-50 text-gray-700">
                    <Settings size={16} /><span>Pengaturan</span>
                  </a>
                  <hr className="my-2 border-sky-100" />
                  <button onClick={handleLogout} className="flex items-center space-x-2 px-4 py-2 hover:bg-sky-50 w-full text-left text-red-600">
                    <LogOut size={16} /><span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Konten halaman scrollable */}
        <main className="flex-1 overflow-auto p-6">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center space-x-2 text-sm text-sky-700">
            <Home size={16} />
            <ChevronRight size={14} />
            <span>Dashboard</span>
          </div>

          {/* Judul */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-sky-800 mb-2">Dashboard Admin</h1>
            <p className="text-gray-600">
              Selamat datang kembali, <strong className="text-sky-700">{user?.name || "Admin"}</strong>!
            </p>
          </div>

          {/* Statistik Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { title: "Total Pengguna", value: statistik.total_user, color: "sky", icon: Users },
              { title: "Jenis Gejala", value: statistik.total_gejala, color: "blue", icon: BookOpen },
              { title: "Kasus Terdiagnosis", value: statistik.total_diagnosis, color: "orange", icon: FileText },
              { title: "Konsultasi Hari Ini", value: statistik.diagnosis_hari_ini, color: "purple", icon: Calendar },
            ].map((card, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-sky-100 hover:shadow-md transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{card.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  </div>
                  <div className={`w-12 h-12 bg-${card.color}-100 rounded-lg flex items-center justify-center`}>
                    <card.icon className={`text-${card.color}-600`} size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Aktivitas & Pengumuman */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white/80 rounded-xl border border-sky-100 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-sky-800 mb-4">Aktivitas Terbaru</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li>🧴 Pengguna baru melakukan diagnosis — <span className="text-gray-500">5 menit lalu</span></li>
                <li>💆‍♀️ Data gejala baru ditambahkan — <span className="text-gray-500">15 menit lalu</span></li>
                <li>🧠 Basis pengetahuan diperbarui — <span className="text-gray-500">1 jam lalu</span></li>
              </ul>
            </div>

            <div className="bg-white/80 rounded-xl border border-sky-100 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-sky-800 mb-4">Pengumuman</h3>
              <div className="space-y-3 text-sm">
                <div className="bg-sky-50 p-3 rounded-lg border-l-4 border-sky-400">
                  <p className="font-semibold text-sky-700">Pemeliharaan Sistem</p>
                  <p className="text-gray-600">Sistem akan diperbarui untuk menambahkan fitur analisis kulit kepala otomatis.</p>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-400">
                  <p className="font-semibold text-blue-700">Update Data Gejala</p>
                  <p className="text-gray-600">Tim ahli telah menambah 5 gejala baru terkait ketombe dan rambut rontok.</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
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
