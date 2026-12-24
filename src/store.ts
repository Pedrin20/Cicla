import { createContext, useContext } from "react";
import * as Auth from "expo-local-authentication";
import { type State } from "./model";
export async function authenticate() {
  try {
    return (
      await Auth.authenticateAsync({
        promptMessage: "Desbloquear Cicla",
        fallbackLabel: "Usar senha",
        cancelLabel: "Cancelar",
      })
    ).success;
  } catch {
    return false;
  }
}
export const Store = createContext<{
  data: State;
  today: string;
  date: string;
  select: (k: string) => void;
  save: (value: State) => Promise<boolean>;
  preview: boolean;
  toggleDemo: () => void;
} | null>(null);
export function useDiary() {
  return useContext(Store)!;
}
