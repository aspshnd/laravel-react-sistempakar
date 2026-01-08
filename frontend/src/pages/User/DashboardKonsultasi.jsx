import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { Heart, Check, ChevronRight } from "lucide-react";

export default function DashboardKonsultasi() {
  const [gejalas, setGejalas] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    api
      .get("/gejalas")
      .then((res) => setGejalas(res.data))
      .catch(() => alert("Gagal mengambil data gejala"));
  }, [navigate]);

  const toggleGejala = (id) => {
    const exists = selected.find((g) => g.id === id);

    if (exists) {
      setSelected(selected.filter((g) => g.id !== id));
    } else {
      setSelected([...selected, { id, cf_user: 0.6 }]); // default "Kemungkinan besar"
    }
  };

  const updateCF = (id, cf) => {
    setSelected(
      selected.map((g) =>
        g.id === id ? { ...g, cf_user: parseFloat(cf) } : g
      )
    );
  };

  const handleSubmit = () => {
    if (selected.length === 0) {
      alert("Pilih minimal 1 gejala!");
      return;
    }

    setLoading(true);
    api
      .post("/diagnosis/store", { gejala: selected })
      .then((res) => {
        alert(
          res.data.message +
            " Silakan buka halaman Diagnosis untuk melihat hasil."
        );
        setSelected([]);
      })
      .catch((err) => {
        console.error(err);
        alert("Gagal menyimpan hasil diagnosis");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-sky-100 via-blue-50 to-white">
      <div className="mb-4 flex items-center text-sm text-sky-700 space-x-2">
        <Heart size={16} />
        <ChevronRight size={14} />
        <span>Konsultasi Gejala</span>
      </div>

      <h1 className="text-2xl font-bold text-sky-800 mb-4">
        Pilih Gejala yang Anda Rasakan
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {gejalas.map((g) => {
          const isSelected = selected.find((s) => s.id === g.id);

          return (
            <div
              key={g.id}
              className={`border rounded-lg p-4 ${
                isSelected ? "bg-sky-200 border-sky-400" : "bg-white"
              }`}
            >
              <button
                onClick={() => toggleGejala(g.id)}
                className="w-full flex justify-between items-center"
              >
                <span>{g.nama}</span>
                {isSelected && <Check className="text-green-600" />}
              </button>

              {isSelected && (
                <select
                  value={isSelected.cf_user}
                  onChange={(e) => updateCF(g.id, e.target.value)}
                  className="mt-3 w-full border rounded px-2 py-1"
                >
                  <option value="0.2">Tidak tahu</option>
                  <option value="0.4">Kemungkinan</option>
                  <option value="0.6">Kemungkinan besar</option>
                  <option value="0.8">Hampir pasti</option>
                  <option value="1">Pasti</option>
                </select>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-sky-600 text-white px-6 py-3 rounded-lg hover:bg-sky-700 transition"
      >
        {loading ? "Menyimpan..." : "Proses Diagnosis"}
      </button>
    </div>
  );
}
