import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, styles } from "../constants/styles";

// Halaman "Catatan Latihan" memakai dua library Device Access dari modul:
//  - expo-location        -> mencatat lokasi tempat berlatih (GPS)
//  - expo-document-picker -> memilih file program latihan dari penyimpanan HP

// Custom function: 2048 -> "2.0 KB"
const formatSize = (bytes?: number): string => {
  if (bytes === undefined) return "-";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function Catatan() {
  const router = useRouter();

  // ----- State: lokasi -----
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null,
  );
  const [locLoading, setLocLoading] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);
  const [locBlocked, setLocBlocked] = useState(false); // ditolak permanen

  // ----- State: dokumen -----
  const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(
    null,
  );
  const [fileError, setFileError] = useState<string | null>(null);

  // ----- Fungsi: lokasi -----
  // Urutan wajib: minta izin dulu -> baru ambil posisi
  const getLocation = async () => {
    setLocLoading(true);
    setLocError(null);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        setLocBlocked(!permission.canAskAgain);
        setLocError("Izin lokasi ditolak.");
        return; // finally tetap dijalankan
      }
      setLocBlocked(false);
      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLocation(current);
    } catch {
      setLocError("Lokasi tidak bisa diambil. Pastikan GPS aktif.");
    } finally {
      setLocLoading(false);
    }
  };

  // ----- Fungsi: dokumen -----
  const pickFile = async () => {
    setFileError(null);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*", // semua jenis file
        copyToCacheDirectory: true,
      });
      if (result.canceled) return; // pengguna menutup pemilih file
      setFile(result.assets[0]);
    } catch {
      setFileError("File tidak bisa dipilih. Coba lagi.");
    }
  };

  // Kembali dengan aman: ada riwayat -> back(), tidak ada -> replace ke Home
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <Pressable
            onPress={goBack}
            accessibilityLabel="Kembali"
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.backButtonPressed,
            ]}
          >
            <Ionicons name="arrow-back" size={22} color={colors.deep} />
          </Pressable>
          <Text style={styles.eyebrow}>Catatan latihan</Text>
        </View>

        {/* ===== Bagian 1: Lokasi latihan (expo-location) ===== */}
        <Text style={styles.sectionTitle}>Lokasi latihan</Text>
        <View style={k.card}>
          {location ? (
            <>
              <View style={k.row}>
                <Text style={k.label}>Lintang</Text>
                <Text style={k.value}>
                  {location.coords.latitude.toFixed(5)}
                </Text>
              </View>
              <View style={k.row}>
                <Text style={k.label}>Bujur</Text>
                <Text style={k.value}>
                  {location.coords.longitude.toFixed(5)}
                </Text>
              </View>
              <View style={k.row}>
                <Text style={k.label}>Akurasi</Text>
                <Text style={k.value}>
                  {location.coords.accuracy !== null
                    ? `± ${Math.round(location.coords.accuracy)} m`
                    : "-"}
                </Text>
              </View>
              <View style={[k.row, { borderBottomWidth: 0 }]}>
                <Text style={k.label}>Dicatat pukul</Text>
                <Text style={k.value}>
                  {new Date(location.timestamp).toLocaleTimeString("id-ID")}
                </Text>
              </View>
            </>
          ) : (
            <Text style={k.empty}>Belum ada lokasi yang dicatat.</Text>
          )}
        </View>
        {locError && <Text style={k.errorText}>{locError}</Text>}

        {locBlocked ? (
          // Ditolak permanen: sistem tidak mau bertanya lagi, arahkan ke Pengaturan
          <Pressable
            onPress={() => Linking.openSettings()}
            style={({ pressed }) => [
              k.coralButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Buka Pengaturan</Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={getLocation}
            disabled={locLoading}
            style={({ pressed }) => [
              k.coralButton,
              locLoading && k.disabled,
              pressed && styles.buttonPressed,
            ]}
          >
            {locLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Catat lokasi sekarang</Text>
            )}
          </Pressable>
        )}

        {/* ===== Bagian 2: Dokumen program (expo-document-picker) ===== */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>
          Dokumen program
        </Text>
        <View style={k.card}>
          {file ? (
            <>
              <View style={k.row}>
                <Text style={k.label}>Nama</Text>
                <Text style={k.value} numberOfLines={2}>
                  {file.name}
                </Text>
              </View>
              <View style={k.row}>
                <Text style={k.label}>Ukuran</Text>
                <Text style={k.value}>{formatSize(file.size)}</Text>
              </View>
              <View style={[k.row, { borderBottomWidth: 0 }]}>
                <Text style={k.label}>Tipe</Text>
                <Text style={k.value}>{file.mimeType ?? "-"}</Text>
              </View>
            </>
          ) : (
            <Text style={k.empty}>Belum ada file yang dipilih.</Text>
          )}
        </View>
        {fileError && <Text style={k.errorText}>{fileError}</Text>}

        <Pressable
          onPress={pickFile}
          style={({ pressed }) => [
            k.ghostButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Ionicons name="document-attach" size={20} color={colors.deep} />
          <Text style={k.ghostText}>
            {file ? "Pilih file lain" : "Pilih file"}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

// ----- Gaya halaman: palet 60-30-10 (foam / navy / coral) -----
const k = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    gap: 16,
  },
  label: { fontSize: 14, color: colors.muted },
  value: {
    flex: 1,
    textAlign: "right",
    fontSize: 15,
    fontWeight: "700",
    color: colors.deep,
  },
  empty: { fontSize: 14, color: colors.muted, paddingVertical: 16 },
  errorText: {
    color: colors.coral,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 10,
  },
  coralButton: {
    backgroundColor: colors.coral,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 14,
  },
  disabled: { opacity: 0.6 },
  ghostButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    borderWidth: 1.5,
    borderColor: colors.deep,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 14,
  },
  ghostText: { color: colors.deep, fontSize: 15, fontWeight: "800" },
});
