import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics"; // Device Access: getaran (haptic) perangkat
import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, styles } from "../../constants/styles";
import {
  Exercise,
  formatTarget,
  getPlan,
  getTotalSets,
  REST_SECONDS,
} from "../../data/exercises";

// State timer istirahat: null = tidak ada timer
type Rest = { name: string; left: number; total: number } | null;

// Custom function: 75 -> "1:15"
const formatTime = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
};

export default function Workout() {
  const plan = getPlan();
  const totalSets = getTotalSets(plan);

  // key = id latihan, value = jumlah set yang sudah selesai
  const [done, setDone] = useState<Record<string, number>>({});
  const [rest, setRest] = useState<Rest>(null);

  // Custom function: hitung total set selesai (loop primitif)
  const countDone = (): number => {
    let total = 0;
    for (const item of plan) {
      total += done[item.id] ?? 0;
    }
    return total;
  };

  const doneSets = countDone();
  const percent =
    totalSets === 0 ? 0 : Math.round((doneSets / totalSets) * 100);

  // ===== useEffect 1: timer istirahat =====
  // Interval hanya hidup selama timer berjalan; cleanup mencegah interval ganda.
  const resting = rest !== null && rest.left > 0;
  useEffect(() => {
    if (!resting) return;
    const id = setInterval(() => {
      setRest((r) => (r ? { ...r, left: r.left - 1 } : r));
    }, 1000);
    return () => clearInterval(id);
  }, [resting]);

  // ===== useEffect 2: getar (haptic) saat istirahat habis =====   // <-- DIUBAH
  // notificationAsync(Success) = pola getar "berhasil" milik perangkat
  const finished = rest !== null && rest.left === 0;
  useEffect(() => {
    if (finished) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [finished]);

  // ===== useEffect 3: air pasang naik mengikuti persen =====
  const tide = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(tide, {
      toValue: percent,
      duration: 500,
      useNativeDriver: false, // animasi height tidak didukung native driver
    }).start();
  }, [percent, tide]);

  // Custom function: tap set ke-n (tap lagi di set terakhir untuk membatalkan)
  const toggleSet = (item: Exercise, setNumber: number) => {
    const current = done[item.id] ?? 0;
    const next = current === setNumber ? setNumber - 1 : setNumber;
    setDone({ ...done, [item.id]: next });

    // Getar ringan setiap set dicentang (bukan saat dibatalkan)   // <-- BARU
    if (next > current) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }

    // Set bertambah dan workout belum tuntas -> mulai istirahat
    const newTotal = doneSets + (next - current);
    if (next > current && newTotal < totalSets) {
      setRest({ name: item.name, left: REST_SECONDS, total: REST_SECONDS });
    } else if (newTotal >= totalSets) {
      setRest(null);
    }
  };

  const addRest = () =>
    setRest((r) => (r ? { ...r, left: r.left + 10, total: r.total + 10 } : r));

  const resetAll = () => {
    setDone({});
    setRest(null);
  };

  // Custom function: baris kotak set
  const renderSets = (item: Exercise) => {
    const finishedSets = done[item.id] ?? 0;
    const boxes = [];
    for (let n = 1; n <= item.sets; n++) {
      const active = n <= finishedSets;
      boxes.push(
        <Pressable
          key={n}
          onPress={() => toggleSet(item, n)}
          style={({ pressed }) => [
            styles.setBox,
            active && styles.setBoxActive,
            pressed && styles.setBoxPressed,
          ]}
        >
          {active ? (
            <Ionicons name="checkmark" size={22} color={colors.deep} />
          ) : (
            <Text style={styles.setBoxText}>{n}</Text>
          )}
        </Pressable>,
      );
    }
    return <View style={styles.setRow}>{boxes}</View>;
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: rest ? 150 : 40 },
        ]}
      >
        <Text style={styles.eyebrow}>Demo Hari Ini</Text>
        <Text style={[styles.title, { marginBottom: 16 }]}>Workout</Text>

        {/* Hero: air pasang naik sesuai progres */}
        <View style={[styles.hero, styles.workoutHero]}>
          <Animated.View
            style={[
              styles.tide,
              {
                height: tide.interpolate({
                  inputRange: [0, 100],
                  outputRange: ["0%", "100%"],
                }),
              },
            ]}
          />
          <Text style={styles.eyebrowLight}>Progres</Text>
          <Text style={styles.heroNumber}>
            {percent}
            <Text style={{ fontSize: 32 }}>%</Text>
          </Text>
          <Text style={styles.heroText}>
            {percent === 100
              ? "Air pasang penuh. Semua set selesai!"
              : `${doneSets} dari ${totalSets} set selesai`}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Rencana latihan</Text>
        {plan.map((item, index) => {
          const complete = (done[item.id] ?? 0) >= item.sets;
          return (
            <View
              key={item.id}
              style={[styles.exBlock, complete && styles.exBlockDone]}
            >
              <View style={styles.exHeader}>
                <Text style={[styles.rowIndex, { width: 34 }]}>
                  {String(index + 1).padStart(2, "0")}
                </Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.exName, complete && styles.exNameDone]}>
                    {item.name}
                  </Text>
                  <Text style={styles.exMeta}>
                    {item.muscles.join(" · ")} · {formatTarget(item)}
                  </Text>
                </View>
              </View>
              {renderSets(item)}
            </View>
          );
        })}

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonGhost,
            pressed && styles.buttonPressed,
          ]}
          onPress={resetAll}
        >
          <Text style={[styles.buttonText, styles.buttonGhostText]}>
            Ulangi dari awal
          </Text>
        </Pressable>
      </ScrollView>

      {/* Panel timer istirahat */}
      {rest && (
        <View style={styles.restPanel}>
          <Text style={styles.eyebrowLight}>
            {finished
              ? "Istirahat selesai"
              : `Istirahat · setelah ${rest.name}`}
          </Text>
          <View style={[styles.restTop, { marginTop: 4 }]}>
            {finished ? (
              <Text style={styles.restDone}>Lanjut set berikutnya!</Text>
            ) : (
              <Text style={styles.restTime}>{formatTime(rest.left)}</Text>
            )}
            <View style={styles.restActions}>
              {!finished && (
                <Pressable style={styles.restBtn} onPress={addRest}>
                  <Text style={styles.restBtnText}>+10 dtk</Text>
                </Pressable>
              )}
              <Pressable style={styles.restBtn} onPress={() => setRest(null)}>
                <Text style={styles.restBtnText}>
                  {finished ? "Tutup" : "Lewati"}
                </Text>
              </Pressable>
            </View>
          </View>
          <View style={styles.restBarTrack}>
            <View
              style={[
                styles.restBarFill,
                { width: `${(rest.left / rest.total) * 100}%` },
              ]}
            />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
