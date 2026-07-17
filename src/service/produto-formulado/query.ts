import { useQuery } from "@tanstack/react-query";

import type { FiltrosBuscaProdutosFormulados } from "./dto";
import { buscarProdutosFormulados } from "./service";

export const chaveConsultaProdutosFormulados = [
  "produtos-formulados",
] as const;

export function useProdutosFormulados(
  filtros: FiltrosBuscaProdutosFormulados = {},
) {
  return useQuery({
    queryKey: [...chaveConsultaProdutosFormulados, filtros],
    queryFn: () => buscarProdutosFormulados(filtros),
    staleTime: 1000 * 60 * 5,
  });
}
