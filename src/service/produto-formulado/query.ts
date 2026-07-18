import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { FiltrosBuscaProdutosFormulados } from "./dto";
import { buscarProdutosFormulados } from "./service";

export const chaveConsultaProdutosFormulados = [
  "produtos-formulados",
] as const;

export function useProdutosFormulados(
  filtros: FiltrosBuscaProdutosFormulados = {},
  habilitado = true,
) {
  return useQuery({
    enabled: habilitado,
    placeholderData: keepPreviousData,
    queryKey: [...chaveConsultaProdutosFormulados, filtros],
    queryFn: () => buscarProdutosFormulados(filtros),
    staleTime: 1000 * 60 * 5,
  });
}
