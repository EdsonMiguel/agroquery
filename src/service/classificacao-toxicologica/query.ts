import { useQuery } from "@tanstack/react-query";

import { listarClassificacoesToxicologicas } from "./service";

export const chaveConsultaClassificacoesToxicologicas = [
  "classificacoes-toxicologicas",
] as const;

export function useClassificacoesToxicologicas() {
  return useQuery({
    queryKey: chaveConsultaClassificacoesToxicologicas,
    queryFn: listarClassificacoesToxicologicas,
    staleTime: 1000 * 60 * 5,
  });
}
