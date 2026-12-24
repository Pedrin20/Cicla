export const groups = {
  flow: ["Início", "Fluxo", "Fim"],
  mood: ["Feliz", "Calma", "Cansada", "Triste", "Irritada"],
  cramps: ["Leve", "Moderada", "Forte"],
  symptoms: ["Dor de cabeça", "Acne", "Inchaço", "Náusea", "Dor nas costas"],
  energy: ["Baixa", "Média", "Alta"],
  sleep: ["Ruim", "Regular", "Bom"],
};
export const titles = {
  flow: "Menstruação",
  mood: "Humor",
  cramps: "Cólica",
  symptoms: "Outros sintomas",
  energy: "Energia",
  sleep: "Sono",
};
export type Field = keyof typeof groups;
export const fields = Object.keys(groups) as Field[];
export type Entry = Partial<Record<Field, string[]>>;
export type Diary = Record<string, Entry>;
export type State = { days: Diary; hidden: Field[]; locked: boolean };
export const empty: State = { days: {}, hidden: [], locked: false };
export const todayKey = () => {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
};
export const shift = (key: string, n: number) =>
  new Date(Date.parse(key) + n * 86400000).toISOString().slice(0, 10);
export const diff = (a: string, b: string) =>
  (Date.parse(a) - Date.parse(b)) / 86400000;
export const label = (
  key: string,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" },
) =>
  new Date(key)
    .toLocaleDateString("pt-BR", { ...options, timeZone: "UTC" })
    .replaceAll(".", "");
export const monthOf = (key: string) => key.slice(0, 7) + "-01";
export function changeMonth(key: string, n: number) {
  const d = new Date(monthOf(key));
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 10);
}
export function cycle(days: Diary, date: string) {
  const starts = Object.keys(days)
    .filter((k) => days[k].flow?.includes("Início") && k <= date)
    .sort();
  const last = starts.at(-1);
  const lengths = starts.slice(1).map((s, i) => diff(s, starts[i]));
  const recent = lengths.slice(-6);
  const length = recent.length
    ? Math.round(recent.reduce((a, b) => a + b, 0) / recent.length)
    : 28;
  const day = last ? diff(date, last) + 1 : 0;
  const next = last ? shift(last, length) : undefined;
  const ovulation = next && length > 14 ? shift(next, -14) : undefined;
  const phase = days[date]?.flow
    ? "Menstruação"
    : !last
      ? "Meu ciclo"
      : day > length
        ? "Rever datas"
        : !ovulation
          ? "Ciclo em curso"
          : date === ovulation
            ? "Ovulação estimada"
            : date < ovulation
              ? "Fase folicular"
              : "Fase lútea";
  return { starts, lengths, length, day, next, ovulation, phase };
}
export function demo(today: string): State {
  const days: Diary = {};
  for (const offset of [97, 69, 40, 12]) {
    for (let i = 0; i <= Math.min(offset, 26); i += 2) {
      const mood = groups.mood[(offset + i) % 5];
      days[shift(today, i - offset)] = {
        mood: [mood],
        sleep: [i < 4 ? "Regular" : "Bom"],
        energy: [i < 4 ? "Baixa" : "Alta"],
        ...(!i
          ? { flow: ["Início"], cramps: ["Moderada"] }
          : i === 2
            ? { flow: ["Fluxo"], cramps: ["Leve"] }
            : i === 4
              ? { flow: ["Fim"] }
              : i >= 24
                ? { symptoms: ["Dor de cabeça"] }
                : {}),
      };
    }
  }
  return { ...empty, days };
}
export function summary(days: Diary) {
  const records = Object.values(days);
  return fields
    .filter((f) => f !== "flow")
    .flatMap((f) => {
      const values = records.flatMap((d) => d[f] ?? []);
      const counts = groups[f]
        .map((v) => [v, values.filter((x) => x === v).length] as const)
        .filter(([, n]) => n)
        .sort((a, b) => b[1] - a[1]);
      const total = records.filter((d) => d[f]?.length).length;
      return counts.length ? [{ field: f, total, counts }] : [];
    });
}
export function pattern(days: Diary, starts: string[]) {
  const windows = starts.slice(-4);
  if (windows.length < 3) return;
  const runs = windows
    .slice(1)
    .map((s, i) =>
      Object.keys(days).filter(
        (k) => k >= windows[i] && k < s && diff(s, k) <= 5,
      ),
    );
  const symptoms = ["Cólica", ...groups.symptoms];
  for (const symptom of symptoms) {
    const counts = runs.map(
      (run) =>
        run.filter((k) =>
          symptom === "Cólica"
            ? days[k].cramps?.length
            : days[k].symptoms?.includes(symptom),
        ).length,
    );
    const hits = counts.filter(Boolean).length;
    if (hits >= 2)
      return (
        symptom +
        " apareceu em " +
        counts.reduce((a, b) => a + b, 0) +
        " de " +
        runs.flat().length +
        " dias registrados nos cinco dias anteriores à menstruação, em " +
        hits +
        " de " +
        runs.length +
        " ciclos. Dias sem registro ficam de fora. Isso não indica causa."
      );
  }
}
