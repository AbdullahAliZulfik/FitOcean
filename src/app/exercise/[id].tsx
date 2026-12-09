import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LevelMeter from "../../components/level-meter";
import { colors, styles } from "../../constants/styles";
import {
  categoryIcon,
  categoryLabel,
  getExerciseById,
  REST_SECONDS,
} from "../../data/exercises";

export default function ExerciseDetail() {
  const router = useRouter();
  // [id] pada nama file -> nilainya diambil dari URL
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = getExerciseById(id);

  // Simulasi: user mengatur jumlah set sendiri (mulai dari target latihan)
  const [sets, setSets] = useState(item?.sets ?? 3);

  // Opsi 7: kembali dengan aman. Kalau ada riwayat -> back(),
  // kalau halaman dibuka langsung (tanpa riwayat) -> replace ke daftar.
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/exercises");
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

  // Id tidak ditemukan (mis. URL salah)
  if (!item) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={styles.content}>
          <View style={styles.topBar}>{backButton}</View>
          <Text style={styles.title}>Tidak ketemu</Text>
          <Text style={styles.subtitle}>
            Latihan dengan id “{id}” tidak ada di katalog.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Estimasi durasi: waktu kerja per set + istirahat antar set
  const workSeconds = item.isHold ? item.reps : item.reps * 3;
  const totalSeconds = sets * workSeconds + (sets - 1) * REST_SECONDS;
  const minutes = Math.max(1, Math.round(totalSeconds / 60));
  const unit = item.isHold ? "detik" : "reps";

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          {backButton}
          <Text style={styles.eyebrow}>Latihan {item.id.padStart(2, "0")}</Text>
        </View>

        <View style={styles.hero}>
          <Ionicons
            name={categoryIcon[item.category] as any}
            size={150}
            color={colors.deepSoft}
            style={styles.heroIcon}
          />
          <Text style={styles.eyebrowLight}>
            {categoryLabel[item.category]}
          </Text>
          <Text style={styles.detailName}>{item.name}</Text>
          <View style={styles.levelRow}>
            <LevelMeter level={item.level} tone="light" />
            <Text style={styles.levelText}>{item.level}</Text>
          </View>
        </View>

        <View style={styles.statStrip}>
          <View style={styles.statCell}>
            <Text style={styles.eyebrow}>Set</Text>
            <Text style={styles.statNumber}>{item.sets}</Text>
          </View>
          <View style={[styles.statCell, styles.statCellBorder]}>
            <Text style={styles.eyebrow}>{unit}</Text>
            <Text style={styles.statNumber}>{item.reps}</Text>
          </View>
          <View style={[styles.statCell, styles.statCellBorder]}>
            <Text style={styles.eyebrow}>Total</Text>
            <Text style={styles.statNumber}>{item.sets * item.reps}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Otot yang dilatih</Text>
        <View style={styles.chipWrap}>
          {item.muscles.map((m) => (
            <View key={m} style={styles.chip}>
              <Text style={styles.chipText}>{m}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Atur sesimu</Text>
        <View style={[styles.stepperCard, { marginTop: 0 }]}>
          <Text style={styles.eyebrow}>Jumlah set</Text>
          <View style={styles.stepperRow}>
            <Pressable
              onPress={() => setSets(Math.max(1, sets - 1))}
              style={({ pressed }) => [
                styles.stepBtn,
                styles.stepBtnMinus,
                pressed && styles.buttonPressed,
              ]}
            >
              <Ionicons name="remove" size={24} color={colors.deep} />
            </Pressable>
            <Text style={styles.stepperValue}>{sets}</Text>
            <Pressable
              onPress={() => setSets(Math.min(8, sets + 1))}
              style={({ pressed }) => [
                styles.stepBtn,
                styles.stepBtnPlus,
                pressed && styles.buttonPressed,
              ]}
            >
              <Ionicons name="add" size={24} color={colors.deep} />
            </Pressable>
          </View>
          <Text style={styles.stepHint}>
            {sets} set × {item.reps} {unit} = {sets * item.reps} {unit}. Dengan
            istirahat {REST_SECONDS} detik, kira-kira {minutes} menit.
          </Text>
        </View>

        <Pressable
          onPress={goBack}
          style={({ pressed }) => [
            styles.button,
            styles.buttonGhost,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={[styles.buttonText, styles.buttonGhostText]}>
            Kembali ke daftar
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
