import { Platform, View, Pressable } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { fields, titles, empty } from "../model";
import { useDiary, authenticate } from "../store";
import { Page, T, Button, Chip, s, rose, muted } from "../ui";
export default function Settings() {
  const { data, save, preview, today, select } = useDiary();
  const [confirm, setConfirm] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <Page>
      <View style={s.row}>
        <Pressable
          accessibilityLabel="Voltar"
          style={s.circle}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/")
          }
        >
          <ChevronLeft color={rose} />
        </Pressable>
        <T bold size={24}>
          Privacidade
        </T>
      </View>
      <View style={s.card}>
        <T bold size={18}>
          Meu diário
        </T>
        <T color={muted}>
          Escolha o que acompanhar além da menstruação. Ocultar um item preserva
          o histórico e os relatórios.
        </T>
        <View style={s.wrap}>
          {fields.slice(1).map((f) => (
            <Chip
              key={f}
              name={titles[f]}
              active={!data.hidden.includes(f)}
              onPress={() =>
                save({
                  ...data,
                  hidden: data.hidden.includes(f)
                    ? data.hidden.filter((x) => x !== f)
                    : [...data.hidden, f],
                })
              }
            />
          ))}
        </View>
      </View>
      <View style={s.card}>
        <T bold size={18}>
          Seus dados
        </T>
        <T>
          {preview
            ? "A demonstração usa dados fictícios e temporários."
            : Platform.OS === "web"
              ? "Na web os registros são temporários. Recarregar a página apaga a sessão."
              : "O Cicla guarda os registros neste aparelho com o SecureStore, sem sincronização, anúncios ou rastreadores. Use a opção de apagar antes de desinstalar."}
        </T>
        {!preview && Platform.OS !== "web" && (
          <>
            <Button
              soft
              onPress={async () => {
                if (await authenticate()) {
                  await save({ ...data, locked: !data.locked });
                  setMessage("");
                } else
                  setMessage(
                    "Não foi possível confirmar sua identidade. Verifique o bloqueio de tela do aparelho.",
                  );
              }}
            >
              {data.locked
                ? "Desativar bloqueio"
                : "Ativar bloqueio do aparelho"}
            </Button>
            <T size={13} color={muted}>
              Ao voltar do segundo plano, use a biometria ou senha disponível no
              aparelho. O Face ID exige uma versão própria do app.
            </T>
          </>
        )}
        <Button soft onPress={() => router.push("/data")}>
          Relatórios e exportação
        </Button>
        {!preview &&
          (confirm ? (
            <>
              <T bold>
                Excluir todo o histórico e as preferências? Essa ação é
                permanente.
              </T>
              <Button
                onPress={async () => {
                  if (data.locked && !(await authenticate())) return;
                  if (await save(empty)) {
                    setConfirm(false);
                    select(today);
                    setMessage("Dados apagados.");
                  }
                }}
              >
                Confirmar exclusão
              </Button>
              <Button soft onPress={() => setConfirm(false)}>
                Cancelar
              </Button>
            </>
          ) : (
            <Button soft onPress={() => setConfirm(true)}>
              Apagar meus dados
            </Button>
          ))}
        {!!message && <T color={rose}>{message}</T>}
      </View>
    </Page>
  );
}
