import { StyleSheet } from "react-native";
import { colors } from "./styles";

// Gaya khusus halaman Katalog (data dari API). Palet tetap 60-30-10.
export const catalogStyles = StyleSheet.create({
  // ---------- Pencarian & filter ----------
  search: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginTop: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    marginLeft: 8,
    fontSize: 15,
    color: colors.text,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.deep,
  },
  filterChipActive: { backgroundColor: colors.deep },
  filterText: { fontSize: 13, fontWeight: "700", color: colors.deep },
  filterTextActive: { color: "#fff" },

  // ---------- Baris daftar ----------
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    marginRight: 14,
  },

  // ---------- Loading & error ----------
  centerBox: {
    alignItems: "center",
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  centerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.deep,
    marginTop: 14,
    textAlign: "center",
  },
  centerText: {
    fontSize: 14,
    color: colors.muted,
    marginTop: 8,
    textAlign: "center",
    lineHeight: 21,
  },
  retryButton: {
    backgroundColor: colors.coral,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 22,
    marginTop: 20,
  },

  // ---------- Detail ----------
  imageCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    height: 260,
    overflow: "hidden",
  },
  image: { width: "100%", height: "100%" },
  frameBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 16,
  },
  dots: { flexDirection: "row", gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.line },
  dotActive: { backgroundColor: colors.coral },
  stepRow: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  stepNo: {
    width: 32,
    fontSize: 15,
    fontWeight: "800",
    color: colors.muted,
    fontVariant: ["tabular-nums"],
  },
  stepText: { flex: 1, fontSize: 15, lineHeight: 22, color: colors.text },
});
