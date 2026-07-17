import { useQuery } from "@tanstack/react-query";

import { listarFormulacoes } from "./service";

export const chaveConsultaFormulacoes = ["formulacoes"] as const;

export function useFormulacoes() {
  return useQuery({
    queryKey: chaveConsultaFormulacoes,
    queryFn: listarFormulacoes,
    staleTime: 1000 * 60 * 5,
  });
}
