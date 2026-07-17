import { useQuery } from "@tanstack/react-query";

import { listarIngredientesAtivos } from "./service";

export const chaveConsultaIngredientesAtivos = [
  "ingredientes-ativos",
] as const;

export function useIngredientesAtivos() {
  return useQuery({
    queryKey: chaveConsultaIngredientesAtivos,
    queryFn: listarIngredientesAtivos,
    staleTime: 1000 * 60 * 5,
  });
}
