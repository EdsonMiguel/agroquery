import { api } from "../../api/axios";
import type { ClassificacaoToxicologica } from "./dto";

export async function listarClassificacoesToxicologicas(): Promise<
  ClassificacaoToxicologica[]
> {
  const { data } = await api.get<ClassificacaoToxicologica[]>(
    "/classificacoes-toxicologicas",
  );
  return data;
}
