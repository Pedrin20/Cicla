import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { empty, type State, type Diary } from "./model";

const meta = "cicla.v1";
const options = {
  keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};
const get = (key: string) => SecureStore.getItemAsync(key, options);
const put = (key: string, data: unknown) =>
  SecureStore.setItemAsync(key, JSON.stringify(data), options);
const remove = (key: string) => SecureStore.deleteItemAsync(key, options);
type Index = Omit<State, "days"> & { months: string[] };
function blocks(month: string) {
  return Array.from({ length: 7 }, (_, i) => meta + "." + month + "." + i);
}
export async function read(): Promise<State> {
  if (Platform.OS === "web") return empty;
  const value = await get(meta);
  if (!value) return empty;
  const { hidden, locked, months }: Index = JSON.parse(value);
  const days: Diary = {};
  for (const month of months) {
    const parts = await Promise.all(blocks(month).map(get));
    for (const part of parts) if (part) Object.assign(days, JSON.parse(part));
  }
  return { days, hidden, locked };
}
export async function persist(before: State, after: State) {
  if (Platform.OS === "web") return;
  const { days, hidden, locked } = after;
  const months = [
    ...new Set(
      Object.keys({ ...before.days, ...days }).map((k) => k.slice(0, 7)),
    ),
  ];
  if (after === empty) {
    const raw = await get(meta);
    if (raw)
      for (const month of (JSON.parse(raw) as Index).months)
        await Promise.all(blocks(month).map(remove));
    await remove(meta);
    return;
  }
  // Index the month before writing so that interrupted writes can still be erased.
  const raw = await get(meta);
  const known: string[] = raw ? JSON.parse(raw).months : [];
  await put(meta, {
    hidden,
    locked,
    months: [...new Set([...known, ...months])],
  });
  const changed = Object.keys({ ...before.days, ...days }).filter(
    (k) => days[k] !== before.days[k],
  );
  const keyFor = (date: string) =>
    blocks(date.slice(0, 7))[Math.floor((Number(date.slice(-2)) - 1) / 5)];
  for (const key of new Set(changed.map(keyFor))) {
    const part = Object.fromEntries(
      Object.entries(days).filter(([date]) => keyFor(date) === key),
    );
    if (Object.keys(part).length) await put(key, part);
    else await remove(key);
  }
}
