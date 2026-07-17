import { api } from "../../api/axios";
import type { Praga } from "./dto";

export async function listarPragas(): Promise<Praga[]> {
  const { data } = await api.get<Praga[]>("/pragas");
  return data;
}
