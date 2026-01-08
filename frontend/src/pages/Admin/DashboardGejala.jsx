// File: src/pages/admin/DashboardGejala.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import LayoutAdmin from "../../layouts/LayoutAdmin";
import api from "../../services/api";
import { Plus, Edit, Trash2, X } from "lucide-react";

export default function DashboardGejala() {
  const [gejalaList, setGejalaList] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ nama: "" });
  const [confirmDelete, setConfirmDelete] = useState({ open: false, id: null });
  const [searchQuery, setSearchQuery] = useState("");


// Ambil data gejala saat pertama render
  useEffect(() => {
    fetchGejala();
  }, []);

  const fetchGejala = async () => {
    try {
      const res = await api.get("/gejalas");
      console.log("API Response:", res.data); // debug
      // Tangani data array langsung atau dibungkus { data: [...] }
      const dataArray = Array.isArray(res.data) ? res.data : res.data?.data;
      setGejalaList(dataArray || []);
    } catch (err) {
      console.error("Fetch Gejala Error:", err);
    }
  };

  const openAddModal = () => {
    setEditItem(null);
    setFormData({ nama: "" });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditItem(item);
    setFormData({ nama: item.nama });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) {
        const res = await api.put(`/gejalas/${editItem.id}`, formData);
        setGejalaList((prev) =>
          prev.map((g) => (g.id === editItem.id ? res.data : g))
        );
      } else {
        const res = await api.post("/gejalas", formData);
        setGejalaList((prev) => [...prev, res.data]);
      }
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data. Pastikan kode unik dan semua field diisi.");
    }
  };

  const handleDelete = (id) => setConfirmDelete({ open: true, id });

  const confirmDeleteItem = async () => {
    try {
      await api.delete(`/gejalas/${confirmDelete.id}`);
      setGejalaList((prev) => prev.filter((g) => g.id !== confirmDelete.id));
      setConfirmDelete({ open: false, id: null });
    } catch (err) {
      console.error(err);
    }
  };

  const cancelDelete = () => setConfirmDelete({ open: false, id: null });

  return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-sky-700">Data Gejala</h1>
          <button
            onClick={openAddModal}
            className="flex items-center px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition"
          >
            <Plus size={16} className="mr-2" /> Tambah Gejala
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white shadow rounded-xl p-4"
        >
          <table className="w-full table-auto text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-3 text-sm font-semibold text-gray-700">Nama Gejala</th>
                <th className="p-3 text-sm font-semibold text-gray-700">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(gejalaList) && gejalaList.length > 0 ? (
                gejalaList
                .filter((g) =>
                    g.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    g.kode.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((g) => (
                    <tr key={g.id} className="border-b border-gray-100">
                    <td className="p-3">{g.nama}</td>
                    <td className="p-3 flex space-x-2">
                        <button
                        onClick={() => openEditModal(g)}
                        className="flex items-center px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
                        >
                        <Edit size={16} className="mr-1" /> Edit
                        </button>
                        <button
                        onClick={() => handleDelete(g.id)}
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
                    Tidak ada data gejala.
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
                {editItem ? "Edit Gejala" : "Tambah Gejala"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-1">Kode</label>
                  <input
                    type="text"
                    value={formData.kode}
                    onChange={(e) =>
                      setFormData({ ...formData, kode: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Nama Gejala</label>
                  <input
                    type="text"
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700 transition"
                >
                  {editItem ? "Simpan Perubahan" : "Tambah Gejala"}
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
