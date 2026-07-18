import { api } from "../../api/axios";
import {
  criarPaginacao,
  type ResultadoPaginado,
} from "../paginacao";
import type {
  FiltrosBuscaProdutosFormulados,
  ProdutoFormulado,
} from "./dto";

export async function buscarProdutosFormulados(
  filtros: FiltrosBuscaProdutosFormulados = {},
): Promise<ResultadoPaginado<ProdutoFormulado>> {
  const { data, headers } = await api.get<ProdutoFormulado[]>(
    "/search/produtos-formulados",
    { params: filtros },
  );
  return {
    itens: data,
    paginacao: criarPaginacao(filtros.page ?? 1, (nome) => headers[nome]),
  };
}
