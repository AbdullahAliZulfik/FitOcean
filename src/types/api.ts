// Pembungkus hasil dari service: berhasil atau tidak, datanya, dan pesannya.
// <T> artinya tipe data di dalamnya bisa diganti-ganti (generic).
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}
