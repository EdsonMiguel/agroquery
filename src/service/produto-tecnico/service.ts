import { api } from "../../api/axios";
import type { FiltrosBuscaProdutosTecnicos, ProdutoTecnico } from "./dto";

export async function buscarProdutosTecnicos(
  filtros: FiltrosBuscaProdutosTecnicos = {},
): Promise<ProdutoTecnico[]> {
  const { data } = await api.get<ProdutoTecnico[]>(
    "/search/produtos-tecnicos",
    { params: filtros },
  );
  return data;
}
