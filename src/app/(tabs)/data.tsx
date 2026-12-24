import { useState } from "react";
import { View, Platform } from "react-native";
import { useDiary } from "../../store";
import { cycle, label, summary, titles, pattern } from "../../model";
import { Page, s, T, Button, Chip, rose, muted, purple } from "../../ui";
import { Month } from "../../dates";
import { exportReport } from "../../report";
export default function Data() {
  const { today, data, preview } = useDiary();
  const [month, setMonth] = useState(today);
  const [all, setAll] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const days = all
    ? data.days
    : Object.fromEntries(
        Object.entries(data.days).filter(([d]) =>
          d.startsWith(month.slice(0, 7)),
        ),
      );
  const total = Object.keys(days).length;
  const { starts, lengths } = cycle(days, today);
  const insight = pattern(days, starts);
  return (
    <Page title="Meu corpo em dados">
      <View style={s.row}>
        <Chip
          name="Todo o histórico"
          active={all}
          onPress={() => setAll(true)}
        />
        <Chip name="Por mês" active={!all} onPress={() => setAll(false)} />
      </View>
      {!all && <Month date={month} move={setMonth} />}
      {!total ? (
        <T color={muted}>
          Sem registros neste período. Use o diário para acompanhar suas
          mudanças.
        </T>
      ) : (
        <>
          <View style={[s.card, { backgroundColor: "#F3EBFF" }]}>
            <T bold size={19} color={purple}>
              {total} dia(s) com registros
            </T>
            <T>
              {insight ??
                "As contagens incluem apenas os dias anotados. Registre sintomas e inícios de menstruação ao longo dos ciclos para identificar repetições."}
            </T>
          </View>
          <View style={s.card}>
            <T bold size={18}>
              Histórico dos ciclos
            </T>
            {starts.length < 2 && (
              <T color={muted}>
                Dois inícios no período permitem calcular a duração de um ciclo.
              </T>
            )}
            {starts
              .map((k, i) => (
                <View key={k} style={s.between}>
                  <T>
                    {label(k, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </T>
                  <T bold>{lengths[i] ? lengths[i] + " dias" : "Início"}</T>
                </View>
              ))
              .reverse()}
          </View>
          {summary(days).map(({ field, counts, total: n }) => (
            <View style={s.card} key={field}>
              <T bold size={18}>
                {titles[field]}
              </T>
              {counts.map(([v, num]) => (
                <View key={v} style={{ gap: 6 }}>
                  <View style={s.between}>
                    <T>{v}</T>
                    <T size={13} color={muted}>
                      {num} de {n} dias
                    </T>
                  </View>
                  <View
                    style={{
                      height: 8,
                      borderRadius: 5,
                      backgroundColor: "#F7EDF3",
                    }}
                  >
                    <View
                      style={{
                        width: ((num / n) * 100 + "%") as `${number}%`,
                        height: 8,
                        borderRadius: 5,
                        backgroundColor: field === "mood" ? purple : "#ED809D",
                      }}
                    />
                  </View>
                </View>
              ))}
            </View>
          ))}
          <T bold size={19}>
            Relatório para consulta
          </T>
          <T color={muted}>
            O relatório inclui todos os registros do período, inclusive campos
            ocultos. Confira o destino antes de compartilhar.
          </T>
          <Button
            disabled={busy}
            onPress={async () => {
              setBusy(true);
              setError(false);
              try {
                await exportReport(
                  days,
                  all
                    ? "Histórico completo"
                    : label(month, { month: "long", year: "numeric" }),
                  preview,
                );
              } catch {
                setError(true);
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy
              ? "Preparando…"
              : Platform.OS === "web"
                ? "Imprimir ou salvar PDF"
                : "Compartilhar PDF"}
          </Button>
          {error && (
            <T color={rose}>Não foi possível exportar neste dispositivo.</T>
          )}
        </>
      )}
    </Page>
  );
}
