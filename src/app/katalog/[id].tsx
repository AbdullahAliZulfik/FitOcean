import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LevelMeter from "../../components/level-meter";
import { catalogStyles as c } from "../../constants/catalogStyles";
import { colors, styles } from "../../constants/styles";
import { getCatalogItem } from "../../services/catalogService";
import { CatalogExercise } from "../../types/catalog";

export default function KatalogDetail() {
  const router = useRouter();
  // [id] pada nama file -> nilainya diambil dari alamat
  const { id } = useLocalSearchParams<{ id: string }>();

  const [item, setItem] = useState<CatalogExercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [frame, setFrame] = useState(0); // gambar ke-berapa yang tampil

  // Ambil 1 latihan dari service (instan bila katalog sudah pernah dimuat)
  useEffect(() => {
    let active = true;
    getCatalogItem(id).then((response) => {
      if (!active) return;
      if (response.success) {
        setItem(response.data);
      } else {
        setError(response.message);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  // Kembali dengan aman: ada riwayat -> back(), tidak ada -> replace
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/katalog");
    }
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

  if (loading || error || !item) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={styles.content}>
          <View style={styles.topBar}>{backButton}</View>
          {loading ? (
            <View style={c.centerBox}>
              <ActivityIndicator size="large" color={colors.deep} />
              <Text style={c.centerText}>Memuat latihan...</Text>
            </View>
          ) : (
            <View style={c.centerBox}>
              <Text style={c.centerTitle}>Tidak ketemu</Text>
              <Text style={c.centerText}>
                {error ?? `Latihan dengan id “${id}” tidak ada.`}
              </Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }

  const hasImages = item.images.length > 0;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          {backButton}
          <Text style={styles.eyebrow}>{item.category}</Text>
        </View>

        {/* Gambar: tap untuk ganti posisi awal / akhir */}
        {hasImages && (
          <>
            <Pressable
              style={c.imageCard}
              onPress={() => setFrame((frame + 1) % item.images.length)}
            >
              <Image
                source={{ uri: item.images[frame] }}
                style={c.image}
                resizeMode="contain"
              />
            </Pressable>
            <View style={c.frameBar}>
              <Text style={styles.subtitle}>
                {item.images.length > 1
                  ? `Posisi ${frame + 1} dari ${item.images.length} · tap gambar`
                  : "Posisi gerakan"}
              </Text>
              <View style={c.dots}>
                {item.images.map((_, i) => (
                  <View key={i} style={[c.dot, i === frame && c.dotActive]} />
                ))}
              </View>
            </View>
          </>
        )}

        <View style={styles.hero}>
          <Text style={styles.eyebrowLight}>
            {item.category} · {item.force}
          </Text>
          <Text style={[styles.detailName, { fontSize: 32 }]}>{item.name}</Text>
          <View style={styles.levelRow}>
            <LevelMeter level={item.level} tone="light" />
            <Text style={styles.levelText}>{item.level}</Text>
          </View>
        </View>

        {item.muscles.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Otot yang dilatih</Text>
            <View style={styles.chipWrap}>
              {item.muscles.map((m) => (
                <View key={m} style={styles.chip}>
                  <Text style={styles.chipText}>{m}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {item.steps.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Langkah (bahasa Inggris)</Text>
            {item.steps.map((step, i) => (
              <View key={i} style={c.stepRow}>
                <Text style={c.stepNo}>{String(i + 1).padStart(2, "0")}</Text>
                <Text style={c.stepText}>{step}</Text>
              </View>
            ))}
          </>
        )}

        <Pressable
          onPress={goBack}
          style={({ pressed }) => [
            styles.button,
            styles.buttonGhost,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={[styles.buttonText, styles.buttonGhostText]}>
            Kembali ke katalog
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
