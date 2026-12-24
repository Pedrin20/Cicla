import { View, Pressable } from "react-native";
import {
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react-native";
import { router } from "expo-router";
import { fields, groups, titles, shift, label, type Field } from "../../model";
import { useDiary } from "../../store";
import { Page, T, Button, Chip, Moods, s, rose, muted } from "../../ui";
export default function Diary() {
  const { data, save, date, select, today } = useDiary();
  const entry = data.days[date] ?? {};
  function choose(f: Field, v: string) {
    const current = entry[f] ?? [];
    const items = current.includes(v)
      ? current.filter((x) => x !== v)
      : f === "symptoms"
        ? [...current, v]
        : [v];
    const next = { ...entry },
      days = { ...data.days };
    if (items.length) next[f] = items;
    else delete next[f];
    if (Object.keys(next).length) days[date] = next;
    else delete days[date];
    save({ ...data, days });
  }
  return (
    <Page>
      <View style={s.between}>
        <T bold size={28}>
          Meu diário
        </T>
        <Pressable
          style={s.circle}
          accessibilityLabel="Personalizar diário"
          onPress={() => router.push("/settings")}
        >
          <SlidersHorizontal size={20} color={rose} />
        </Pressable>
      </View>
      <View style={s.between}>
        <Pressable
          style={s.circle}
          accessibilityLabel="Dia anterior"
          onPress={() => select(shift(date, -1))}
        >
          <ChevronLeft color={rose} />
        </Pressable>
        <T bold size={17}>
          {date === today ? "Hoje, " : ""}
          {label(date, { day: "numeric", month: "short", year: "numeric" })}
        </T>
        <Pressable
          style={s.circle}
          accessibilityLabel="Próximo dia"
          disabled={date >= today}
          onPress={() => select(shift(date, 1))}
        >
          <ChevronRight color={date >= today ? "#DDCDD5" : rose} />
        </Pressable>
      </View>
      {date > today ? (
        <Button onPress={() => select(today)}>Voltar para hoje</Button>
      ) : (
        <>
          <T color={muted} size={14}>
            Salvamos cada escolha. Toque novamente para remover.
          </T>
          {fields
            .filter((f) => !data.hidden.includes(f))
            .map((f) => (
              <View key={f} style={s.card}>
                <T bold size={18}>
                  {titles[f]}
                </T>
                {f === "mood" ? (
                  <Moods value={entry.mood?.[0]} choose={(v) => choose(f, v)} />
                ) : (
                  <View style={s.wrap}>
                    {groups[f].map((v) => (
                      <Chip
                        key={v}
                        active={!!entry[f]?.includes(v)}
                        name={v}
                        onPress={() => choose(f, v)}
                      />
                    ))}
                  </View>
                )}
              </View>
            ))}
          <Button onPress={() => router.navigate("/")}>Concluir</Button>
        </>
      )}
    </Page>
  );
}
