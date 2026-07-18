import { useId, useState, type FormEvent, type MouseEvent } from "react";

import { normalizarLista, normalizarTextos } from "../../lib/normalizacao";
import { useCategoriasAgronomicas } from "../../service/categoria-agronomica";
import { useClassificacoesAmbientais } from "../../service/classificacao-ambiental";
import { useClassificacoesToxicologicas } from "../../service/classificacao-toxicologica";
import { useCulturas } from "../../service/cultura";
import { useFormulacoes } from "../../service/formulacao";
import { useIngredientesAtivos } from "../../service/ingrediente-ativo";
import { useMarcasComerciais } from "../../service/marca-comercial";
import { useModosDeAcao } from "../../service/modo-acao";
import { usePragas } from "../../service/praga";
import type { FiltrosBuscaProdutosFormulados } from "../../service/produto-formulado";
import type { FiltrosBuscaProdutosTecnicos } from "../../service/produto-tecnico";
import { useTecnicasDeAplicacao } from "../../service/tecnica-aplicacao";
import { useTitularesDeRegistro } from "../../service/titular-registro";
import { CampoAutocomplete, CampoSelect } from "../ui";

export type CategoriaProduto = "tecnicos" | "formulados";

const opcoesBooleanas = [
  { rotulo: "Todos", valor: "" },
  { rotulo: "Sim", valor: "true" },
  { rotulo: "Não", valor: "false" },
];

type FiltrosProdutosProps =
  | {
      aoAplicar: (filtros: FiltrosBuscaProdutosTecnicos) => void;
      categoria: "tecnicos";
      filtros: FiltrosBuscaProdutosTecnicos;
    }
  | {
      aoAplicar: (filtros: FiltrosBuscaProdutosFormulados) => void;
      categoria: "formulados";
      filtros: FiltrosBuscaProdutosFormulados;
    };

