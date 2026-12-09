import { Level } from "../data/exercises";
import { ApiResponse } from "../types/api";
import { CatalogExercise, RawExercise } from "../types/catalog";
import { delay } from "../utils/delay";

// Sumber data: free-exercise-db (open source, public domain / Unlicense)
const BASE_URL =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main";
const DATA_URL = `${BASE_URL}/dist/exercises.json`;
const IMAGE_URL = `${BASE_URL}/exercises/`;

// ---------- Kamus terjemahan ----------
const levelMap: Record<RawExercise["level"], Level> = {
  beginner: "Pemula",
  intermediate: "Menengah",
  expert: "Lanjut",
};

const forceLabel: Record<string, string> = {
  push: "Dorong",
  pull: "Tarik",
  static: "Tahan",
};

const categoryLabel: Record<string, string> = {
  strength: "Kekuatan",
  plyometrics: "Pliometrik",
  stretching: "Peregangan",
  cardio: "Kardio",
};

const muscleLabel: Record<string, string> = {
  abdominals: "Perut",
  abductors: "Paha luar",
  adductors: "Paha dalam",
  biceps: "Biceps",
  calves: "Betis",
  chest: "Dada",
  forearms: "Lengan bawah",
  glutes: "Glutes",
  hamstrings: "Paha belakang",
  lats: "Lats",
  "lower back": "Punggung bawah",
  "middle back": "Punggung tengah",
  neck: "Leher",
  quadriceps: "Paha depan",
  shoulders: "Bahu",
  traps: "Trapezius",
  triceps: "Triceps",
};

// ===== 1. PROMISE BUATAN SENDIRI: resolve() saat sukses, reject() saat gagal =====
// fetch() adalah fungsi async bawaan (pre-built). Hasilnya diolah dengan .then().
export function fetchRawExercises(): Promise<RawExercise[]> {
  return new Promise((resolve, reject) => {
    fetch(DATA_URL)
      .then((response) => {
        if (response.ok) {
          resolve(response.json()); // berhasil -> kirim datanya
        } else {
          reject(`Server menjawab dengan status ${response.status}`); // gagal
        }
      })
      .catch(() => reject("Tidak bisa terhubung ke internet"));
  });
}

// ---------- Pengubah data mentah -> data aplikasi ----------
// Hanya latihan tanpa alat (calisthenics) dengan kategori kekuatan atau pliometrik.
const isCalisthenics = (raw: RawExercise): boolean =>
  raw.equipment === "body only" &&
  (raw.category === "strength" || raw.category === "plyometrics");

const toCatalogExercise = (raw: RawExercise): CatalogExercise => ({
  id: raw.id,
  name: raw.name,
  level: levelMap[raw.level] ?? "Pemula",
  category: categoryLabel[raw.category] ?? raw.category,
  force: raw.force ? (forceLabel[raw.force] ?? "-") : "-",
  muscles: [...raw.primaryMuscles, ...raw.secondaryMuscles].map(
    (m) => muscleLabel[m] ?? m,
  ),
  steps: raw.instructions.filter((s) => s.trim() !== ""),
  images: raw.images.map((path) => IMAGE_URL + path),
});

// Cache sederhana: file JSON cukup besar (sekitar 1 MB), jadi cukup diunduh sekali.
let cache: CatalogExercise[] | null = null;

// ===== 2. ASYNC FUNCTION BUATAN SENDIRI (memakai await) =====
export async function getCatalog(): Promise<ApiResponse<CatalogExercise[]>> {
  if (cache) {
    return { success: true, data: cache, message: "Diambil dari cache" };
  }

  try {
    await delay(300); // jeda kecil agar indikator loading sempat terlihat
    const raw = await fetchRawExercises(); // menunggu Promise di atas
    cache = raw.filter(isCalisthenics).map(toCatalogExercise);
    return {
      success: true,
      data: cache,
      message: `${cache.length} latihan berhasil dimuat`,
    };
  } catch (error) {
    // `error` berisi teks dari reject(), atau error lain (misalnya JSON rusak)
    const message =
      typeof error === "string" ? error : "Data dari server tidak bisa dibaca";
    return { success: false, data: [], message };
  }
}

// Mengambil satu latihan berdasarkan id (dipakai halaman detail)
export async function getCatalogItem(
  id: string,
): Promise<ApiResponse<CatalogExercise | null>> {
  const response = await getCatalog();
  if (!response.success) {
    return { success: false, data: null, message: response.message };
  }
  const item = response.data.find((e) => e.id === id) ?? null;
  return {
    success: item !== null,
    data: item,
    message: item ? "Latihan ditemukan" : "Latihan tidak ditemukan",
  };
}
