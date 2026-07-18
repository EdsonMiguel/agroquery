interface PaginacaoProps {
  aoMudarPagina: (pagina: number) => void;
  paginaAtual: number;
  totalPaginas: number;
  totalRegistros?: number;
}

export function Paginacao({
  aoMudarPagina,
  paginaAtual,
  totalPaginas,
  totalRegistros = 0,
}: PaginacaoProps) {
  const inicio = Math.max(1, paginaAtual - 2);
  const fim = Math.min(totalPaginas, paginaAtual + 2);
  const paginas = Array.from(
    { length: fim - inicio + 1 },
    (_, indice) => inicio + indice,
  );

  return (
    <nav aria-label="Paginação" className="paginacao">
      <p className="paginacao__resumo">
        Página {paginaAtual} de {totalPaginas}
        {totalRegistros > 0 && <> · {totalRegistros} registros</>}
      </p>

      <div className="paginacao__controles">
        <button
          disabled={paginaAtual <= 1}
          onClick={() => aoMudarPagina(paginaAtual - 1)}
          type="button"
        >
          Anterior
        </button>

        {inicio > 1 && <span aria-hidden="true">…</span>}
        {paginas.map((pagina) => (
          <button
            aria-current={pagina === paginaAtual ? "page" : undefined}
            key={pagina}
            onClick={() => aoMudarPagina(pagina)}
            type="button"
          >
            {pagina}
          </button>
        ))}
        {fim < totalPaginas && <span aria-hidden="true">…</span>}

        <button
          disabled={paginaAtual >= totalPaginas}
          onClick={() => aoMudarPagina(paginaAtual + 1)}
          type="button"
        >
          Próxima
        </button>
      </div>
    </nav>
  );
}
