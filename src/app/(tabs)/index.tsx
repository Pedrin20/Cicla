import { View, Pressable } from "react-native";
import { router } from "expo-router";
import { ShieldCheck, Droplet, ChevronRight } from "lucide-react-native";
import { Dates, Forecast } from "../../dates";
import { cycle, label } from "../../model";
import { useDiary } from "../../store";
import { T, s, Page, Button, Dial, Moods, Bloom, rose, muted } from "../../ui";
export default function Home() {
  const { today, date, select, data, save, preview, toggleDemo } = useDiary();
  const entry = data.days[date];
  const { day, length, phase, next } = cycle(data.days, date);
  const future = date > today;
  return (
    <Page>
      <View style={s.between}>
        <View style={s.row}>
          <Bloom />
          <T bold size={31}>
            cicla
          </T>
        </View>
        <View style={s.row}>
          {today !== date && (
            <Pressable hitSlop={8} onPress={() => select(today)}>
              <T bold color={rose}>
                Hoje
              </T>
            </Pressable>
          )}
          <Pressable
            style={s.circle}
            accessibilityLabel="Privacidade e preferências"
            onPress={() => router.push("/settings")}
          >
            <ShieldCheck size={21} color={rose} />
          </Pressable>
        </View>
      </View>
      <Dates />
      <Dial day={day} length={length}>
        <Droplet color={rose} fill="#FF96AE" size={26} />
        <T size={14} color={rose} bold>
          {day ? phase : "Meu ciclo"}
        </T>
        <T size={day ? 36 : 27} bold>
          {day ? "Dia " + day : "Vamos lá?"}
        </T>
        <T
          size={13}
          color={muted}
          style={{ textAlign: "center", maxWidth: 158 }}
        >
          {next
            ? day > length
              ? "Atualize o início no diário"
              : "Previsão para " + label(next)
            : "Registre o início da sua menstruação"}
        </T>
      </Dial>
      <Button onPress={() => router.push(future ? "/calendar" : "/diary")}>
        {future
          ? "Ver calendário"
          : entry
            ? "Editar registro"
            : date === today
              ? "＋  Registrar hoje"
              : "＋  Registrar " + label(date)}
      </Button>
      {!day && !preview && !Object.keys(data.days).length && (
        <Pressable onPress={toggleDemo} hitSlop={6} style={s.center}>
          <T bold color={rose} size={14}>
            Explorar com dados de exemplo
          </T>
        </Pressable>
      )}
      {!future && !data.hidden.includes("mood") && (
        <View style={s.card}>
          <Pressable style={s.between} onPress={() => router.push("/diary")}>
            <T size={18} bold>
              Como você se sente?
            </T>
            <ChevronRight size={19} color={muted} />
          </Pressable>
          <Moods
            value={entry?.mood?.[0]}
            choose={(v) =>
              save({
                ...data,
                days: { ...data.days, [date]: { ...entry, mood: [v] } },
              })
            }
          />
        </View>
      )}
      {!!day && <Forecast />}
    </Page>
  );
}
