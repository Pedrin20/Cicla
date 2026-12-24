import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { NunitoSans_600SemiBold } from "@expo-google-fonts/nunito-sans/600SemiBold";
import { NunitoSans_800ExtraBold } from "@expo-google-fonts/nunito-sans/800ExtraBold";
import { Store, authenticate } from "../store";
import { empty, demo, todayKey, type State } from "../model";
import { persist, read } from "../storage";
import { T, s, base, Button, Bloom, rose } from "../ui";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
export default function Root() {
  const [fonts, fontError] = useFonts({
    Body: NunitoSans_600SemiBold,
    Heavy: NunitoSans_800ExtraBold,
  });
  const [personal, setPersonal] = useState<State>();
  const [sample, setSample] = useState<State>();
  const [today, setToday] = useState(todayKey);
  const [date, select] = useState(today);
  const [error, setError] = useState("");
  const [locked, lock] = useState(true);
  const busy = useRef(false);
  const [saving, setSaving] = useState(false);
  function load() {
    read()
      .then((value) => {
        setError("");
        lock(value.locked);
        setPersonal(value);
      })
      .catch(() => setError("Não foi possível abrir seu diário."));
  }
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    const tick = () => {
      const now = todayKey();
      if (now !== today) {
        select((d) => (d === today ? now : d));
        setToday(now);
      }
    };
    const sub = AppState.addEventListener("change", (status) => {
      if (status === "background" && personal?.locked) lock(true);
      if (status === "active") tick();
    });
    const timer = setInterval(tick, 60000);
    return () => {
      sub.remove();
      clearInterval(timer);
    };
  }, [personal?.locked, today]);
  const data = sample ?? personal;
  if (!data || (!fonts && !fontError) || locked)
    return (
      <View style={[s.center, { flex: 1, backgroundColor: base, gap: 20 }]}>
        <Bloom size={60} />
        {error ? (
          <>
            <T>{error}</T>
            <Button onPress={load}>Tentar novamente</Button>
          </>
        ) : data && locked ? (
          <Button
            onPress={async () => {
              if (await authenticate()) lock(false);
            }}
          >
            Desbloquear Cicla
          </Button>
        ) : (
          <ActivityIndicator color={rose} />
        )}
      </View>
    );
  async function save(value: State) {
    if (busy.current) return false;
    busy.current = true;
    setSaving(true);
    try {
      if (sample) setSample(value);
      else {
        await persist(personal ?? empty, value);
        setPersonal(value);
      }
      setError("");
      return true;
    } catch {
      setError("Não foi possível salvar. Tente novamente.");
      return false;
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }
  function toggleDemo() {
    setSample(sample ? undefined : demo(today));
    select(today);
    setError("");
  }
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Store.Provider
        value={{
          data,
          today,
          date,
          select,
          save,
          preview: !!sample,
          toggleDemo,
        }}
      >
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: base },
          }}
        />
        {!!error && <T color={rose}>{error}</T>}
        {sample ? (
          <SafeAreaView
            edges={["bottom"]}
            style={{ backgroundColor: "#F0E5FF" }}
          >
            <Pressable
              style={{
                padding: 10,
                backgroundColor: "#F0E5FF",
                alignItems: "center",
              }}
              onPress={toggleDemo}
            >
              <T bold>Dados fictícios · Sair da demonstração</T>
            </Pressable>
          </SafeAreaView>
        ) : (
          Platform.OS === "web" && (
            <T size={12} style={{ textAlign: "center" }}>
              Prévia web · Dados temporários
            </T>
          )
        )}
        {saving && (
          <View
            style={StyleSheet.absoluteFill}
            onStartShouldSetResponder={() => true}
          />
        )}
      </Store.Provider>
    </SafeAreaProvider>
  );
}
