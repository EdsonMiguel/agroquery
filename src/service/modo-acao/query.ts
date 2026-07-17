import { useQuery } from "@tanstack/react-query";

import { listarModosDeAcao } from "./service";

export const chaveConsultaModosDeAcao = ["modos-de-acao"] as const;

export function useModosDeAcao() {
  return useQuery({
    queryKey: chaveConsultaModosDeAcao,
    queryFn: listarModosDeAcao,
    staleTime: 1000 * 60 * 5,
  });
}
