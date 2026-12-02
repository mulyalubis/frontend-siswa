
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";

function StudentTable({
  siswa,
  search,
  setSearch,
  onAdd,
  onEdit,
  onDelete,
  onRefresh,
  loading,
}) {
  const formatTanggal = (tanggal) => {
    if (!tanggal) return "-";

    const date = new Date(tanggal);

    if (Number.isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-col gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Daftar Siswa
          </h2>
          <p className="text-sm text-gray-500">
            Kelola seluruh informasi data siswa.
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Tambah Siswa
        </button>
      </div>

      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode, nama, atau jurusan..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <button
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-225 text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-5 py-4">No</th>
              <th className="px-5 py-4">Kode Siswa</th>
              <th className="px-5 py-4">Nama Siswa</th>
              <th className="px-5 py-4">Alamat</th>
              <th className="px-5 py-4">Tanggal Lahir</th>
              <th className="px-5 py-4">Jurusan</th>
              <th className="px-5 py-4 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan="7" className="py-10 text-center text-gray-500">
                  Memuat data siswa...
                </td>
              </tr>
            ) : siswa.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-10 text-center text-gray-500">
                  Data siswa tidak ditemukan.
                </td>
              </tr>
            ) : (
              siswa.map((item, index) => (
                <tr
                  key={item.kode_siswa}
                  className="hover:bg-gray-50"
                >
                  <td className="px-5 py-4 text-gray-500">
                    {index + 1}
                  </td>

                  <td className="px-5 py-4 font-medium text-indigo-600">
                    {item.kode_siswa}
                  </td>

                  <td className="px-5 py-4 font-medium text-gray-900">
                    {item.nama_siswa}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {item.alamat_siswa}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {formatTanggal(item.tgl_lahir_siswa)}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
                      {item.jurusan_siswa}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onEdit(item)}
                        title="Edit siswa"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => onDelete(item.kode_siswa)}
                        title="Hapus siswa"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-gray-200 px-5 py-4">
        <p className="text-sm text-gray-500">
          Menampilkan {siswa.length} data siswa
        </p>
      </div>
    </section>
  );
}

export default StudentTable;
