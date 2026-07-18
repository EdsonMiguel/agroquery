import { useState } from "react";

import {
  FiltrosProdutos,
  type CategoriaProduto,
} from "./components/filtros-produtos";
import { CardProdutoFormulado } from "./components/produto-formulado";
import { CardProdutoTecnico } from "./components/produto-tecnico";
import { Abas, Paginacao, type OpcaoAba } from "./components/ui";
import {
  type FiltrosBuscaProdutosFormulados,
  useProdutosFormulados,
} from "./service/produto-formulado";
import {
  type FiltrosBuscaProdutosTecnicos,
  useProdutosTecnicos,
} from "./service/produto-tecnico";

const opcoesCategoria: OpcaoAba<CategoriaProduto>[] = [
  {
    idAba: "aba-produtos-formulados",
    idPainel: "painel-produtos-formulados",
    rotulo: "Produtos formulados",
    valor: "formulados",
  },
  {
    idAba: "aba-produtos-tecnicos",
    idPainel: "painel-produtos-tecnicos",
    rotulo: "Produtos técnicos",
    valor: "tecnicos",
  },
];

export default function App() {
  const [categoria, setCategoria] = useState<CategoriaProduto>("tecnicos");
  const [filtrosTecnicos, setFiltrosTecnicos] =
    useState<FiltrosBuscaProdutosTecnicos>({ page: 1 });
  const [filtrosFormulados, setFiltrosFormulados] =
    useState<FiltrosBuscaProdutosFormulados>({ page: 1 });
  const produtosFormulados = useProdutosFormulados(
    filtrosFormulados,
    categoria === "formulados",
  );
  const produtosTecnicos = useProdutosTecnicos(
    filtrosTecnicos,
    categoria === "tecnicos",
  );

  return (
    <main className="pagina-produtos">
      <header className="pagina-produtos__cabecalho">
        <h1>AgroQuery</h1>
        <p>Consulte produtos formulados e técnicos registrados no Agrofit.</p>
      </header>

      <Abas
        aoMudar={setCategoria}
        ariaLabel="Categoria de produto"
        opcoes={opcoesCategoria}
        valor={categoria}
      />

      {categoria === "tecnicos" ? (
        <section
          aria-labelledby="aba-produtos-tecnicos"
          className="pagina-produtos__secao"
          id="painel-produtos-tecnicos"
          role="tabpanel"
        >
          <FiltrosProdutos
            aoAplicar={setFiltrosTecnicos}
            categoria="tecnicos"
            filtros={filtrosTecnicos}
          />

          <div className="pagina-produtos__titulo">
            <h2>Produtos técnicos</h2>
            {produtosTecnicos.isFetching && <span>Atualizando...</span>}
          </div>

          {produtosTecnicos.isPending && (
            <p className="pagina-produtos__estado">
              Carregando produtos técnicos...
            </p>
          )}

          {produtosTecnicos.isError && (
            <p className="pagina-produtos__estado pagina-produtos__estado--erro">
              Erro ao carregar produtos técnicos:{" "}
              {produtosTecnicos.error.message}
            </p>
          )}

          {produtosTecnicos.isSuccess &&
            (produtosTecnicos.data.itens.length > 0 ? (
              <>
                <div className="produto-grade">
                  {produtosTecnicos.data.itens.map((produto) => (
                    <CardProdutoTecnico
                      key={produto.numero_registro}
                      produto={produto}
                    />
                  ))}
                </div>
                <Paginacao
                  aoMudarPagina={(page) =>
                    setFiltrosTecnicos((filtros) => ({ ...filtros, page }))
                  }
                  {...produtosTecnicos.data.paginacao}
                />
              </>
            ) : (
              <p className="pagina-produtos__estado">
                Nenhum produto técnico encontrado.
              </p>
            ))}
        </section>
      ) : (
        <section
          aria-labelledby="aba-produtos-formulados"
          className="pagina-produtos__secao"
          id="painel-produtos-formulados"
          role="tabpanel"
        >
          <FiltrosProdutos
            aoAplicar={setFiltrosFormulados}
            categoria="formulados"
            filtros={filtrosFormulados}
          />

          <div className="pagina-produtos__titulo">
            <h2>Produtos formulados</h2>
            {produtosFormulados.isFetching && <span>Atualizando...</span>}
          </div>

          {produtosFormulados.isPending && (
            <p className="pagina-produtos__estado">
              Carregando produtos formulados...
            </p>
          )}

          {produtosFormulados.isError && (
            <p className="pagina-produtos__estado pagina-produtos__estado--erro">
              Erro ao carregar produtos formulados:{" "}
              {produtosFormulados.error.message}
            </p>
          )}

          {produtosFormulados.isSuccess &&
            (produtosFormulados.data.itens.length > 0 ? (
              <>
                <div className="produto-grade">
                  {produtosFormulados.data.itens.map((produto) => (
                    <CardProdutoFormulado
                      key={produto.numero_registro}
                      produto={produto}
                    />
                  ))}
                </div>
                <Paginacao
                  aoMudarPagina={(page) =>
                    setFiltrosFormulados((filtros) => ({ ...filtros, page }))
                  }
                  {...produtosFormulados.data.paginacao}
                />
              </>
            ) : (
              <p className="pagina-produtos__estado">
                Nenhum produto formulado encontrado.
              </p>
            ))}
        </section>
      )}
    </main>
  );
}
