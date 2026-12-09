import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LevelMeter from "../../components/level-meter";
import { colors, styles } from "../../constants/styles";
import {
    Category,
    categoryLabel,
    Exercise,
    exercises,
    filterByCategory,
    formatTarget,
} from "../../data/exercises";

export default function ExerciseList() {
  const router = useRouter();
  const [selected, setSelected] = useState<Category | "all">("all");

  // Kategori bisa dikirim dari Home lewat params (t = penanda waktu supaya
  // efek tetap jalan walau kategori yang dipilih sama dengan sebelumnya)
  const { kategori, t } = useLocalSearchParams<{
    kategori?: string;
    t?: string;
  }>();

  useEffect(() => {
    if (kategori && kategori in categoryLabel) {
      setSelected(kategori as Category);
    }
  }, [kategori, t]);

  const data = filterByCategory(exercises, selected);
  const filters = ["all", ...(Object.keys(categoryLabel) as Category[])] as (
    | Category
    | "all"
  )[];

  // Custom function: baris latihan, tap -> push ke halaman detail
  const renderRow = ({ item }: { item: Exercise }) => (
    <Pressable
      onPress={() =>
        router.push({ pathname: "/exercise/[id]", params: { id: item.id } })
      }
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <Text style={styles.rowIndex}>{item.id.padStart(2, "0")}</Text>
      <View style={styles.rowBody}>
        <Text style={styles.rowName}>{item.name}</Text>
        <Text style={styles.rowMeta}>{item.muscles.join(" · ")}</Text>
        <Text style={styles.rowTarget}>{formatTarget(item)}</Text>
      </View>
      <View style={styles.rowRight}>
        <LevelMeter level={item.level} />
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={{ paddingHorizontal: 20, paddingTop: 12 }}>
        <Text style={styles.eyebrow}>Katalog</Text>
        <Text style={styles.title}>Latihan</Text>
        <Text style={[styles.subtitle, { marginBottom: 8 }]}>
          {data.length} gerakan · tap untuk lihat detail
        </Text>
      </View>

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsRow}
        >
          {filters.map((f) => {
            const active = f === selected;
            const count = filterByCategory(exercises, f).length;
            return (
              <Pressable
                key={f}
                onPress={() => setSelected(f)}
                style={{ paddingVertical: 8 }}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {f === "all" ? "Semua" : categoryLabel[f]} {count}
                </Text>
                <View
                  style={[
                    styles.tabUnderline,
                    active && styles.tabUnderlineActive,
                  ]}
                />
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={{ height: 1, backgroundColor: colors.line }} />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderRow}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <Text style={[styles.subtitle, { padding: 20 }]}>
            Belum ada latihan di kategori ini.
          </Text>
        }
      />
    </SafeAreaView>
  );
}
