// ===== TYPE =====
export type Category = "push" | "pull" | "legs" | "core" | "skills";
export type Level = "Pemula" | "Menengah" | "Lanjut";

export interface Exercise {
  readonly id: string;
  name: string;
  category: Category;
  muscles: string[];
  sets: number;
  reps: number; // untuk latihan tahan (plank, L-sit) dianggap detik
  level: Level;
  isHold?: boolean; // opsional: true jika reps = durasi (detik)
}

// ===== ARRAY OF OBJECTS =====
export const exercises: Exercise[] = [
  {
    id: "1",
    name: "Push Up",
    category: "push",
    muscles: ["Dada", "Triceps", "Bahu"],
    sets: 4,
    reps: 15,
    level: "Pemula",
  },
  {
    id: "2",
    name: "Pike Push Up",
    category: "push",
    muscles: ["Bahu", "Triceps"],
    sets: 3,
    reps: 10,
    level: "Menengah",
  },
  {
    id: "3",
    name: "Dips",
    category: "push",
    muscles: ["Dada", "Triceps"],
    sets: 3,
    reps: 12,
    level: "Menengah",
  },
  {
    id: "4",
    name: "Pull Up",
    category: "pull",
    muscles: ["Punggung", "Biceps"],
    sets: 4,
    reps: 8,
    level: "Menengah",
  },
  {
    id: "5",
    name: "Australian Row",
    category: "pull",
    muscles: ["Punggung", "Biceps"],
    sets: 3,
    reps: 12,
    level: "Pemula",
  },
  {
    id: "6",
    name: "Bodyweight Squat",
    category: "legs",
    muscles: ["Paha", "Glutes"],
    sets: 4,
    reps: 20,
    level: "Pemula",
  },
  {
    id: "7",
    name: "Pistol Squat",
    category: "legs",
    muscles: ["Paha", "Glutes", "Core"],
    sets: 3,
    reps: 5,
    level: "Lanjut",
  },
  {
    id: "8",
    name: "Plank",
    category: "core",
    muscles: ["Core", "Bahu"],
    sets: 3,
    reps: 45,
    level: "Pemula",
    isHold: true,
  },
  {
    id: "9",
    name: "Hanging Leg Raise",
    category: "core",
    muscles: ["Perut Bawah", "Pinggul"],
    sets: 3,
    reps: 10,
    level: "Menengah",
  },
  {
    id: "10",
    name: "L-Sit Hold",
    category: "skills",
    muscles: ["Core", "Triceps"],
    sets: 4,
    reps: 15,
    level: "Lanjut",
    isHold: true,
  },
  {
    id: "11",
    name: "Muscle Up",
    category: "skills",
    muscles: ["Punggung", "Dada", "Triceps"],
    sets: 3,
    reps: 3,
    level: "Lanjut",
  },
];

// Rencana latihan hari ini (berisi id dari array di atas)
export const todayPlanIds: string[] = ["1", "4", "6", "8", "9"];

export const categoryLabel: Record<Category, string> = {
  push: "Push",
  pull: "Pull",
  legs: "Legs",
  core: "Core",
  skills: "Skills",
};

export const categoryIcon: Record<Category, string> = {
  push: "fitness",
  pull: "barbell",
  legs: "walk",
  core: "body",
  skills: "flame",
};

// Lama istirahat antar set (detik), dipakai timer di workout & estimasi di detail
export const REST_SECONDS = 60;

// Level -> jumlah batang pada LevelMeter (1 sampai 3)
export const levelRank: Record<Level, number> = {
  Pemula: 1,
  Menengah: 2,
  Lanjut: 3,
};

// ===== CUSTOM FUNCTIONS =====
// Dipakai halaman detail: cari 1 latihan berdasarkan id dari URL
export const getExerciseById = (id?: string): Exercise | undefined =>
  exercises.find((e) => e.id === id);

export const filterByCategory = (
  list: Exercise[],
  category: Category | "all",
): Exercise[] => {
  if (category === "all") return list;
  return list.filter((item) => item.category === category);
};

export const getPlan = (): Exercise[] =>
  todayPlanIds
    .map((id) => exercises.find((e) => e.id === id))
    .filter((e): e is Exercise => e !== undefined);

export const formatTarget = (item: Exercise): string =>
  `${item.sets} set x ${item.reps}${item.isHold ? " detik" : " reps"}`;

// ===== LOOP PRIMITIF =====
export const getTotalSets = (list: Exercise[]): number => {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total += list[i].sets;
  }
  return total;
};

// Menghitung jumlah latihan untuk tiap otot (for...of)
export const getMuscleSummary = (list: Exercise[]): Record<string, number> => {
  const summary: Record<string, number> = {};
  for (const item of list) {
    for (const muscle of item.muscles) {
      summary[muscle] = (summary[muscle] ?? 0) + 1;
    }
  }
  return summary;
};
