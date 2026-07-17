import { api } from "../../api/axios";
import type { Cultura } from "./dto";

export async function listarCulturas(): Promise<Cultura[]> {
  const { data } = await api.get<Cultura[]>("/culturas");
  return data;
}
