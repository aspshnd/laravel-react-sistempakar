// File: src/pages/admin/DashboardDeveloper.jsx
import { motion } from "framer-motion";
import { Code2, Github, Mail, Linkedin } from "lucide-react";
import LayoutAdmin from "../../layouts/LayoutAdmin";
import LayoutUser from "../../layouts/LayoutUser";

export default function DashboardDeveloper() {
  const developers = [
    {
      id: 1,
      name: "Muhammad Asep Suhanda",
      role: "Fullstack Developer",
      photo: "/profilasep.jpg",
      github: "https://github.com/asepshnda",
      linkedin: "https://linkedin.com/in/asepshnda",
      email: "asep@example.com",
    },
    {
      id: 2,
      name: "Fitri Ramdani",
      role: "Documentation & Reporting",
      photo: "/fitri.jpeg",
      github: "https://github.com/rizkyputra",
      linkedin: "https://linkedin.com/in/rizkyputra",
      email: "rizky@example.com",
    },
    {
      id: 3,
      name: "Yumarlin MZ, S.Kom.,M.Pd.,M.Kom.",
      role: "Dosen Pengampu",
      photo: "/bumarlin.jpeg",
      github: "https://github.com/ahmadfauzi",
      linkedin: "https://linkedin.com/in/ahmadfauzi",
      email: "ahmadfauzi@example.com",
    },
    {
      id: 4,
      name: "Veronica Cabodaflora Leto Da'silva",
      role: "Documentation & Reporting",
      photo: "/vero.jpeg",
      github: "https://github.com/sitirahma",
      linkedin: "https://linkedin.com/in/sitirahma",
      email: "siti@example.com",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Code2 className="w-6 h-6 text-sky-600" />
        <h1 className="text-2xl font-bold text-sky-700">Tim Pengembang</h1>
      </div>

      {/* Grid Developer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {/* Baris 2: Dosen Pengampu di tengah */}
        <div className="hidden lg:block" /> {/* Kolom kiri kosong */}
        <DeveloperCard dev={developers[2]} /> {/* Dosen */}
        <div className="hidden lg:block" /> {/* Kolom kanan kosong */}

        {/* Baris 1: Muhammad | Fitri | Veronica */}
        <DeveloperCard dev={developers[0]} />
        <DeveloperCard dev={developers[1]} />
        <DeveloperCard dev={developers[3]} />
      </motion.div>

      {/* Footer Note */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>💡 Halaman ini menampilkan profil tim pengembang Sistem Pakar KepaSehat.</p>
      </div>
    </div>
  );
}

// Komponen terpisah untuk card developer
function DeveloperCard({ dev }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center border border-sky-100"
    >
      <img
        src={dev.photo}
        alt={dev.name}
        className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-sky-200"
      />
      <h2 className="text-lg font-semibold text-sky-700">{dev.name}</h2>
      <p className="text-gray-600 mb-3">{dev.role}</p>

      <div className="flex space-x-4 text-sky-600">
        <a
          href={dev.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-sky-800"
        >
          <Github size={20} />
        </a>
        <a href={`mailto:${dev.email}`} className="hover:text-sky-800">
          <Mail size={20} />
        </a>
        <a
          href={dev.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-sky-800"
        >
          <Linkedin size={20} />
        </a>
      </div>
    </motion.div>
  );
}
