import { normalizarTextos } from "../../../lib/normalizacao";

interface ListaValoresProps {
  mensagemVazia?: string;
  valores: unknown;
}

export function ListaValores({
  mensagemVazia = "Não informado",
  valores,
}: ListaValoresProps) {
  const lista = normalizarTextos(valores);

  if (lista.length === 0) {
    return <span className="ui-valor-vazio">{mensagemVazia}</span>;
  }

  return (
    <div className="ui-lista-valores">
      {lista.map((valor, indice) => (
        <span className="ui-lista-valores__item" key={`${valor}-${indice}`}>
          {valor}
        </span>
      ))}
    </div>
  );
}
