import { api } from "../../api/axios";
import type { ModoAcao } from "./dto";

export async function listarModosDeAcao(): Promise<ModoAcao[]> {
  const { data } = await api.get<ModoAcao[]>("/modos-acoes");
  return data;
}
