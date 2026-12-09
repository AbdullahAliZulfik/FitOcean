import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../constants/styles";
import { supabase } from "../../lib/supabase";

export default function LoginScreen() {
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [callsign, setCallsign] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAuth = async () => {
    setErrorMessage(null);

    // 1. Validasi & Sanitasi Input (.trim())
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const cleanCallsign = callsign.trim();

    if (!cleanEmail || !cleanPassword) {
      setErrorMessage("Silakan masukkan email dan kata sandi.");
      return;
    }

    if (cleanPassword.length < 6) {
      setErrorMessage("Kata sandi minimal harus 6 karakter.");
      return;
    }

    if (isRegistering && !cleanCallsign) {
      setErrorMessage("Silahkan Masukkan Nama Anda.");
      return;
    }

    setLoading(true);

    try {
      if (isRegistering) {
        // Registrasi (Sign Up)
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password: cleanPassword,
          options: {
            data: {
              callsign: cleanCallsign,
              role: "Anggota",
            },
          },
        });

        if (error) {
          setErrorMessage(error.message);
          Alert.alert("Gagal Pendaftaran", error.message);
        } else {
          Alert.alert(
            "Pendaftaran Berhasil 🎉",
            data.session
              ? "Akun Anda telah aktif dan Anda otomatis masuk!"
              : "Akun berhasil didaftarkan. Silakan periksa email Anda jika konfirmasi email diaktifkan.",
          );
        }
      } else {
        // Masuk (Sign In)
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: cleanPassword,
        });

        if (error) {
          setErrorMessage(error.message);
          Alert.alert("Akun Tidak Valid", error.message);
        }
      }
    } catch (err: any) {
      const msg = err?.message || "Terjadi kesalahan pada sistem jaringan.";
      setErrorMessage(msg);
      Alert.alert("Kesalahan", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={authStyles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={authStyles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Brand */}
          <View style={authStyles.brandContainer}>
            <View style={authStyles.logoBadge}>
              <Ionicons name="water" size={38} color={colors.coral} />
            </View>
            <Text style={authStyles.eyebrow}>
              {isRegistering ? "HERO RECRUITMENT" : "FitOcean"}
            </Text>
            <Text style={authStyles.title}>
              {isRegistering ? "Daftar FitOcean" : "Fighter dan Apnea Master"}
            </Text>
            <Text style={authStyles.subtitle}>
              {isRegistering
                ? "Bergabunglah Untuk Meningkatkan Kemampuan Anda."
                : "Bergabunglah Untuk Meningkatkan Kemampuan Anda."}
            </Text>
          </View>

          {/* Error Banner */}
          {errorMessage && (
            <View style={authStyles.errorBanner}>
              <Ionicons name="alert-circle" size={18} color="#D32F2F" />
              <Text style={authStyles.errorText}>{errorMessage}</Text>
            </View>
          )}

          {/* Form Card */}
          <View style={authStyles.card}>
            {isRegistering && (
              <View style={authStyles.inputGroup}>
                <Text style={authStyles.inputLabel}>Nama</Text>
                <TextInput
                  style={authStyles.input}
                  placeholder="Nama Panggilan Anda"
                  placeholderTextColor={colors.muted}
                  value={callsign}
                  onChangeText={setCallsign}
                  autoCapitalize="words"
                  autoCorrect={false}
                  editable={!loading}
                />
              </View>
            )}

            <View style={authStyles.inputGroup}>
              <Text style={authStyles.inputLabel}>EMAIL</Text>
              <TextInput
                style={authStyles.input}
                placeholder="nama@fitocean.app"
                placeholderTextColor={colors.muted}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <View style={authStyles.inputGroup}>
              <Text style={authStyles.inputLabel}> PASSWORD</Text>
              <TextInput
                style={authStyles.input}
                placeholder="Minimal 6 karakter"
                placeholderTextColor={colors.muted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            {/* Action Button */}
            <Pressable
              style={({ pressed }) => [
                authStyles.primaryButton,
                pressed && authStyles.buttonPressed,
                loading && authStyles.buttonDisabled,
              ]}
              onPress={handleAuth}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={authStyles.primaryButtonText}>
                  {isRegistering ? "Daftar" : "Login"}
                </Text>
              )}
            </Pressable>

            {/* Switch Mode Button */}
            <Pressable
              style={authStyles.switchButton}
              onPress={() => {
                setIsRegistering(!isRegistering);
                setErrorMessage(null);
              }}
              disabled={loading}
            >
              <Text style={authStyles.switchText}>
                {isRegistering
                  ? "Sudah punya akun? Masuk di sini"
                  : "Belum punya akun? Daftar di sini"}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const authStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.foam,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  brandContainer: {
    alignItems: "center",
    marginBottom: 28,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.deep,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    elevation: 4,
    ...(Platform.OS === "web"
      ? ({ boxShadow: "0px 6px 10px rgba(10, 37, 64, 0.18)" } as any)
      : {
          shadowColor: colors.deep,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.18,
          shadowRadius: 10,
        }),
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: colors.coral,
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.deep,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: colors.muted,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18,
    paddingHorizontal: 20,
  },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFEBEE",
    borderWidth: 1,
    borderColor: "#FFCDD2",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  errorText: {
    flex: 1,
    color: "#C62828",
    fontSize: 13,
    fontWeight: "600",
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.line,
    elevation: 3,
    ...(Platform.OS === "web"
      ? ({ boxShadow: "0px 4px 12px rgba(10, 37, 64, 0.06)" } as any)
      : {
          shadowColor: colors.deep,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
        }),
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: colors.muted,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.foam,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  primaryButton: {
    backgroundColor: colors.deep,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  buttonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  switchButton: {
    marginTop: 16,
    alignItems: "center",
    paddingVertical: 6,
  },
  switchText: {
    color: colors.coral,
    fontSize: 13,
    fontWeight: "700",
  },
});
