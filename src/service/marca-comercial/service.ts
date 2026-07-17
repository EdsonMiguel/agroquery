import { api } from "../../api/axios";
import type { MarcaComercial } from "./dto";

export async function listarMarcasComerciais(): Promise<MarcaComercial[]> {
  const { data } = await api.get<MarcaComercial[]>("/marcas-comerciais");
  return data;
}
