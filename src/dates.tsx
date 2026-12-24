import { Pressable, View } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { changeMonth, cycle, diff, label, monthOf, shift } from "./model";
import { useDiary } from "./store";
import { T, s, ink, rose, muted, blush, purple } from "./ui";
export function Month({
  date,
  move,
  week = false,
}: {
  date: string;
  move: (k: string) => void;
  week?: boolean;
}) {
  const title = label(date, { month: "long", year: "numeric" });
  return (
    <View style={s.between}>
      {[-1, 0, 1].map((n) => {
        if (!n)
          return (
            <T key={0} bold size={17}>
              {title[0].toUpperCase() + title.slice(1)}
            </T>
          );
        const Icon = n < 0 ? ChevronLeft : ChevronRight;
        return (
          <Pressable
            key={n}
            accessibilityLabel={n < 0 ? "Voltar" : "Avançar"}
            hitSlop={6}
            style={[s.center, { width: 36, height: 36 }]}
            onPress={() =>
              move(week ? shift(date, 7 * n) : changeMonth(date, n))
            }
          >
            <Icon color={ink} size={20} />
          </Pressable>
        );
      })}
    </View>
  );
}
export function Dates({ full = false }: { full?: boolean }) {
  const {
    data: { days },
    date,
    select,
    today,
  } = useDiary();
  const first = full ? monthOf(date) : date;
  const offset = new Date(first).getUTCDay();
  const count = full ? diff(changeMonth(first, 1), first) + offset : 7;
  const { next, ovulation } = cycle(days, today);
  return (
    <View style={{ gap: 6 }}>
      <Month date={date} move={select} week={!full} />
      <View style={s.between}>
        {["D", "S", "T", "Q", "Q", "S", "S"].map((v, i) => (
          <View key={i} style={[s.center, { flex: 1 }]}>
            <T color={muted} size={13} bold>
              {v}
            </T>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {Array.from({ length: count }, (_, i) => {
          const key = shift(first, i - offset),
            active = date === key;
          const flow = days[key]?.flow?.length;
          const fertile =
            ovulation && diff(ovulation, key) >= 0 && diff(ovulation, key) <= 5;
          return (
            <View
              key={key}
              style={[s.center, { width: "14.2857%", height: 46 }]}
            >
              {(!full || i >= offset) && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={
                    label(key) + (flow ? ", menstruação" : "")
                  }
                  accessibilityState={{ selected: active }}
                  onPress={() => select(key)}
                  style={[
                    s.center,
                    {
                      width: 38,
                      height: 42,
                      borderRadius: 22,
                      backgroundColor: active
                        ? rose
                        : flow
                          ? blush
                          : fertile
                            ? "#D5F4EF"
                            : next === key
                              ? "#F0E2FC"
                              : "transparent",
                      borderWidth: key === today && !active ? 1 : 0,
                      borderColor: rose,
                    },
                  ]}
                >
                  <T
                    bold
                    size={16}
                    color={active ? "white" : flow ? rose : ink}
                  >
                    {Number(key.slice(-2))}
                  </T>
                  {(days[key] || key === ovulation) && (
                    <View
                      style={{
                        position: "absolute",
                        bottom: 4,
                        width: 5,
                        height: 5,
                        borderRadius: 5,
                        backgroundColor: active
                          ? "white"
                          : key === ovulation
                            ? purple
                            : rose,
                      }}
                    />
                  )}
                </Pressable>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
export function Forecast() {
  const {
    data: { days },
    today,
  } = useDiary();
  const { next, ovulation, lengths, length } = cycle(days, today);
  if (!next)
    return (
      <T color={muted}>
        Marque “Início” no diário no primeiro dia da menstruação para ver
        previsões.
      </T>
    );
  return (
    <View style={s.card}>
      <T size={18} bold>
        Estimativas do ciclo
      </T>
      <T>
        Próxima menstruação · {label(next)}
        {next < today ? " (data passada)" : ""}
      </T>
      {ovulation && (
        <>
          <T>
            Janela fértil · {label(shift(ovulation, -5))} a {label(ovulation)}
          </T>
          <T>Ovulação · {label(ovulation)}</T>
        </>
      )}
      <T size={13} color={muted}>
        {lengths.length
          ? "Média de " +
            length +
            " dias em " +
            Math.min(6, lengths.length) +
            " ciclo(s)."
          : "Referência inicial de 28 dias até o próximo início."}{" "}
        As datas e fases podem variar. Não use como método contraceptivo.
      </T>
    </View>
  );
}
