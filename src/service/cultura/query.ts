import { useQuery } from "@tanstack/react-query";

import { listarCulturas } from "./service";

export const chaveConsultaCulturas = ["culturas"] as const;

export function useCulturas() {
  return useQuery({
    queryKey: chaveConsultaCulturas,
    queryFn: listarCulturas,
    staleTime: 1000 * 60 * 5,
  });
}
