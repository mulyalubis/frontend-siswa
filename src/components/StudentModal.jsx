
import { X } from "lucide-react";

function StudentModal({
  open,
  editMode,
  formData,
  onChange,
  onSubmit,
  onClose,
  saving,
  error,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {editMode ? "Edit Data Siswa" : "Tambah Siswa"}
            </h2>

            <p className="text-sm text-gray-500">
              Lengkapi informasi siswa di bawah ini.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 p-5">
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Kode siswa hanya ditampilkan ketika edit */}
          {editMode && (
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Kode Siswa
              </label>

              <input
                type="text"
                name="kode_siswa"
                value={formData.kode_siswa ?? ""}
                disabled
                className="w-full rounded-lg border border-gray-200 bg-gray-100 px-3 py-2.5 text-sm outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Nama Siswa
            </label>

            <input
              type="text"
              name="nama_siswa"
              value={formData.nama_siswa}
              onChange={onChange}
              required
              placeholder="Masukkan nama siswa"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Alamat Siswa
            </label>

            <textarea
              name="alamat_siswa"
              value={formData.alamat_siswa}
              onChange={onChange}
              required
              rows="3"
              placeholder="Masukkan alamat siswa"
              className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Tanggal Lahir
            </label>

            <input
              type="date"
              name="tgl_lahir_siswa"
              value={formData.tgl_lahir_siswa}
              onChange={onChange}
              required
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Jurusan
            </label>

            <input
              type="text"
              name="jurusan_siswa"
              value={formData.jurusan_siswa}
              onChange={onChange}
              required
              placeholder="Contoh: Rekayasa Perangkat Lunak"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving ? "Menyimpan..." : "Simpan Data"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentModal;
