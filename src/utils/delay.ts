// Fungsi bantu buatan sendiri: menunggu `ms` milidetik.
// Mengembalikan Promise yang di-resolve setelah waktu habis.
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
