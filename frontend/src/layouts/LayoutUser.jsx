// File: src/layouts/LayoutAdmin.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import {
  Menu,
  Search,
  User,
  ChevronDown,
  Settings,
  LogOut,
  Home,
  HelpCircle,
  Heart,
  FileText,
  Layers,
  ShieldCheck,
  Info,
} from "lucide-react";

export default function LayoutUser({ children }) {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openMenus, setOpenMenus] = useState([]);
  const [activeMenu, setActiveMenu] = useState(null);
  const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState("");

  // Ambil data user & proteksi halaman
  useEffect(() => {
    let ignore = false;
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/";
      return;
    }
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    api
      .get("/user")
      .then((res) => {
        if (!ignore) setUser(res.data.user || res.data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/";
      });

    const handlePopState = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      ignore = true;
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const toggleMenu = (menuId) => {
    setOpenMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId]
    );
    setActiveMenu(menuId);
  };

  const menuItems = [
    {
      id: "dashboard",
      title: "Dashboard",
      icon: Home,
      children: [{ title: "Dashboard Utama", href: "/dashboard-user" }],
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
      id: "about",
      title: "About",
      icon: Info,
      children: [{ title: "Developer", href: '/dashboard-developer-user' }],
    },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-white">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-16"
        } bg-gradient-to-b from-sky-700 to-sky-600 text-white flex flex-col transition-all duration-300 shadow-lg`}
      >
        {/* Logo Header */}
        <div className="p-4 border-b border-sky-500 flex items-center justify-between">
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
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-sky-100">
          <div className="flex items-center justify-between px-6 py-4">

            {/* User Profile */}
            <div className="ml-auto relative group">
              <button className="flex items-center space-x-3 p-2 hover:bg-sky-50 rounded-lg">
                <div className="w-8 h-8 bg-sky-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
                {user && sidebarOpen && (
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
                  <a
                    href="#"
                    className="flex items-center space-x-2 px-4 py-2 hover:bg-sky-50 text-gray-700"
                  >
                    <User size={16} />
                    <span>Profil Saya</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-2 px-4 py-2 hover:bg-sky-50 text-gray-700"
                  >
                    <Settings size={16} />
                    <span>Pengaturan</span>
                  </a>
                  <hr className="my-2 border-sky-100" />
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 hover:bg-sky-50 w-full text-left text-red-600"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Konten yang scrollable */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">{children}</main>

        {/* Footer tetap di bawah */}
        <footer className="bg-white border-t border-sky-100 px-6 py-4">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div className="flex space-x-4">
              <a href="#" className="hover:text-sky-700">
                Bantuan
              </a>
              <a href="#" className="hover:text-sky-700">
                Lisensi
              </a>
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
