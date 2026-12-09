import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, styles } from "../../constants/styles";
import {
  Category,
  categoryIcon,
  categoryLabel,
  exercises,
  filterByCategory,
  getPlan,
  getTotalSets,
} from "../../data/exercises";

const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export default function Home() {
  const router = useRouter();
  const plan = getPlan();
  const categories = Object.keys(categoryLabel) as Category[];
  const hari = HARI[new Date().getDay()];

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>
          FitOcean · {exercises.length} gerakan
        </Text>
        <Text style={[styles.title, { marginBottom: 18 }]}>
          Hari ini, {hari}
        </Text>

        <View style={styles.hero}>
          <Text style={styles.eyebrowLight}>Rencana latihan</Text>
          <View style={styles.heroRow}>
            <Text style={styles.heroNumber}>{getTotalSets(plan)}</Text>
            <Text style={styles.heroUnit}>
              set{"\n"}
              {plan.length} gerakan
            </Text>
          </View>
          <Text style={styles.heroText}>
            {plan.map((p) => p.name).join(" · ")}
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => router.push("/workout")}
          >
            <Text style={styles.buttonText}>Mulai workout</Text>
            <Ionicons name="arrow-forward" size={20} color={colors.deep} />
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Pilih pola gerak</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginHorizontal: -20 }}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {categories.map((cat) => (
            <Pressable
              key={cat}
              onPress={() =>
                router.push({
                  pathname: "/exercises",
                  params: { kategori: cat, t: String(Date.now()) },
                })
              }
              style={({ pressed }) => [
                styles.tile,
                pressed && styles.tilePressed,
              ]}
            >
              <Ionicons
                name={categoryIcon[cat] as any}
                size={24}
                color={colors.deep}
              />
              <Text style={styles.tileLabel}>{categoryLabel[cat]}</Text>
              <Text style={styles.tileCount}>
                {filterByCategory(exercises, cat).length} latihan
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonGhost,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push("/exercises")}
        >
          <Text style={[styles.buttonText, styles.buttonGhostText]}>
            Lihat semua latihan
          </Text>
        </Pressable>

        {/* Tombol baru: kamera (foto.tsx) */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonGhost,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push("/foto")}
        >
          <Ionicons name="camera" size={20} color={colors.deep} />
          <Text style={[styles.buttonText, styles.buttonGhostText]}>
            Foto progres
          </Text>
        </Pressable>

        {/* Tombol baru: lokasi + dokumen (catatan.tsx) */}
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonGhost,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push("/catatan")}
        >
          <Ionicons name="location" size={20} color={colors.deep} />
          <Text style={[styles.buttonText, styles.buttonGhostText]}>
            Catatan latihan
          </Text>
        </Pressable>

        <Text style={styles.footnote}>
          Abdullah Ali Zulfik · 202410370110365
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
