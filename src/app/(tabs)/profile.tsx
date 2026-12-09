import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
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
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

export default function ProfileScreen() {
  const { user, session, signOut, isLoading } = useAuth();
  const router = useRouter();

  // State untuk form edit data profil & catatan
  const [hobby, setHobby] = useState("");
  const [alamat, setAlamat] = useState("");
  const [catatan, setCatatan] = useState("");
  const [saving, setSaving] = useState(false);

  // Muat data yang sudah tersimpan di metadata user Supabase
  useEffect(() => {
    if (user?.user_metadata) {
      if (user.user_metadata.hobby) setHobby(user.user_metadata.hobby);
      if (user.user_metadata.alamat) setAlamat(user.user_metadata.alamat);
      if (user.user_metadata.catatan) setCatatan(user.user_metadata.catatan);
    }
  }, [user]);

  // Fungsi Simpan ke Supabase Cloud (Bisa dijadikan referensi contek saat Live Coding!)
  const handleSaveProfile = async () => {
    try {
      setSaving(true);

      // Simpan perubahan data ke auth metadata Supabase
      const { data, error } = await supabase.auth.updateUser({
        data: {
          hobby: hobby.trim(),
          alamat: alamat.trim(),
          catatan: catatan.trim(),
        },
      });

      if (error) {
        Alert.alert("Gagal Menyimpan", error.message);
      } else {
        if (Platform.OS === "web") {
          window.alert("Data Profil Berhasil Disimpan di Cloud!");
        } else {
          Alert.alert("Berhasil 🎉", "Data profil berhasil diperbarui di Cloud!");
        }
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  /*
   * 💡 [CONTEKAN LIVE CODING UNTUK TABEL DATABASE SUPABASE]
   * Jika aslab menyuruh membuat tabel baru (misal 'notes'), gunakan pola ini:
   * 1. BACA DATA (SELECT)   : const { data } = await supabase.from('notes').select('*');
   * 2. TAMBAH DATA (INSERT) : await supabase.from('notes').insert([{ title: catatan, user_id: user?.id }]);
   * 3. HAPUS DATA (DELETE)  : await supabase.from('notes').delete().eq('id', id);
   */

  const handleSignOut = async () => {
    const executeSignOut = async () => {
      try {
        await signOut();
        router.replace("/(auth)/login" as any);
      } catch (e) {
        console.error("Gagal logout:", e);
      }
    };

    if (Platform.OS === "web") {
      const confirmed = window.confirm("Apakah Anda yakin ingin keluar?");
      if (confirmed) {
        await executeSignOut();
      }
      return;
    }

    Alert.alert("Konfirmasi Keluar", "Apakah Anda yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Keluar",
        style: "destructive",
        onPress: executeSignOut,
      },
    ]);
  };

  const callsign =
    user?.user_metadata?.callsign ||
    user?.email?.split("@")[0] ||
    "Operative Pahlawan";
  const role = user?.user_metadata?.role || "Anggota";

  return (
    <SafeAreaView style={profileStyles.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={profileStyles.container}>
        {/* Header Status */}
        <View style={profileStyles.headerCard}>
          <View style={profileStyles.avatar}>
            <Ionicons name="shield-checkmark" size={44} color={colors.coral} />
          </View>
          <Text style={profileStyles.statusBadge}>Fighter & Apnea Master</Text>
          <Text style={profileStyles.headerTitle}>Profile</Text>
          <Text style={profileStyles.headerSubtitle}>
            Data Pribadi Anda Tersimpan Dengan Aman.
          </Text>
        </View>

        {/* Info Grid (Identitas Akun) */}
        <View style={profileStyles.infoSection}>
          <View style={profileStyles.infoBox}>
            <Text style={profileStyles.infoLabel}>Nama</Text>
            <Text style={profileStyles.infoValue}>{callsign}</Text>
          </View>

          <View style={profileStyles.infoBox}>
            <Text style={profileStyles.infoLabel}>Email</Text>
            <Text style={profileStyles.infoValue}>
              {user?.email ?? "Tidak tersedia"}
            </Text>
          </View>

          <View style={profileStyles.infoBox}>
            <Text style={profileStyles.infoLabel}>ROLE</Text>
            <View style={profileStyles.roleRow}>
              <View style={profileStyles.activeDot} />
              <Text style={profileStyles.infoValue}>{role}</Text>
            </View>
          </View>

          <View style={profileStyles.infoBox}>
            <Text style={profileStyles.infoLabel}>UID</Text>
            <Text
              style={profileStyles.uidText}
              numberOfLines={1}
              ellipsizeMode="middle"
            >
              {user?.id ?? "Tidak terotentikasi"}
            </Text>
          </View>

          <View style={profileStyles.infoBox}>
            <Text style={profileStyles.infoLabel}>Data Security</Text>
            <Text style={profileStyles.tokenStatus}>
              Hardware Encrypted (expo-secure-store)
            </Text>
          </View>
        </View>

        {/* Form Card: Edit Informasi Pribadi & Catatan */}
        <View style={profileStyles.formCard}>
          <View style={profileStyles.formHeader}>
            <Ionicons name="create-outline" size={20} color={colors.deep} />
            <Text style={profileStyles.formSectionTitle}>
              Informasi & Catatan Profil
            </Text>
          </View>
          <Text style={profileStyles.formSubtitle}>
            Data di bawah ini disimpan langsung ke Cloud Supabase.
          </Text>

          <View style={profileStyles.inputGroup}>
            <Text style={profileStyles.inputLabel}>HOBI / AKTIVITAS</Text>
            <TextInput
              style={profileStyles.input}
              placeholder="mis. Renang, Lari, Freediving..."
              placeholderTextColor={colors.muted}
              value={hobby}
              onChangeText={setHobby}
              editable={!saving}
            />
          </View>

          <View style={profileStyles.inputGroup}>
            <Text style={profileStyles.inputLabel}>ALAMAT / DOMISILI</Text>
            <TextInput
              style={profileStyles.input}
              placeholder="mis. Malang, Jawa Timur..."
              placeholderTextColor={colors.muted}
              value={alamat}
              onChangeText={setAlamat}
              editable={!saving}
            />
          </View>

          <View style={profileStyles.inputGroup}>
            <Text style={profileStyles.inputLabel}>CATATAN LATIHAN / BIO</Text>
            <TextInput
              style={[profileStyles.input, { height: 75, textAlignVertical: "top" }]}
              placeholder="Tulis catatan harian atau target latihan..."
              placeholderTextColor={colors.muted}
              value={catatan}
              onChangeText={setCatatan}
              multiline
              editable={!saving}
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              profileStyles.saveButton,
              pressed && profileStyles.buttonPressed,
              saving && { opacity: 0.7 },
            ]}
            onPress={handleSaveProfile}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="cloud-upload-outline" size={18} color="#FFFFFF" />
                <Text style={profileStyles.saveButtonText}>Simpan Data ke Cloud</Text>
              </>
            )}
          </Pressable>
        </View>

        {/* Action Button: Sign Out */}
        <Pressable
          style={({ pressed }) => [
            profileStyles.signOutButton,
            pressed && profileStyles.buttonPressed,
          ]}
          onPress={handleSignOut}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
              <Text style={profileStyles.signOutText}>Sign Out & Lock HQ</Text>
            </>
          )}
        </Pressable>

        <View style={profileStyles.footerNotice}>
          <Text style={profileStyles.footerText}>
            Access Granted. Welcome back!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const profileStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.foam,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  headerCard: {
    backgroundColor: colors.deep,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    elevation: 4,
    ...(Platform.OS === "web"
      ? ({ boxShadow: "0px 6px 10px rgba(10, 37, 64, 0.15)" } as any)
      : {
          shadowColor: colors.deep,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.15,
          shadowRadius: 10,
        }),
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  statusBadge: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: colors.coral,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    color: colors.onDeep,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18,
  },
  infoSection: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 20,
    gap: 14,
  },
  infoBox: {
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    paddingBottom: 10,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: colors.muted,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  roleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4CAF50",
  },
  uidText: {
    fontSize: 13,
    color: colors.muted,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  tokenStatus: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2E7D32",
  },

  // Styling Form Edit Data Profil
  formCard: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    marginBottom: 20,
    elevation: 2,
    ...(Platform.OS === "web"
      ? ({ boxShadow: "0px 4px 10px rgba(10, 37, 64, 0.05)" } as any)
      : {
          shadowColor: colors.deep,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 6,
        }),
  },
  formHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  formSectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.deep,
  },
  formSubtitle: {
    fontSize: 12,
    color: colors.muted,
    marginBottom: 14,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: colors.muted,
    marginBottom: 4,
  },
  input: {
    backgroundColor: colors.foam,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
  },
  saveButton: {
    backgroundColor: colors.deep,
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 6,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  // Button Sign Out
  signOutButton: {
    backgroundColor: colors.coral,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    elevation: 3,
    ...(Platform.OS === "web"
      ? ({ boxShadow: "0px 4px 8px rgba(255, 111, 89, 0.25)" } as any)
      : {
          shadowColor: colors.coral,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.25,
          shadowRadius: 8,
        }),
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  signOutText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  footerNotice: {
    marginTop: 16,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: "600",
  },
});
