// src/pages/Home.jsx
import { useCallback } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { Brain, Droplets, Search } from "lucide-react";

export default function Home() {
  const features = [
    { icon: Search, title: "Deteksi Gejala", desc: "Masukkan gejala yang kamu rasakan." },
    { icon: Brain, title: "Analisis Otomatis", desc: "Menggunakan metode Certainty Factor." },
    { icon: Droplets, title: "Rekomendasi Solusi", desc: "Saran perawatan sesuai hasil analisis." },
  ];

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Parallax hero
  const xParallax = useTransform(x, [0, window.innerWidth], [-15, 15]);
  const yParallax = useTransform(y, [0, window.innerHeight], [-15, 15]);

  const handleMouseMove = useCallback((e) => {
    x.set(e.clientX);
    y.set(e.clientY);
  }, [x, y]);

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden bg-gradient-to-r from-sky-100 to-blue-50"
      onMouseMove={handleMouseMove}
    >
      {/* Main Particles Background */}
      <Particles
        id="tsparticles-background"
        init={particlesInit}
        options={{
          background: { color: "transparent" },
          fpsLimit: 60,
          interactivity: { events: { onHover: { enable: false }, resize: true } },
          particles: {
            color: { value: "#38bdf8" },
            move: { direction: "none", enable: true, outModes: "bounce", speed: 0.5 },
            number: { density: { enable: true, area: 800 }, value: 60 },
            opacity: { value: 0.3 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 4 } },
          },
        }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center px-6 min-h-screen">
        {/* Hero Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left mb-10 lg:mb-0"
        >
          {/* Logo & Judul */}
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
            <img
              src="/sehatkulitkepala.png"
              alt="Logo Aplikasi"
              className="w-16 h-16 rounded-full shadow-md object-cover"
            />
            <h1 className="text-4xl font-bold text-sky-700 animate-pulse">
              Sistem Pakar Kulit Kepala
            </h1>
          </div>

          {/* Deskripsi */}
          <p className="text-gray-700 max-w-md mx-auto lg:mx-0 mb-6">
            Diagnosa cepat masalah kulit kepala berdasarkan gejala yang kamu alami. Dapatkan rekomendasi perawatan yang tepat dan akurat.
          </p>

          {/* Features Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6 max-w-xl mx-auto lg:mx-0">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                whileHover={{
                  scale: 1.08,
                  rotate: 1,
                  y: -5,
                  boxShadow: "0px 25px 50px rgba(0,0,0,0.2)"
                }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="relative bg-gradient-to-br from-white/80 to-white/50 p-8 rounded-3xl shadow-xl flex-1 flex flex-col items-center text-center cursor-pointer transition overflow-hidden"
              >
                <div className="relative z-10 bg-sky-600 text-white p-5 rounded-full mb-4">
                  <feature.icon size={32} />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2 relative z-10">{feature.title}</h3>
                <p className="text-gray-600 text-sm relative z-10">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Call-to-action */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto lg:mx-0">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition font-semibold shadow-md"
              >
                <Brain size={20} /> Login
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link
                to="/instructions"
                className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-sky-600 text-sky-700 rounded-lg hover:bg-sky-100 transition font-semibold shadow-md"
              >
                <Droplets size={20} /> Petunjuk
              </Link>
            </motion.div>
          </div>

          <p className="text-sm text-gray-500 mt-8">© 2025 Sistem Pakar Kulit Kepala</p>
        </motion.div>

        {/* Hero Illustration dengan mini particles */}
        <motion.div
          style={{ x: xParallax, y: yParallax }}
          className="flex-1 flex items-center justify-center relative"
        >
          {/* Overlay cahaya */}
          <motion.div
            className="absolute inset-0 rounded-xl bg-gradient-to-tr from-sky-50/30 via-blue-50/20 to-transparent pointer-events-none"
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Mini particles di sekitar hero */}
          <Particles
            id="tsparticles"
            init={particlesInit}
            options={{
                background: { color: "transparent" },
                fpsLimit: 60,
                interactivity: { events: { onHover: { enable: false }, resize: true } },
                particles: {
                color: { value: "#38bdf8" },
                move: { direction: "none", enable: true, outModes: "bounce", speed: 1 },
                number: { density: { enable: true, area: 1000 }, value: 1000 },
                opacity: { value: 0.2 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 3 } },
                },
            }}
          />

          <motion.img
            src="/Kepala.jpg"
            alt="Ilustrasi Diagnosis Kulit Kepala"
            className="w-full max-w-sm sm:max-w-md lg:max-w-md rounded-xl shadow-lg relative z-10 object-contain max-h-100"
            whileHover={{ scale: 1.05, rotate: [0, 1, -1, 0] }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
    </div>
  );
}
