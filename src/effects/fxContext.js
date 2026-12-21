import { createContext, useContext } from "react";

export const FxContext = createContext(null);

/** Accès aux effets de fête (confettis, neige, traîneau, bandeau, vibration). */
export function useFx() {
  const fx = useContext(FxContext);
  if (!fx) throw new Error("useFx doit être utilisé dans <FxProvider>");
  return fx;
}
