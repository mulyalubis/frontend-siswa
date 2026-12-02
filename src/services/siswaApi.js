
const API_URL = "http://localhost:5000/api/siswa";

// Mengambil seluruh data siswa
export const getAllSiswa = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Gagal mengambil data siswa");
  }

  return response.json();
};

// Menambahkan siswa
export const createSiswa = async (data) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Gagal menambahkan siswa");
  }

  return result;
};

// Mengubah data siswa
export const updateSiswa = async (kode_siswa, data) => {
  const response = await fetch(
    `${API_URL}/${encodeURIComponent(kode_siswa)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Gagal memperbarui siswa");
  }

  return result;
};

// Menghapus siswa
export const deleteSiswa = async (kode_siswa) => {
  const response = await fetch(
    `${API_URL}/${encodeURIComponent(kode_siswa)}`,
    {
      method: "DELETE",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Gagal menghapus siswa");
  }

  return result;
};
