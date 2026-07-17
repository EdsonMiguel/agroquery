import { useQuery } from "@tanstack/react-query";

import { listarPlantasDaninhas } from "./service";

export const chaveConsultaPlantasDaninhas = ["plantas-daninhas"] as const;

export function usePlantasDaninhas() {
  return useQuery({
    queryKey: chaveConsultaPlantasDaninhas,
    queryFn: listarPlantasDaninhas,
    staleTime: 1000 * 60 * 5,
  });
}
