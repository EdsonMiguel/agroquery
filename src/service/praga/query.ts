import { useQuery } from "@tanstack/react-query";

import { listarPragas } from "./service";

export const chaveConsultaPragas = ["pragas"] as const;

export function usePragas() {
  return useQuery({
    queryKey: chaveConsultaPragas,
    queryFn: listarPragas,
    staleTime: 1000 * 60 * 5,
  });
}
