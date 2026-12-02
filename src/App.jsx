
import { useEffect, useState } from "react";

import Header from "./components/header";
import SummaryCards from "./components/SummaryCards";
import StudentTable from "./components/StudentTable";
import StudentModal from "./components/StudentModal";

import {
  getAllSiswa,
  createSiswa,
  updateSiswa,
  deleteSiswa,
} from "./services/siswaApi";

const initialForm = {
  kode_siswa: "",
  nama_siswa: "",
  alamat_siswa: "",
  tgl_lahir_siswa: "",
  jurusan_siswa: "",
};

function App() {
  const [siswa, setSiswa] = useState([]);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState(initialForm);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Mengambil data siswa dari backend
  const getSiswa = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getAllSiswa();
      setSiswa(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Memanggil data ketika halaman pertama kali dibuka
  useEffect(() => {
    getSiswa();
  }, []);

  // Membuka form tambah siswa
  const handleAdd = () => {
    setEditMode(false);
    setFormData(initialForm);
    setError("");
    setShowModal(true);
  };

  // Membuka form edit siswa
  const handleEdit = (data) => {
    setEditMode(true);

    setFormData({
      kode_siswa: data.kode_siswa,
      nama_siswa: data.nama_siswa,
      alamat_siswa: data.alamat_siswa,
      tgl_lahir_siswa: data.tgl_lahir_siswa
        ? String(data.tgl_lahir_siswa).slice(0, 10)
        : "",
      jurusan_siswa: data.jurusan_siswa,
    });

    setError("");
    setShowModal(true);
  };

  // Mengubah nilai input form
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Menyimpan data baru atau perubahan data
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      if (editMode) {
        await updateSiswa(formData.kode_siswa, formData);
        setSuccess("Data siswa berhasil diperbarui.");
      } else {
        await createSiswa(formData);
        setSuccess("Data siswa berhasil ditambahkan.");
      }

      setShowModal(false);
      setFormData(initialForm);

      await getSiswa();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Menghapus data siswa
  const handleDelete = async (kode_siswa) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus data siswa ini?"
    );

    if (!confirmDelete) return;

    setError("");
    setSuccess("");

    try {
      await deleteSiswa(kode_siswa);

      setSuccess("Data siswa berhasil dihapus.");

      await getSiswa();
    } catch (err) {
      setError(err.message);
    }
  };

  // Menutup modal
  const handleClose = () => {
    setShowModal(false);
    setError("");
  };

  // Mencari data berdasarkan kode, nama, dan jurusan
  const filteredSiswa = siswa.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      String(item.kode_siswa).toLowerCase().includes(keyword) ||
      String(item.nama_siswa).toLowerCase().includes(keyword) ||
      String(item.jurusan_siswa).toLowerCase().includes(keyword)
    );
  });

  // Menghitung jumlah jurusan yang berbeda
  const totalJurusan = new Set(
    siswa.map((item) => item.jurusan_siswa)
  ).size;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Data Siswa
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Kelola informasi dan data siswa dengan mudah.
          </p>
        </div>

        {success && (
          <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <span>{success}</span>

            <button
              onClick={() => setSuccess("")}
              className="font-medium"
            >
              Tutup
            </button>
          </div>
        )}

        {error && !showModal && (
          <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <span>{error}</span>

            <button
              onClick={() => setError("")}
              className="font-medium"
            >
              Tutup
            </button>
          </div>
        )}

        <SummaryCards
          totalSiswa={siswa.length}
          totalJurusan={totalJurusan}
        />

        <StudentTable
          siswa={filteredSiswa}
          search={search}
          setSearch={setSearch}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onRefresh={getSiswa}
          loading={loading}
        />
      </main>

      <StudentModal
        open={showModal}
        editMode={editMode}
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onClose={handleClose}
        saving={saving}
        error={error}
      />
    </div>
  );
}

export default App;
