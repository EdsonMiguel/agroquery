import { api } from "../../api/axios";
import {
  criarPaginacao,
  type ResultadoPaginado,
} from "../paginacao";
import type { FiltrosBuscaProdutosTecnicos, ProdutoTecnico } from "./dto";

export async function buscarProdutosTecnicos(
  filtros: FiltrosBuscaProdutosTecnicos = {},
): Promise<ResultadoPaginado<ProdutoTecnico>> {
  const { data, headers } = await api.get<ProdutoTecnico[]>(
    "/search/produtos-tecnicos",
    { params: filtros },
  );
  return {
    itens: data,
    paginacao: criarPaginacao(filtros.page ?? 1, (nome) => headers[nome]),
  };
}
