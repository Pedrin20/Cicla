import { Platform } from "react-native";
import { printToFileAsync } from "expo-print";
import { shareAsync, isAvailableAsync } from "expo-sharing";
import { File } from "expo-file-system";
import { type Diary, fields, titles, summary, cycle, pattern } from "./model";
export async function exportReport(
  days: Diary,
  period: string,
  preview: boolean,
) {
  const dates = Object.keys(days).sort();
  const { starts, lengths } = cycle(days, dates.at(-1)!);
  const stats = summary(days)
    .map(
      ({ field, counts, total }) =>
        "<p><b>" +
        titles[field] +
        " (" +
        total +
        " dias)</b> · " +
        counts.map(([v, n]) => v + " × " + n).join(", ") +
        "</p>",
    )
    .join("");
  const rows = dates
    .map(
      (date) =>
        "<tr><td>" +
        date.split("-").reverse().join("/") +
        "</td><td>" +
        fields
          .filter((f) => days[date][f]?.length)
          .map((f) => titles[f] + " — " + days[date][f]!.join(", "))
          .join(" · ") +
        "</td></tr>",
    )
    .join("");
  const html =
    '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>body{font:14px/1.45 sans-serif;color:#39263f;margin:7%}h1,h2{color:#b33158}table{border-collapse:collapse}td{padding:9px;border-bottom:1px solid #ddd;vertical-align:top}td:first-child{white-space:nowrap}tr{break-inside:avoid}</style><body><h1>Cicla · ' +
    period +
    "</h1>" +
    (preview ? "<b>Demonstração com dados fictícios</b>" : "") +
    "<p>" +
    dates.length +
    " dias registrados. As contagens se referem aos dias anotados. Dias sem registro não indicam ausência de sintomas.</p><p>Intervalos entre inícios no período em dias — " +
    (lengths.join(", ") || "dados insuficientes") +
    "</p>" +
    stats +
    "<p>" +
    (pattern(days, starts) ?? "") +
    "</p><h2>Diário</h2><table>" +
    rows +
    "</table></body></html>";
  if (Platform.OS === "web") {
    const page = window.open("", "_blank");
    if (!page) throw new Error();
    page.document.write(html);
    page.document.close();
    page.print();
    return;
  }
  if (!(await isAvailableAsync())) throw new Error();
  const { uri } = await printToFileAsync({ html });
  try {
    await shareAsync(uri, {
      mimeType: "application/pdf",
      UTI: "com.adobe.pdf",
    });
  } finally {
    new File(uri).delete();
  }
}
