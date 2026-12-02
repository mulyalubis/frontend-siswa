
import { Users, BookOpen } from "lucide-react";

function SummaryCards({ totalSiswa, totalJurusan }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5">
        <div className="rounded-lg bg-indigo-100 p-3">
          <Users className="text-indigo-600" size={24} />
        </div>

        <div>
          <p className="text-sm text-gray-500">Total Siswa</p>
          <h2 className="text-2xl font-bold text-gray-900">
            {totalSiswa}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5">
        <div className="rounded-lg bg-emerald-100 p-3">
          <BookOpen className="text-emerald-600" size={24} />
        </div>

        <div>
          <p className="text-sm text-gray-500">Total Jurusan</p>
          <h2 className="text-2xl font-bold text-gray-900">
            {totalJurusan}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default SummaryCards;
