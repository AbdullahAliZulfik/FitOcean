import { StyleSheet } from "react-native";

// ===== PALET 60 - 30 - 10 =====
// 60% dominan  : foam & putih  -> latar layar, kartu, baris daftar
// 30% sekunder : deep navy     -> hero, tab bar, judul, teks
// 10% aksen    : coral         -> hanya aksi & penanda aktif (tombol, set selesai, timer)
export const colors = {
  // 60%
  foam: "#F2F6F9",
  card: "#FFFFFF",
  pressed: "#E6EDF3",
  line: "#DCE6EE",
  // 30%
  deep: "#0A2540",
  deepSoft: "#12375D", // turunan navy (air pasang, track)
  onDeep: "#B9D0E4", // teks sekunder di atas navy
  text: "#10243A",
  muted: "#566A80",
  // 10%
  coral: "#FF6F59",
};

// ===== EXTERNAL STYLES =====
export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.foam },
  content: { padding: 20, paddingBottom: 40 },

  // ---------- Teks ----------
  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.6,
    color: colors.muted,
    textTransform: "uppercase",
  },
  eyebrowLight: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.6,
    color: colors.onDeep,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: colors.deep,
    letterSpacing: -0.8,
  },
  subtitle: { fontSize: 14, color: colors.muted, marginTop: 4 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.6,
    color: colors.muted,
    textTransform: "uppercase",
    marginTop: 28,
    marginBottom: 12,
  },

  // ---------- Hero (blok navy) ----------
  hero: {
    backgroundColor: colors.deep,
    borderRadius: 6,
    borderTopRightRadius: 44,
    padding: 24,
    overflow: "hidden",
  },
  heroRow: { flexDirection: "row", alignItems: "flex-end", marginTop: 6 },
  heroNumber: {
    fontSize: 88,
    fontWeight: "800",
    color: "#fff",
    lineHeight: 92,
    letterSpacing: -3,
    fontVariant: ["tabular-nums"],
  },
  heroUnit: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.onDeep,
    marginLeft: 10,
    marginBottom: 12,
    lineHeight: 20,
  },
  heroText: {
    fontSize: 14,
    color: colors.onDeep,
    marginTop: 8,
    lineHeight: 21,
  },
  // air pasang: lapisan navy lebih terang yang naik dari bawah
  tide: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.deepSoft,
  },

  // ---------- Tombol ----------
  button: {
    backgroundColor: colors.coral,
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 22,
  },
  buttonPressed: { transform: [{ scale: 0.97 }], opacity: 0.9 },
  buttonText: { color: colors.deep, fontSize: 15, fontWeight: "800" },
  buttonGhost: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.deep,
    justifyContent: "center",
  },
  buttonGhostText: { color: colors.deep },

  // ---------- Home: tile kategori ----------
  tile: {
    width: 116,
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.line,
    marginRight: 10,
  },
  tilePressed: { backgroundColor: colors.pressed },
  tileLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.deep,
    marginTop: 14,
  },
  tileCount: { fontSize: 12, color: colors.muted, marginTop: 2 },
  footnote: {
    fontSize: 11,
    color: colors.muted,
    textAlign: "center",
    marginTop: 32,
  },

  // ---------- Daftar latihan ----------
  tabsRow: { paddingHorizontal: 20, gap: 22 },
  tabText: { fontSize: 14, fontWeight: "700", color: colors.muted },
  tabTextActive: { color: colors.deep },
  tabUnderline: {
    height: 3,
    borderRadius: 2,
    marginTop: 6,
    backgroundColor: "transparent",
  },
  tabUnderlineActive: { backgroundColor: colors.coral },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowPressed: { backgroundColor: colors.card },
  rowIndex: {
    width: 38,
    fontSize: 15,
    fontWeight: "800",
    color: colors.muted,
    fontVariant: ["tabular-nums"],
  },
  rowBody: { flex: 1, paddingRight: 12 },
  rowName: { fontSize: 18, fontWeight: "800", color: colors.deep },
  rowMeta: { fontSize: 13, color: colors.muted, marginTop: 3 },
  rowTarget: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
    marginTop: 6,
  },
  rowRight: { alignItems: "flex-end", gap: 12 },

  // ---------- Detail latihan ----------
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: colors.deep,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonPressed: { backgroundColor: colors.pressed },
  detailName: {
    fontSize: 38,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -1,
    marginTop: 8,
    marginRight: 40,
  },
  heroIcon: { position: "absolute", right: -14, bottom: -18 },
  levelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 18,
  },
  levelText: { fontSize: 13, fontWeight: "700", color: colors.onDeep },
  statStrip: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    marginTop: 14,
  },
  statCell: { flex: 1, padding: 16 },
  statCellBorder: { borderLeftWidth: 1, borderLeftColor: colors.line },
  statNumber: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.deep,
    fontVariant: ["tabular-nums"],
    marginTop: 4,
  },
  stepperCard: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginTop: 14,
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
  },
  stepperValue: {
    fontSize: 40,
    fontWeight: "800",
    color: colors.deep,
    fontVariant: ["tabular-nums"],
  },
  stepBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  stepBtnPlus: { backgroundColor: colors.coral },
  stepBtnMinus: { borderWidth: 1.5, borderColor: colors.deep },
  stepHint: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 12,
    lineHeight: 19,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: colors.deep,
  },
  chipText: { fontSize: 13, fontWeight: "700", color: colors.deep },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },

  // ---------- Workout ----------
  workoutHero: { minHeight: 190, justifyContent: "flex-end" },
  exBlock: {
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginBottom: 12,
  },
  exBlockDone: { backgroundColor: colors.foam, borderStyle: "dashed" },
  exHeader: { flexDirection: "row", alignItems: "center" },
  exName: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.deep,
    flexShrink: 1,
  },
  exNameDone: { textDecorationLine: "line-through", color: colors.muted },
  exMeta: { fontSize: 13, color: colors.muted, marginTop: 3 },
  setRow: { flexDirection: "row", gap: 8, marginTop: 14 },
  setBox: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.card,
  },
  setBoxActive: { backgroundColor: colors.coral, borderColor: colors.coral },
  setBoxPressed: { transform: [{ scale: 0.92 }] },
  setBoxText: {
    fontSize: 15,
    fontWeight: "800",
    color: colors.muted,
    fontVariant: ["tabular-nums"],
  },

  // ---------- Panel timer istirahat ----------
  restPanel: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 12,
    backgroundColor: colors.deep,
    borderRadius: 18,
    padding: 16,
  },
  restTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  restTime: {
    fontSize: 46,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: -1,
    fontVariant: ["tabular-nums"],
  },
  restDone: { fontSize: 20, fontWeight: "800", color: colors.coral },
  restBarTrack: {
    height: 6,
    backgroundColor: colors.deepSoft,
    borderRadius: 3,
    overflow: "hidden",
    marginTop: 12,
  },
  restBarFill: { height: 6, backgroundColor: colors.coral, borderRadius: 3 },
  restActions: { flexDirection: "row", gap: 8 },
  restBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.onDeep,
  },
  restBtnText: { color: "#fff", fontWeight: "800", fontSize: 13 },
});
