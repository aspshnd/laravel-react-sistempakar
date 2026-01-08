import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { HeartPulse, Calendar } from "lucide-react";

export default function DashboardDiagnosis() {
    const [user, setUser] = useState(null);
  const [hasil, setHasil] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    setLoading(true);

    api.get('/user')
      .then(res => {
        if (!ignore) setUser(res.data.user || res.data);
      })
      .catch(() => {
        localStorage.clear();
        window.location.href = '/';
      });

    api
      .get("/diagnosis/result")
      .then((res) => setHasil(res.data))
      .catch(() => alert("Gagal mengambil hasil diagnosis"))
      .finally(() => setLoading(false));
  }, [navigate]);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-sky-100 via-blue-50 to-white">
      <h1 className="text-3xl font-bold text-sky-800 mb-6">
        🩺 Hasil Diagnosis Kulit Kepala 
      </h1>

      {loading ? (
        <p className="text-sky-700">Memuat hasil diagnosis...</p>
      ) : hasil.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">
          Belum ada hasil diagnosis
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hasil.map((h) => {
            const persentase = (h.nilai_cf * 100).toFixed(2);

            return (
              <div
                key={h.id}
                className="bg-white rounded-xl p-6 shadow-md border border-sky-100 hover:shadow-lg transition"
              >

                {/* Data Diri */}
                {user && (
                  <div className="mb-3">
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Data Diri
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Nama:</span> {user.name}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Email:</span> {user.email}
                    </p>
                  </div>
                )}

                {/* Gejala User */}
                {h.gejala_user && h.gejala_user.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Gejala yang dipilih:
                    </p>
                    <ul className="list-disc list-inside text-sm text-gray-600">
                      {h.gejala_user.map((g, idx) => (
                        <li key={idx}>{g}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-sky-700">
                    <HeartPulse size={20} />
                    <h2 className="text-lg font-semibold">
                      {h.penyakit}
                    </h2>
                  </div>
                  <span className="text-sm font-medium text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
                    {persentase}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-sky-100 rounded-full h-2 mb-4">
                  <div
                    className="bg-sky-500 h-2 rounded-full"
                    style={{ width: `${persentase}%` }}
                  />
                </div>

                {/* Foto Penyakit */}
                {h.foto_penyakit && (
                  <div className="relative w-full h-40 rounded-lg overflow-hidden mb-3">
                    <img
                      src={`/image/${h.foto_penyakit}`}
                      alt={h.penyakit}
                      className="object-cover w-full h-full rounded-lg"
                    />
                  </div>
                )}

                {/* Solusi */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-1">
                    Solusi:
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {h.solusi}
                  </p>
                </div>

                {/* Foto solusi */}
                <p className="text-sm font-semibold text-gray-700 mb-1">
                    Rekomendasi Produk Perawatan:
                </p>
                {h.foto_solusi && (
                  <div className="relative w-full h-60 rounded-lg overflow-hidden mb-3">
                    <img
                      src={`/image/${h.foto_solusi}`}
                      alt="Rekomendasi Produk"
                      className="object-cover w-full h-full rounded-lg"
                    />
                  </div>
                )}

                {/* Footer */}
                <div className="flex items-center text-xs text-gray-500 gap-1">
                  <Calendar size={14} />
                  {new Date(h.created_at).toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

