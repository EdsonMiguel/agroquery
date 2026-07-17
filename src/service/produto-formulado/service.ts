import { api } from "../../api/axios";
import type {
  FiltrosBuscaProdutosFormulados,
  ProdutoFormulado,
} from "./dto";

export async function buscarProdutosFormulados(
  filtros: FiltrosBuscaProdutosFormulados = {},
): Promise<ProdutoFormulado[]> {
  const { data } = await api.get<ProdutoFormulado[]>(
    "/search/produtos-formulados",
    { params: filtros },
  );
  return data;
}
