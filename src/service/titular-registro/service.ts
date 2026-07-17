import { api } from "../../api/axios";
import type { TitularRegistro } from "./dto";

export async function listarTitularesDeRegistro(): Promise<TitularRegistro[]> {
  const { data } = await api.get<TitularRegistro[]>(
    "/titulares-registros",
  );
  return data;
}
