import { useQuery } from "@tanstack/react-query";

import { listarTecnicasDeAplicacao } from "./service";

export const chaveConsultaTecnicasDeAplicacao = [
  "tecnicas-de-aplicacao",
] as const;

export function useTecnicasDeAplicacao() {
  return useQuery({
    queryKey: chaveConsultaTecnicasDeAplicacao,
    queryFn: listarTecnicasDeAplicacao,
    staleTime: 1000 * 60 * 5,
  });
}
