import { api } from "../../api/axios";
import type { NomeComumPlantaDaninha } from "./dto";

export async function listarNomesComunsDePlantasDaninhas(): Promise<
  NomeComumPlantaDaninha[]
> {
  const { data } = await api.get<NomeComumPlantaDaninha[]>(
    "/plantas-daninhas-nomes-comuns",
  );
  return data;
}
