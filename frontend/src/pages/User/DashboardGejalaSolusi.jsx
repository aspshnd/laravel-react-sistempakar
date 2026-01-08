import React, { useState } from "react";

export default function DashboardGejalaSolusi() {
  // Data lokal (tanpa database)
  const penyakitList = [
    {
      id: 1,
      nama: "Ketombe (Dandruff)",
      gambar: "/image/ketombe.jpeg", // tambahkan path gambar
      solusi: "Gunakan sampo anti-ketombe, hindari menggaruk kulit kepala berlebihan, dan jaga kebersihan rambut.",
      gejala: [
        { nama: "Kulit kepala gatal" },
        { nama: "Serpihan putih di rambut dan bahu" },
        { nama: "Kulit kepala terasa kering" },
      ],
    },
    {
      id: 2,
      nama: "Dermatitis Seboroik",
      gambar: "/image/DermatisSoboroik.jpeg",
      solusi: "Cuci rambut dengan sampo antijamur ringan, hindari stres, dan gunakan pelembap jika kulit kering.",
      gejala: [
        { nama: "Kulit kepala gatal" },
        { nama: "Kulit kepala merah dan berminyak" },
        { nama: "Serpihan kuning atau putih berminyak" },
      ],
    },
    {
      id: 3,
      nama: "Psoriasis Kulit Kepala",
      gambar: "/image/Psoriosis.jpeg",
      solusi: "Gunakan sampo khusus psoriasis, hindari menggaruk, dan konsultasikan ke dokter kulit untuk perawatan medis.",
      gejala: [
        { nama: "Kulit kepala merah dan bersisik" },
        { nama: "Kulit kepala terasa nyeri" },
        { nama: "Serpihan putih tebal"},
      ],
    },
    {
      id: 4,
      nama: "Tinea Capitis (Infeksi Jamur)",
      gambar: "/image/Tinea.jpeg",
      solusi: "Gunakan obat antijamur sesuai anjuran dokter, hindari berbagi sisir atau topi, dan jaga kebersihan rambut.",
      gejala: [
        { nama: "Kulit kepala gatal" },
        { nama: "Muncul ruam kemerahan berbentuk lingkaran" },
        { nama: "Rambut rontok di area terinfeksi" },
      ],
    },
    {
      id: 5,
      nama: "Folikulitis Kulit Kepala",
      gambar: "/image/Folikukitus.jpeg",
      solusi: "Hindari menyentuh atau menggaruk kulit kepala, gunakan sampo antibakteri, dan kompres hangat pada area terinfeksi.",
      gejala: [
        { nama: "Kulit kepala terasa berminyak" },
        { nama: "Muncul benjolan merah atau nanah" },
        { nama: "Kulit kepala terasa nyeri saat disentuh" },
      ],
    },
  ];

  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-2xl font-bold mb-6 text-center text-sky-700">
        Dashboard Gejala & Solusi Penyakit Kulit Kepala
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Daftar penyakit */}
        <div className="bg-white rounded-2xl shadow p-4">
          <h3 className="text-lg font-semibold mb-3">🦠 Daftar Penyakit</h3>
          <ul className="divide-y divide-gray-200">
            {penyakitList.map((p) => (
              <li
                key={p.id}
                className={`p-3 cursor-pointer rounded-lg hover:bg-sky-50 transition ${
                  selected?.id === p.id ? "bg-sky-100" : ""
                }`}
                onClick={() => setSelected(p)}
              >
                {p.nama}
              </li>
            ))}
          </ul>
        </div>

        {/* Detail penyakit */}
        <div className="bg-white rounded-2xl shadow p-4">
          {selected ? (
            <>
              {/* Gambar penyakit */}
              {selected.gambar && (
                <img
                  src={selected.gambar}
                  alt={selected.nama}
                  className="w-full h-48 object-cover rounded-2xl mb-4"
                />
              )}

              <h3 className="text-xl font-bold text-sky-700 mb-2">
                {selected.nama}
              </h3>
              <p className="text-gray-700 mb-4">
                💡 <strong>Solusi:</strong> {selected.solusi}
              </p>

              {/* <h4 className="text-md font-semibold mb-2">🧠 Gejala Terkait:</h4>
              <ul className="list-disc pl-5 text-gray-600">
                {selected.gejala.map((g, index) => (
                  <li key={index}>
                    {g.kode} - {g.nama}{" "}
                    <span className="text-sm text-gray-400">
                      
                    </span>
                  </li>
                ))}
              </ul> */}
            </>
          ) : (
            <p className="text-gray-500 text-center">
              Klik salah satu penyakit untuk melihat detail gejala dan solusi.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
