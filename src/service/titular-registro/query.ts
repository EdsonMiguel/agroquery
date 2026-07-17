import { useQuery } from "@tanstack/react-query";

import { listarTitularesDeRegistro } from "./service";

export const chaveConsultaTitularesDeRegistro = [
  "titulares-de-registro",
] as const;

export function useTitularesDeRegistro() {
  return useQuery({
    queryKey: chaveConsultaTitularesDeRegistro,
    queryFn: listarTitularesDeRegistro,
    staleTime: 1000 * 60 * 5,
  });
}
