import { api } from "../../api/axios";
import type { TecnicaAplicacao } from "./dto";

export async function listarTecnicasDeAplicacao(): Promise<
  TecnicaAplicacao[]
> {
  const { data } = await api.get<TecnicaAplicacao[]>(
    "/tecnicas-aplicacoes",
  );
  return data;
}
