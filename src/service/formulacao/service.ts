import { api } from "../../api/axios";
import type { Formulacao } from "./dto";

export async function listarFormulacoes(): Promise<Formulacao[]> {
  const { data } = await api.get<Formulacao[]>("/formulacoes");
  return data;
}
