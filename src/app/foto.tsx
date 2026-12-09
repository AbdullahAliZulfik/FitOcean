import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, styles } from "../constants/styles";

// Halaman "Foto Progres" memakai expo-camera (library Device Access dari modul).
// Alur: izin kamera -> tampilan kamera -> ambil foto -> pratinjau -> simpan ke daftar.
export default function Foto() {
  const router = useRouter();
  const cameraRef = useRef<CameraView>(null); // akses langsung ke komponen kamera

  // ----- State -----
  // permission: null = masih memuat, { granted: false } = belum/ditolak, { granted: true } = boleh
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [ready, setReady] = useState(false); // kamera sudah siap menerima perintah foto
  const [taking, setTaking] = useState(false); // sedang memproses foto (cegah tap ganda)
  const [preview, setPreview] = useState<string | null>(null); // foto yang baru diambil
  const [photos, setPhotos] = useState<string[]>([]); // foto yang sudah disimpan
  const [error, setError] = useState<string | null>(null);

  // ----- Fungsi -----
  // Kembali dengan aman: ada riwayat -> back(), tidak ada -> replace ke Home
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  // Fungsi async: menunggu kamera menghasilkan foto, lalu simpan alamat (uri)-nya
  const takePhoto = async () => {
    if (!cameraRef.current || !ready || taking) return;
    setTaking(true);
    setError(null);
    try {
      const picture = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });
      if (picture) setPreview(picture.uri);
    } catch {
      setError("Foto gagal diambil. Coba lagi.");
    } finally {
      setTaking(false); // selalu dijalankan, sukses maupun gagal
    }
  };

  const savePhoto = () => {
    if (preview) setPhotos([preview, ...photos]); // foto terbaru di depan
    setPreview(null);
  };

  const retake = () => setPreview(null);

  const flipCamera = () => {
    setReady(false); // kamera di-mount ulang saat arah berganti
    setFacing(facing === "back" ? "front" : "back");
  };

  const backButton = (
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
  );

  const header = (
    <View style={styles.topBar}>
      {backButton}
      <Text style={styles.eyebrow}>Foto progres</Text>
    </View>
  );

  // ----- Tampilan 1: status izin masih dimuat -----
  if (!permission) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={f.body}>
          {header}
          <View style={f.center}>
            <ActivityIndicator size="large" color={colors.deep} />
            <Text style={f.centerText}>Memeriksa izin kamera...</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ----- Tampilan 2: izin belum diberikan -----
  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={f.body}>
          {header}
          <View style={f.center}>
            <Ionicons name="camera-outline" size={52} color={colors.deep} />
            <Text style={f.centerTitle}>Kamera perlu izinmu</Text>
            <Text style={f.centerText}>
              FitOcean memakai kamera untuk memotret progres latihanmu. Foto
              hanya tampil di aplikasi ini.
            </Text>
            {permission.canAskAgain ? (
              <Pressable
                onPress={requestPermission}
                style={({ pressed }) => [
                  f.coralButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.buttonText}>Izinkan kamera</Text>
              </Pressable>
            ) : (
              // Ditolak permanen: sistem tidak mau bertanya lagi, arahkan ke Pengaturan
              <Pressable
                onPress={() => Linking.openSettings()}
                style={({ pressed }) => [
                  f.coralButton,
                  pressed && styles.buttonPressed,
                ]}
              >
                <Text style={styles.buttonText}>Buka Pengaturan</Text>
              </Pressable>
            )}
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ----- Tampilan 3: pratinjau foto yang baru diambil -----
  if (preview) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={f.body}>
          {header}
          <View style={f.frame}>
            <Image
              source={{ uri: preview }}
              style={f.previewImage}
              resizeMode="cover"
            />
          </View>
          <View style={f.actionRow}>
            <Pressable
              onPress={retake}
              style={({ pressed }) => [
                f.ghostButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={f.ghostText}>Ulangi</Text>
            </Pressable>
            <Pressable
              onPress={savePhoto}
              style={({ pressed }) => [
                f.coralButtonFlex,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Simpan</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ----- Tampilan 4: kamera aktif -----
  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={f.body}>
        {header}

        <View style={f.frame}>
          <CameraView
            ref={cameraRef}
            style={f.camera}
            facing={facing}
            onCameraReady={() => setReady(true)}
          />
          <Pressable
            onPress={flipCamera}
            accessibilityLabel="Balik kamera"
            style={({ pressed }) => [
              f.flipButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Ionicons name="camera-reverse" size={22} color="#fff" />
          </Pressable>
        </View>

        {error && <Text style={f.errorText}>{error}</Text>}

        <View style={f.shutterRow}>
          <Pressable
            onPress={takePhoto}
            disabled={!ready || taking}
            accessibilityLabel="Ambil foto"
            style={({ pressed }) => [
              f.shutterOuter,
              (!ready || taking) && f.shutterDisabled,
              pressed && styles.buttonPressed,
            ]}
          >
            {taking ? (
              <ActivityIndicator color={colors.deep} />
            ) : (
              <View style={f.shutterInner} />
            )}
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>
          Foto tersimpan ({photos.length})
        </Text>
        {photos.length === 0 ? (
          <Text style={styles.subtitle}>
            Belum ada foto. Ambil foto pertamamu.
          </Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {photos.map((uri) => (
              <Image key={uri} source={{ uri }} style={f.thumb} />
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

// ----- Gaya halaman: palet 60-30-10 (foam / navy / coral) -----
const f = StyleSheet.create({
  body: { flex: 1, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 16 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  centerTitle: {
    fontSize: 20,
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
  coralButton: {
    backgroundColor: colors.coral,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 26,
    marginTop: 22,
  },
  coralButtonFlex: {
    flex: 1,
    backgroundColor: colors.coral,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  ghostButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: colors.deep,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  ghostText: { color: colors.deep, fontSize: 15, fontWeight: "800" },
  actionRow: { flexDirection: "row", gap: 12, marginTop: 16 },
  frame: {
    flex: 1,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: colors.deep,
  },
  camera: { flex: 1 }, // CameraView wajib punya ukuran, kalau tidak layar kosong
  previewImage: { flex: 1 },
  flipButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(10, 37, 64, 0.65)",
    alignItems: "center",
    justifyContent: "center",
  },
  shutterRow: { alignItems: "center", marginVertical: 16 },
  shutterOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: colors.deep,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.coral,
  },
  shutterDisabled: { opacity: 0.45 },
  errorText: {
    color: colors.coral,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 10,
    textAlign: "center",
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 10,
    marginRight: 10,
    marginTop: 10,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
  },
});
