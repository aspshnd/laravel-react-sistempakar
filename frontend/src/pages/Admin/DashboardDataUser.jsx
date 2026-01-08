import { useEffect, useState } from "react";
import api from "../../services/api";

export default function DashboardDataUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  /* ================= FETCH USERS ================= */
  const fetchUsers = () => {
    setLoading(true);
    api.get("/dashboard/admin/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Gagal mengambil data user", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ================= CREATE / UPDATE ================= */
  const submitUser = () => {
    if (!form.name || !form.email || (!editId && !form.password)) {
      alert("Lengkapi data terlebih dahulu");
      return;
    }

    const request = editId
      ? api.put(`/dashboard/admin/users/${editId}`, {
          name: form.name,
          email: form.email,
          role: form.role,
        })
      : api.post("/dashboard/admin/users", form);

    request
      .then(() => {
        fetchUsers();
        closeModal();
      })
      .catch(err => {
        console.error("Gagal menyimpan user", err);
        alert("Gagal menyimpan user");
      });
  };

  /* ================= DELETE ================= */
    const deleteUser = async (id) => {
    if (!window.confirm("Yakin ingin menghapus user ini?")) return;

    try {
        await api.delete(`/dashboard/admin/users/${id}`);
        fetchUsers(); // refresh data
    } catch (error) {
        console.error("Gagal menghapus user", error.response || error);
        alert("Gagal menghapus user");
    }
    };

  /* ================= MODAL ================= */
  const openAddModal = () => {
    setEditId(null);
    setForm({ name: "", email: "", password: "", role: "user" });
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
  };

  if (loading) {
    return <p className="text-gray-500">Memuat data user...</p>;
  }

  return (
    <div className="space-y-6">
      {/* ===== HEADER ===== */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-sky-800">
          Data Pengguna
        </h1>

        <button
          onClick={openAddModal}
          className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
        >
          + Tambah User
        </button>
      </div>

      {/* ===== TABLE ===== */}
      <div className="bg-white rounded-xl shadow border overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-sky-50 text-sky-700">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">Nama</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Tanggal Daftar</th>
              <th className="p-3 text-left">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  Tidak ada data user
                </td>
              </tr>
            ) : (
              users.map((user, index) => (
                <tr key={user.id} className="border-t hover:bg-sky-50">
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3 font-medium">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs
                        ${user.role === "admin"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                        }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="p-3">
                    {new Date(user.created_at).toLocaleDateString("id-ID")}
                  </td>

                    <td className="p-3 flex gap-2">
                    <button
                        onClick={() => openEditModal(user)}
                        className="flex items-center px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => deleteUser(user.id)}
                        className="flex items-center px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    >
                        Hapus
                    </button>
                    </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ===== MODAL ===== */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-sky-700">
              {editId ? "Edit User" : "Tambah User"}
            </h2>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Nama"
                className="border rounded p-2 w-full"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />

              <input
                type="email"
                placeholder="Email"
                className="border rounded p-2 w-full"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />

              {!editId && (
                <input
                  type="password"
                  placeholder="Password"
                  className="border rounded p-2 w-full"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
              )}

              <select
                className="border rounded p-2 w-full"
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded bg-gray-200"
              >
                Batal
              </button>
              <button
                onClick={submitUser}
                className="px-4 py-2 rounded bg-sky-600 text-white hover:bg-sky-700"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
