import { normalizarLista } from "../../lib/normalizacao";
import { CampoDetalhe } from "../ui";

interface IngredienteDetalhado {
  concentracao: string;
  grupo_quimico: string;
  ingrediente_ativo: string;
  percentual: string;
  unidade_medida: string;
}

interface ListaIngredientesDetalhadosProps {
  ingredientes: IngredienteDetalhado[];
}

export function ListaIngredientesDetalhados({
  ingredientes,
}: ListaIngredientesDetalhadosProps) {
  const lista = normalizarLista(ingredientes);

  if (lista.length === 0) {
    return "Não informado";
  }

  return (
    <div className="produto-detalhe__lista">
      {lista.map((ingrediente, indice) => (
        <article
          className="produto-detalhe__item"
          key={`${ingrediente.ingrediente_ativo}-${indice}`}
        >
          <h4>{ingrediente.ingrediente_ativo}</h4>
          <dl>
            <CampoDetalhe rotulo="Grupo químico">
              {ingrediente.grupo_quimico}
            </CampoDetalhe>
            <CampoDetalhe rotulo="Concentração">
              {ingrediente.concentracao}
            </CampoDetalhe>
            <CampoDetalhe rotulo="Unidade de medida">
              {ingrediente.unidade_medida}
            </CampoDetalhe>
            <CampoDetalhe rotulo="Percentual">
              {ingrediente.percentual}
            </CampoDetalhe>
          </dl>
        </article>
      ))}
    </div>
  );
}
