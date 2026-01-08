import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LayoutAdmin from "../../layouts/LayoutAdmin";
import api from "../../services/api";
import { Plus, Edit, Trash2, X } from "lucide-react";

export default function DashboardSolusi() {
  const [solusiList, setSolusiList] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ penyakit: "", solusi: "" });
  const [confirmDelete, setConfirmDelete] = useState({ open: false, id: null });

  // Ambil data dari backend saat render pertama
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get("/solusis");
      if (Array.isArray(res.data)) setSolusiList(res.data);
      else setSolusiList([]);
    } catch (err) {
      console.error(err);
    }
  };

  const openAddModal = () => {
    setEditItem(null);
    setFormData({ penyakit: "", solusi: "" });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditItem(item);
    setFormData({ penyakit: item.penyakit, solusi: item.solusi });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) {
        const res = await api.put(`/solusis/${editItem.id}`, formData);
        setSolusiList((prev) =>
          prev.map((s) => (s.id === editItem.id ? res.data : s))
        );
      } else {
        const res = await api.post("/solusis", formData);
        setSolusiList((prev) => [...prev, res.data]);
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data. Pastikan semua field diisi dengan benar.");
    }
  };

  const handleDelete = (id) => setConfirmDelete({ open: true, id });

  const confirmDeleteItem = async () => {
    try {
      await api.delete(`/solusis/${confirmDelete.id}`);
      setSolusiList((prev) => prev.filter((s) => s.id !== confirmDelete.id));
      setConfirmDelete({ open: false, id: null });
    } catch (err) {
      console.error(err);
    }
  };

  const cancelDelete = () => setConfirmDelete({ open: false, id: null });

  return (
      <div className="p-6 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-sky-700">Data Solusi</h1>
          <button
            onClick={openAddModal}
            className="flex items-center px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
          >
            <Plus size={16} className="mr-2" /> Tambah Solusi
          </button>
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white shadow rounded-xl p-4"
        >
          <table className="w-full table-auto text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-3 text-sm font-semibold text-gray-700">Penyakit</th>
                <th className="p-3 text-sm font-semibold text-gray-700">Solusi / Penanganan</th>
                <th className="p-3 text-sm font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(solusiList) && solusiList.length > 0 ? (
                solusiList.map((s) => (
                  <tr key={s.id} className="border-b border-gray-100">
                    <td className="p-3">{s.penyakit}</td>
                    <td className="p-3">{s.solusi}</td>
                    <td className="p-3 flex space-x-2">
                      <button
                        onClick={() => openEditModal(s)}
                        className="flex items-center px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
                      >
                        <Edit size={16} className="mr-1" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="flex items-center px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                      >
                        <Trash2 size={16} className="mr-1" /> Hapus
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="p-3 text-center text-gray-500">
                    Tidak ada data.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </motion.div>

        {/* Modal Tambah/Edit */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
              <h2 className="text-xl font-bold mb-4">
                {editItem ? "Edit Solusi" : "Tambah Solusi"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-1">Penyakit</label>
                  <input
                    type="text"
                    value={formData.penyakit}
                    onChange={(e) =>
                      setFormData({ ...formData, penyakit: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Solusi / Penanganan</label>
                  <textarea
                    value={formData.solusi}
                    onChange={(e) =>
                      setFormData({ ...formData, solusi: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    rows={3}
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700 transition"
                >
                  {editItem ? "Simpan Perubahan" : "Tambah Solusi"}
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {/* Modal Konfirmasi Hapus */}
        {confirmDelete.open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm relative"
            >
              <h2 className="text-lg font-semibold mb-4">Konfirmasi Hapus</h2>
              <p className="mb-6">Apakah Anda yakin ingin menghapus data ini?</p>
              <div className="flex justify-end space-x-4">
                <button
                  onClick={cancelDelete}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Batal
                </button>
                <button
                  onClick={confirmDeleteItem}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Hapus
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
  );
}
