import { useQuery } from "@tanstack/react-query";

import { listarCategoriasAgronomicas } from "./service";

export const chaveConsultaCategoriasAgronomicas = [
  "categorias-agronomicas",
] as const;

export function useCategoriasAgronomicas() {
  return useQuery({
    queryKey: chaveConsultaCategoriasAgronomicas,
    queryFn: listarCategoriasAgronomicas,
    staleTime: 1000 * 60 * 5,
  });
}
