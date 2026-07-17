import { useQuery } from "@tanstack/react-query";

import type { FiltrosBuscaProdutosTecnicos } from "./dto";
import { buscarProdutosTecnicos } from "./service";

export const chaveConsultaProdutosTecnicos = ["produtos-tecnicos"] as const;

export function useProdutosTecnicos(
  filtros: FiltrosBuscaProdutosTecnicos = {},
) {
  return useQuery({
    queryKey: [...chaveConsultaProdutosTecnicos, filtros],
    queryFn: () => buscarProdutosTecnicos(filtros),
    staleTime: 1000 * 60 * 5,
  });
}
