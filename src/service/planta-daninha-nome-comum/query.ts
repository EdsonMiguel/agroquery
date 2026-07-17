import { useQuery } from "@tanstack/react-query";

import { listarNomesComunsDePlantasDaninhas } from "./service";

export const chaveConsultaNomesComunsDePlantasDaninhas = [
  "nomes-comuns-de-plantas-daninhas",
] as const;

export function useNomesComunsDePlantasDaninhas() {
  return useQuery({
    queryKey: chaveConsultaNomesComunsDePlantasDaninhas,
    queryFn: listarNomesComunsDePlantasDaninhas,
    staleTime: 1000 * 60 * 5,
  });
}
