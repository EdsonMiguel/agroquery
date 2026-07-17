import { api } from "../../api/axios";
import type { PlantaDaninha } from "./dto";

export async function listarPlantasDaninhas(): Promise<PlantaDaninha[]> {
  const { data } = await api.get<PlantaDaninha[]>("/plantas-daninhas");
  return data;
}
