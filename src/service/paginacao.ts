export interface Paginacao {
  paginaAtual: number;
  tamanhoPagina: number;
  totalPaginas: number;
  totalRegistros: number;
}

export interface ResultadoPaginado<T> {
  itens: T[];
  paginacao: Paginacao;
}

function converterNumero(valor: unknown, valorPadrao: number) {
  const numero = Number(valor);
  return Number.isFinite(numero) ? numero : valorPadrao;
}

export function criarPaginacao(
  paginaAtual: number,
  obterCabecalho: (nome: string) => unknown,
): Paginacao {
  return {
    paginaAtual,
    tamanhoPagina: converterNumero(obterCabecalho("x-page-size"), 0),
    totalPaginas: Math.max(
      1,
      converterNumero(obterCabecalho("x-pages"), 1),
    ),
    totalRegistros: converterNumero(obterCabecalho("x-records-count"), 0),
  };
}
