import { View } from "react-native";
import { colors } from "../constants/styles";
import { Level, levelRank } from "../data/exercises";

// Tiga batang naik seperti sinyal: makin banyak batang terisi, makin sulit.
// tone "dark" untuk latar putih, "light" untuk di atas blok navy.
export default function LevelMeter({
  level,
  tone = "dark",
}: {
  level: Level;
  tone?: "dark" | "light";
}) {
  const rank = levelRank[level];
  const filled = tone === "dark" ? colors.deep : "#fff";
  const empty = tone === "dark" ? colors.line : colors.deepSoft;

  return (
    <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 3 }}>
      {[1, 2, 3].map((n) => (
        <View
          key={n}
          style={{
            width: 6,
            height: 6 + n * 5,
            borderRadius: 2,
            backgroundColor: n <= rank ? filled : empty,
          }}
        />
      ))}
    </View>
  );
}
