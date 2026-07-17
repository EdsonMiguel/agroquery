import { useQuery } from "@tanstack/react-query";

import { listarClassificacoesAmbientais } from "./service";

export const chaveConsultaClassificacoesAmbientais = [
  "classificacoes-ambientais",
] as const;

export function useClassificacoesAmbientais() {
  return useQuery({
    queryKey: chaveConsultaClassificacoesAmbientais,
    queryFn: listarClassificacoesAmbientais,
    staleTime: 1000 * 60 * 5,
  });
}
