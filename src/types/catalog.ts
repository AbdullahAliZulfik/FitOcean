import { Level } from "../data/exercises";

// ===== BENTUK DATA MENTAH dari API (free-exercise-db) =====
// Persis seperti isi file JSON di server. Perhatikan beberapa field bisa null.
export interface RawExercise {
  id: string;
  name: string;
  force: "push" | "pull" | "static" | null;
  level: "beginner" | "intermediate" | "expert";
  mechanic: "compound" | "isolation" | null;
  equipment: string | null;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  instructions: string[];
  category: string;
  images: string[]; // path relatif, belum berupa URL penuh
}

// ===== BENTUK DATA UNTUK APLIKASI =====
// Hasil rapikan dari RawExercise: berbahasa Indonesia, tidak ada null,
// dan gambar sudah berupa URL penuh.
export interface CatalogExercise {
  id: string;
  name: string;
  level: Level; // "Pemula" | "Menengah" | "Lanjut" (sama dengan data lokal)
  category: string;
  force: string; // "Dorong" | "Tarik" | "Tahan" | "-"
  muscles: string[];
  steps: string[];
  images: string[];
}
