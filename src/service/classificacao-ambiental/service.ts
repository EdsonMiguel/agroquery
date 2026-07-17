import { api } from "../../api/axios";
import type { ClassificacaoAmbiental } from "./dto";

export async function listarClassificacoesAmbientais(): Promise<
  ClassificacaoAmbiental[]
> {
  const { data } = await api.get<ClassificacaoAmbiental[]>(
    "/classificacoes-ambientais",
  );
  return data;
}
