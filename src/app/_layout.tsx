import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { colors } from "../constants/styles";
import { AuthProvider, useAuth } from "../context/AuthContext";

export const unstable_settings = { anchor: "(tabs)" };

function RootNavigationGuard() {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = (segments[0] as string) === "(auth)";

    // Rule 1: Tamu belum login mencoba mengakses halaman utama -> Tendang ke login
    if (!session && !inAuthGroup) {
      router.replace("/(auth)/login" as any);
    }
    // Rule 2: Pengguna sudah login berada di halaman login -> Arahkan ke Markas (tabs)
    else if (session && inAuthGroup) {
      router.replace("/(tabs)" as any);
    }
  }, [session, isLoading, segments]);

  // Loading Shield: Tampilkan spinner selama proses rehidrasi session dari hardware storage
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.foam,
        }}
      >
        <ActivityIndicator size="large" color={colors.coral} />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.foam },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen
        name="exercise/[id]"
        options={{ animation: "slide_from_right", gestureEnabled: true }}
      />
      <Stack.Screen
        name="katalog/[id]"
        options={{ animation: "slide_from_right", gestureEnabled: true }}
      />
      {/* Foto progres: kamera (foto.tsx), ditumpuk di atas tab */}
      <Stack.Screen
        name="foto"
        options={{ animation: "slide_from_bottom", gestureEnabled: true }}
      />
      {/* Catatan latihan: lokasi + dokumen (catatan.tsx) */}
      <Stack.Screen
        name="catatan"
        options={{ animation: "slide_from_right", gestureEnabled: true }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigationGuard />
    </AuthProvider>
  );
}
