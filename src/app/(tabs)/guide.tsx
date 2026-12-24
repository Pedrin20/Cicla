import { View, Linking, Pressable } from "react-native";
import { useState } from "react";
import { Page, T, s, rose, muted, Bloom } from "../../ui";
const questions = [
  [
    "Por que sinto cólicas?",
    "No início da menstruação, o útero se contrai para eliminar o revestimento interno. Isso pode causar dor. Se a dor for intensa ou pior que o habitual e não melhorar com analgésicos, procure atendimento urgente.",
    "NHS",
    "https://www.nhs.uk/symptoms/period-pain/",
  ],
  [
    "Como o Cicla estima a ovulação?",
    "Usamos 14 dias antes da próxima menstruação prevista e destacamos também os cinco dias anteriores. A ovulação pode variar mesmo em ciclos regulares. O calendário não confirma ovulação nem identifica dias seguros para evitar gravidez.",
    "Mayo Clinic",
    "https://www.mayoclinic.org/healthy-lifestyle/getting-pregnant/expert-answers/ovulation-signs/faq-20058000",
  ],
  [
    "Como contar os dias do ciclo?",
    "O primeiro dia da menstruação é o dia 1. O ciclo termina na véspera da menstruação seguinte. Marque “Início” apenas no primeiro dia de cada menstruação.",
    "NHS",
    "https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/",
  ],
];
export default function Guide() {
  const [active, setActive] = useState(0);
  return (
    <Page title="Guia do ciclo">
      <View style={s.row}>
        <Bloom />
        <T style={{ flex: 1 }}>
          Perguntas frequentes para entender seus registros.
        </T>
      </View>
      {questions.map(([q, a, source, url], i) => (
        <View style={s.card} key={q}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: i === active }}
            style={s.row}
            onPress={() => setActive(i === active ? -1 : i)}
          >
            <T style={{ flex: 1 }} bold size={17}>
              {q}
            </T>
            <T color={rose} size={23}>
              {active === i ? "−" : "+"}
            </T>
          </Pressable>
          {i === active && (
            <>
              <T style={{ lineHeight: 23 }}>{a}</T>
              <Pressable
                accessibilityRole="link"
                onPress={() => Linking.openURL(url)}
              >
                <T color={rose} bold>
                  Fonte · {source} ↗
                </T>
              </Pressable>
            </>
          )}
        </View>
      ))}
      <T color={muted}>
        Conteúdo educativo pré-escrito. Não oferece diagnóstico nem substitui
        uma consulta.
      </T>
    </Page>
  );
}
