import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LevelMeter from "../../components/level-meter";
import { catalogStyles as c } from "../../constants/catalogStyles";
import { colors, styles } from "../../constants/styles";
import { Level } from "../../data/exercises";
import { getCatalog } from "../../services/catalogService";
import { CatalogExercise } from "../../types/catalog";

const LEVELS: (Level | "Semua")[] = ["Semua", "Pemula", "Menengah", "Lanjut"];

export default function Katalog() {
  const router = useRouter();

  const [items, setItems] = useState<CatalogExercise[]>([]); // data dari API
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0); // naik 1 tiap "Coba lagi"
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<Level | "Semua">("Semua");

  // Ambil data dari API saat halaman tampil, dan ulangi saat `attempt` berubah
  useEffect(() => {
    let active = true; // supaya tidak mengubah state setelah halaman ditutup
    setLoading(true);
    setError(null);

    getCatalog().then((response) => {
      if (!active) return;
      if (response.success) {
        setItems(response.data);
      } else {
        setError(response.message);
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [attempt]);

  // Daftar yang tampil: hanya dihitung ulang bila data, kata kunci, atau level berubah
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (level === "Semua" || item.level === level) &&
        (q === "" || item.name.toLowerCase().includes(q)),
    );
  }, [items, query, level]);

  // Custom function: satu baris latihan, tap -> push ke halaman detail
  const renderRow = ({ item }: { item: CatalogExercise }) => (
    <Pressable
      onPress={() =>
        router.push({ pathname: "/katalog/[id]", params: { id: item.id } })
      }
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <Image source={{ uri: item.images[0] }} style={c.thumb} />
      <View style={styles.rowBody}>
        <Text style={styles.rowName}>{item.name}</Text>
        <Text style={styles.rowMeta} numberOfLines={1}>
          {item.muscles.join(" · ")}
        </Text>
      </View>
      <View style={styles.rowRight}>
        <LevelMeter level={item.level} />
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      </View>
    </Pressable>
  );

  // ----- Tampilan saat loading / error -----
  const renderStatus = () => {
    if (loading) {
      return (
        <View style={c.centerBox}>
          <ActivityIndicator size="large" color={colors.deep} />
          <Text style={c.centerText}>Mengambil katalog dari internet...</Text>
        </View>
      );
    }
    if (error) {
      return (
        <View style={c.centerBox}>
          <Ionicons name="cloud-offline" size={44} color={colors.deep} />
          <Text style={c.centerTitle}>Katalog tidak bisa dimuat</Text>
          <Text style={c.centerText}>{error}</Text>
          <Pressable
            onPress={() => setAttempt(attempt + 1)}
            style={({ pressed }) => [
              c.retryButton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Coba lagi</Text>
          </Pressable>
        </View>
      );
    }
    return null;
  };

  const showList = !loading && !error;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={{ paddingHorizontal: 20, paddingTop: 12 }}>
        <Text style={styles.eyebrow}>Dari internet</Text>
        <Text style={styles.title}>Katalog</Text>
        <Text style={styles.subtitle}>
          {showList
            ? `${shown.length} dari ${items.length} latihan tanpa alat`
            : "Latihan calisthenics dari free-exercise-db"}
        </Text>

        <View style={c.search}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Cari nama latihan (bahasa Inggris)"
            placeholderTextColor={colors.muted}
            style={c.searchInput}
            autoCorrect={false}
            autoCapitalize="none"
          />
        </View>
      </View>

      <View style={c.filterRow}>
        {LEVELS.map((l) => {
          const active = l === level;
          return (
            <Pressable
              key={l}
              onPress={() => setLevel(l)}
              style={[c.filterChip, active && c.filterChipActive]}
            >
              <Text style={[c.filterText, active && c.filterTextActive]}>
                {l}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {renderStatus()}

      {showList && (
        <FlatList
          data={shown}
          keyExtractor={(item) => item.id}
          renderItem={renderRow}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 40 }}
          ListEmptyComponent={
            <Text style={[styles.subtitle, { padding: 20 }]}>
              Tidak ada latihan yang cocok dengan pencarianmu.
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}