function opcoesUnicas(valores: Array<string | null | undefined>) {
  return [
    ...new Set(valores.filter((valor): valor is string => Boolean(valor))),
  ].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function obterTexto(formulario: FormData, campo: string) {
  return String(formulario.get(campo) ?? "").trim() || undefined;
}

function obterBooleano(formulario: FormData, campo: string) {
  const valor = obterTexto(formulario, campo);
  return valor === undefined ? undefined : valor === "true";
}

export function FiltrosProdutos(props: FiltrosProdutosProps) {
  const [filtrosVisiveis, setFiltrosVisiveis] = useState(true);
  const conteudoId = useId();
  const marcas = useMarcasComerciais();
  const titulares = useTitularesDeRegistro();
  const categorias = useCategoriasAgronomicas();
  const classificacoesAmbientais = useClassificacoesAmbientais();
  const classificacoesToxicologicas = useClassificacoesToxicologicas();
  const formulacoes = useFormulacoes();
  const ingredientes = useIngredientesAtivos();
  const culturas = useCulturas();
  const modosDeAcao = useModosDeAcao();
  const tecnicasDeAplicacao = useTecnicasDeAplicacao();
  const pragas = usePragas();

  const opcoesMarcas = opcoesUnicas(
    normalizarLista(marcas.data).map((item) => item.nome),
  );
  const opcoesTitulares = opcoesUnicas(
    normalizarLista(titulares.data).map((item) => item.nome),
  );
  const opcoesCategorias = opcoesUnicas(
    normalizarLista(categorias.data).map((item) => item.nome),
  );
  const opcoesClassificacoesAmbientais = opcoesUnicas(
    normalizarLista(classificacoesAmbientais.data).map((item) => item.nome),
  );
  const opcoesClassificacoesToxicologicas = opcoesUnicas(
    normalizarLista(classificacoesToxicologicas.data).map((item) => item.nome),
  );
  const opcoesFormulacoes = opcoesUnicas(
    normalizarLista(formulacoes.data).map((item) => item.nome),
  );
  const listaIngredientes = normalizarLista(ingredientes.data);
  const opcoesIngredientes = opcoesUnicas(
    listaIngredientes.map((item) => item.nome_comum),
  );
  const opcoesGruposQuimicos = opcoesUnicas(
    listaIngredientes.map((item) => item.grupo_quimico),
  );
  const opcoesCulturas = opcoesUnicas(
    normalizarLista(culturas.data).map((item) => item.nome),
  );
  const opcoesModosDeAcao = opcoesUnicas(
    normalizarLista(modosDeAcao.data).map((item) => item.nome),
  );
  const opcoesTecnicasDeAplicacao = opcoesUnicas(
    normalizarLista(tecnicasDeAplicacao.data).map((item) => item.nome),
  );
  const listaPragas = normalizarLista(pragas.data);
  const opcoesPragasCientificas = opcoesUnicas(
    listaPragas.map((item) => item.nome_cientifico),
  );
  const opcoesPragasComuns = opcoesUnicas(
    listaPragas.flatMap((item) => normalizarTextos(item.nome_comum)),
  );
  const filtrosAtuais = props.filtros as unknown as Record<string, unknown>;
  const valorInicial = (campo: string) => {
    const valor = filtrosAtuais[campo];
    return valor === undefined ? "" : String(valor);
  };

  function aplicarFiltros(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    const filtrosComuns = {
      q: obterTexto(formulario, "q"),
      numero_registro: obterTexto(formulario, "numero_registro"),
      marca_comercial: obterTexto(formulario, "marca_comercial"),
      titular_registro: obterTexto(formulario, "titular_registro"),
      classe_categoria_agronomica: obterTexto(
        formulario,
        "classe_categoria_agronomica",
      ),
      classificacao_ambiental: obterTexto(
        formulario,
        "classificacao_ambiental",
      ),
      classificacao_toxicologica: obterTexto(
        formulario,
        "classificacao_toxicologica",
      ),
      formulacao: obterTexto(formulario, "formulacao"),
      ingrediente_ativo: obterTexto(formulario, "ingrediente_ativo"),
      grupo_quimico: obterTexto(formulario, "grupo_quimico"),
      page: 1,
    };

    if (props.categoria === "tecnicos") {
      props.aoAplicar({
        ...filtrosComuns,
        produto_formulado_marca_comercial: obterTexto(
          formulario,
          "produto_formulado_marca_comercial",
        ),
        produto_formulado_numero_registro: obterTexto(
          formulario,
          "produto_formulado_numero_registro",
        ),
        produto_formulado_titular_registro: obterTexto(
          formulario,
          "produto_formulado_titular_registro",
        ),
      });
      return;
    }

    props.aoAplicar({
      ...filtrosComuns,
      praga_nome_cientifico: obterTexto(formulario, "praga_nome_cientifico"),
      praga_nome_comum: obterTexto(formulario, "praga_nome_comum"),
      cultura: obterTexto(formulario, "cultura"),
      modo_acao: obterTexto(formulario, "modo_acao"),
      tecnica_aplicacao: obterTexto(formulario, "tecnica_aplicacao"),
      produto_biologico: obterBooleano(formulario, "produto_biologico"),
      produto_agricultura_organica: obterBooleano(
        formulario,
        "produto_agricultura_organica",
      ),
      inflamavel: obterBooleano(formulario, "inflamavel"),
      corrosivo: obterBooleano(formulario, "corrosivo"),
    });
  }

  function limparFiltros(evento: MouseEvent<HTMLButtonElement>) {
    evento.currentTarget.form?.reset();
    if (props.categoria === "tecnicos") {
      props.aoAplicar({ page: 1 });
    } else {
      props.aoAplicar({ page: 1 });
    }
  }

  return (
    <form
      className={`filtros-produtos${
        filtrosVisiveis ? "" : " filtros-produtos--recolhidos"
      }`}
      onSubmit={aplicarFiltros}
    >
      <div className="filtros-produtos__cabecalho">
        <div>
          <h2>Filtros</h2>
          <p>Digite ou selecione uma sugestão dos campos disponíveis.</p>
        </div>
        <div className="filtros-produtos__acoes">
          {filtrosVisiveis && (
            <>
              <button
                className="filtros-produtos__limpar"
                onClick={limparFiltros}
                type="button"
              >
                Limpar
              </button>
              <button className="filtros-produtos__aplicar" type="submit">
                Aplicar filtros
              </button>
            </>
          )}
          <button
            aria-controls={conteudoId}
            aria-expanded={filtrosVisiveis}
            className="filtros-produtos__alternar"
            onClick={() => setFiltrosVisiveis((visivel) => !visivel)}
            type="button"
          >
            {filtrosVisiveis ? "Ocultar filtros" : "Exibir filtros"}
          </button>
        </div>
      </div>

      <div
        className="filtros-produtos__grade"
        hidden={!filtrosVisiveis}
        id={conteudoId}
      >
        <CampoAutocomplete
          defaultValue={valorInicial("q")}
          label="Busca livre"
          name="q"
          opcoes={[]}
          placeholder="Ex.: mosca branca"
        />
        <CampoAutocomplete
          defaultValue={valorInicial("numero_registro")}
          label="Número de registro"
          name="numero_registro"
          opcoes={[]}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("marca_comercial")}
          label="Marca comercial"
          name="marca_comercial"
          opcoes={opcoesMarcas}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("titular_registro")}
          label="Titular do registro"
          name="titular_registro"
          opcoes={opcoesTitulares}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("classe_categoria_agronomica")}
          label="Categoria agronômica"
          name="classe_categoria_agronomica"
          opcoes={opcoesCategorias}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("formulacao")}
          label="Formulação"
          name="formulacao"
          opcoes={opcoesFormulacoes}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("ingrediente_ativo")}
          label="Ingrediente ativo"
          name="ingrediente_ativo"
          opcoes={opcoesIngredientes}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("grupo_quimico")}
          label="Grupo químico"
          name="grupo_quimico"
          opcoes={opcoesGruposQuimicos}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("classificacao_ambiental")}
          label="Classificação ambiental"
          name="classificacao_ambiental"
          opcoes={opcoesClassificacoesAmbientais}
        />
        <CampoAutocomplete
          defaultValue={valorInicial("classificacao_toxicologica")}
          label="Classificação toxicológica"
          name="classificacao_toxicologica"
          opcoes={opcoesClassificacoesToxicologicas}
        />

        {props.categoria === "tecnicos" ? (
          <>
            <CampoAutocomplete
              defaultValue={valorInicial("produto_formulado_marca_comercial")}
              label="Marca do produto vinculado"
              name="produto_formulado_marca_comercial"
              opcoes={opcoesMarcas}
            />
            <CampoAutocomplete
              defaultValue={valorInicial("produto_formulado_numero_registro")}
              label="Registro do produto vinculado"
              name="produto_formulado_numero_registro"
              opcoes={[]}
            />
            <CampoAutocomplete
              defaultValue={valorInicial("produto_formulado_titular_registro")}
              label="Titular do produto vinculado"
              name="produto_formulado_titular_registro"
              opcoes={opcoesTitulares}
            />
          </>
        ) : (
          <>
            <CampoAutocomplete
              defaultValue={valorInicial("cultura")}
              label="Cultura"
              name="cultura"
              opcoes={opcoesCulturas}
            />
            <CampoAutocomplete
              defaultValue={valorInicial("praga_nome_cientifico")}
              label="Nome científico da praga"
              name="praga_nome_cientifico"
              opcoes={opcoesPragasCientificas}
            />
            <CampoAutocomplete
              defaultValue={valorInicial("praga_nome_comum")}
              label="Nome comum da praga"
              name="praga_nome_comum"
              opcoes={opcoesPragasComuns}
            />
            <CampoAutocomplete
              defaultValue={valorInicial("modo_acao")}
              label="Modo de ação"
              name="modo_acao"
              opcoes={opcoesModosDeAcao}
            />
            <CampoAutocomplete
              defaultValue={valorInicial("tecnica_aplicacao")}
              label="Técnica de aplicação"
              name="tecnica_aplicacao"
              opcoes={opcoesTecnicasDeAplicacao}
            />
            <CampoSelect
              defaultValue={valorInicial("produto_biologico")}
              label="Produto biológico"
              name="produto_biologico"
              opcoes={opcoesBooleanas}
            />
            <CampoSelect
              defaultValue={valorInicial("produto_agricultura_organica")}
              label="Agricultura orgânica"
              name="produto_agricultura_organica"
              opcoes={opcoesBooleanas}
            />
            <CampoSelect
              defaultValue={valorInicial("inflamavel")}
              label="Inflamável"
              name="inflamavel"
              opcoes={opcoesBooleanas}
            />
            <CampoSelect
              defaultValue={valorInicial("corrosivo")}
              label="Corrosivo"
              name="corrosivo"
              opcoes={opcoesBooleanas}
            />
          </>
        )}
      </div>
    </form>
  );
}
