import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { FiltrosBuscaProdutosTecnicos } from "./dto";
import { buscarProdutosTecnicos } from "./service";

export const chaveConsultaProdutosTecnicos = ["produtos-tecnicos"] as const;

export function useProdutosTecnicos(
  filtros: FiltrosBuscaProdutosTecnicos = {},
  habilitado = true,
) {
  return useQuery({
    enabled: habilitado,
    placeholderData: keepPreviousData,
    queryKey: [...chaveConsultaProdutosTecnicos, filtros],
    queryFn: () => buscarProdutosTecnicos(filtros),
    staleTime: 1000 * 60 * 5,
  });
}
