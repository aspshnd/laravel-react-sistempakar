import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Users,
  BookOpen,
  HelpCircle,
  Calendar,
  Heart,
  ShieldCheck,
  Layers,
  FileText,
  Info
} from 'lucide-react'; // Sesuaikan dengan ikon yang kamu pakai

const menuItems = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: Home,
    children: [{ title: 'Dashboard Utama', href: '/dashboard-admin' }]
  },
  {
    id: 'data user',
    title: 'Data User',
    icon: Users,
    children: [
      { title: 'Data User', href: '/dashboard-data-user' }]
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
    children: [
      { title: 'Instructions', href: '/dashboard-instruction' }]
  },
  {
    id: 'about',
    title: 'About',
    icon: Info,
    children: [
      { title: 'Developer', href: '/dashboard-developer' }
    ]
  }
];

export default function SidebarAdmin() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white h-screen shadow p-4">
      <h1 className="text-xl font-bold mb-6">KapaSehat</h1>
      <nav className="space-y-4">
        {menuItems.map((menu) => (
          <div key={menu.id}>
            <div className="flex items-center gap-2 font-semibold text-gray-700 mb-2">
              <menu.icon className="w-4 h-4" />
              {menu.title}
            </div>
            <div className="ml-5 space-y-1">
              {menu.children.map((child, index) => (
                <Link
                  key={index}
                  to={child.href}
                  className={`block px-2 py-1 rounded hover:bg-blue-100 ${
                    location.pathname === child.href
                      ? 'bg-blue-200 text-blue-800 font-medium'
                      : 'text-gray-600'
                  }`}
                >
                  {child.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
