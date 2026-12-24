import { View, Pressable } from "react-native";
import { router } from "expo-router";
import { Dates, Forecast } from "../../dates";
import { label } from "../../model";
import { useDiary } from "../../store";
import { Page, T, Button, rose, muted, s } from "../../ui";
export default function Calendar() {
  const { today, select, date, data } = useDiary();
  return (
    <Page>
      <View style={s.between}>
        <T size={28} bold>
          Calendário
        </T>
        <Pressable hitSlop={10} onPress={() => select(today)}>
          <T bold color={rose}>
            Hoje
          </T>
        </Pressable>
      </View>
      <View style={s.card}>
        <Dates full />
        <View style={s.wrap}>
          {[
            ["#FFA5BD", "Menstruação"],
            ["#A8DED6", "Janela fértil"],
            ["#D8B1F0", "Previsão"],
            [rose, "Registro"],
            ["#805AA8", "Ovulação"],
          ].map(([color, name]) => (
            <View key={name} style={s.row}>
              <View
                style={{
                  backgroundColor: color,
                  height: 9,
                  width: 9,
                  borderRadius: 9,
                }}
              />
              <T size={12}>{name}</T>
            </View>
          ))}
        </View>
      </View>
      <T bold size={19}>
        {label(date, { day: "numeric", month: "long" })}
      </T>
      <T color={muted}>
        {Object.values(data.days[date] ?? {})
          .flat()
          .join(" · ") || "Sem registros"}
      </T>
      {date <= today && (
        <Button onPress={() => router.push("/diary")}>Abrir diário</Button>
      )}
      <Forecast />
    </Page>
  );
}
