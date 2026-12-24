# Cicla

MVP em português com Expo SDK 58, TypeScript e Expo Router. Não requer conta ou servidor. Use dados fictícios durante a validação.

## Executar

Com Node 24 e as dependências do package-lock.json instaladas, rode `npx expo start --go` e abra o QR Code em uma versão compatível do Expo Go. Para uma prévia sem persistência, use `npm run web`. Em uma cópia nova, restaure as dependências com `npm ci`.

Na primeira tela, escolha **Explorar com dados de exemplo**. Altere um sintoma no Diário e confira a aba Dados. O botão inferior encerra a demonstração e descarta suas alterações. Para começar com o histórico pessoal, abra Calendário, escolha a data e marque Início no Diário. Repita no primeiro dia de cada menstruação. Fluxo e Fim são marcações diárias. O app não preenche datas intermediárias.

O escudo abre as preferências, o bloqueio e a exclusão. O PDF inclui campos ocultos e é compartilhado pelo menu do sistema. Cópias exportadas ficam fora do controle do Cicla.

## Código e backend

- `src/app` contém as rotas. `src/app/_layout.tsx` controla o estado local, o bloqueio e a demonstração.
- `src/model.ts` contém os tipos State, Diary e Entry. Cada chave do diário é uma data civil local AAAA-MM-DD. Valores ausentes representam informações desconhecidas. Os valores de interface ainda estão em português. Definam códigos estáveis e versionados antes de expor um contrato de API.
- `src/storage.ts` concentra leitura e gravação local via SecureStore. Os blocos têm até cinco dias. O índice dos meses também fica no SecureStore. Avaliar migração para banco criptografado antes de suportar históricos extensos. O bloqueio protege a interface. Não impede capturas de tela.
- `src/app/(tabs)/guide.tsx` exibe respostas fixas com fontes. Para IA, combinar endpoint, autenticação, limites de uso e política de retenção. Manter chaves do provedor no servidor. Enviar somente a pergunta por padrão. Não incluir o diário automaticamente.
- Não há sincronização. Se for adicionada, separar preferências do aparelho dos registros, definir consentimento, revogação, conflitos e exclusão remota. Nunca sincronizar a demonstração.
- `src/report.ts` gera o relatório com dados de opções predefinidas. Escapar qualquer texto livre antes de adicioná-lo ao HTML no futuro.

## Limites

A previsão usa a média arredondada dos últimos seis intervalos disponíveis entre inícios. Antes do segundo início, usa 28 dias. A estimativa de ovulação subtrai 14 dias e a janela inclui os cinco dias anteriores. A regra não identifica ciclos atípicos, registros perdidos ou uso de contraceptivos hormonais. Não usar para evitar gravidez. Revisão clínica pendente.

O destaque de recorrência procura o primeiro sintoma repetido nos cinco dias anteriores a pelo menos dois dos últimos três ciclos completos do período selecionado. O denominador inclui dias com qualquer registro. Não mede risco nem compara taxas com o restante do ciclo.

## Validação

- `node --test tests/model.test.mjs`
- `npx tsc --noEmit`
- `npx expo lint`
- `npx expo export --platform android --platform ios --output-dir .expo/native`

Antes de distribuir, testar em Android e iOS o reinício com dados salvos, retorno do segundo plano, cancelamento da autenticação, exportação e abertura do PDF no destino, exclusão e reinício após exclusão. Testar Face ID em uma build própria. Revisar os alertas do npm audit e a privacidade no seletor de aplicativos.

