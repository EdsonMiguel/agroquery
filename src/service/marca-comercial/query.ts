import { useQuery } from "@tanstack/react-query";

import { listarMarcasComerciais } from "./service";

export const chaveConsultaMarcasComerciais = [
  "marcas-comerciais",
] as const;

export function useMarcasComerciais() {
  return useQuery({
    queryKey: chaveConsultaMarcasComerciais,
    queryFn: listarMarcasComerciais,
    staleTime: 1000 * 60 * 5,
  });
}
