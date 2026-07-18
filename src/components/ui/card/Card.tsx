import type { ReactNode } from "react";

export interface CampoCard {
  rotulo: string;
  valor: ReactNode;
}

interface CardProps {
  aoVerDetalhes?: () => void;
  campos: CampoCard[];
  categoria: string;
  children?: ReactNode;
  destaque?: ReactNode;
  textoBotao?: string;
  titulo: ReactNode;
}

export function Card({
  aoVerDetalhes,
  campos,
  categoria,
  children,
  destaque,
  textoBotao = "Ver detalhes",
  titulo,
}: CardProps) {
  return (
    <article className="ui-card">
      <header className="ui-card__cabecalho">
        <div>
          <span className="ui-card__tipo">{categoria}</span>
          <h3>{titulo}</h3>
        </div>
        {destaque && <span className="ui-card__destaque">{destaque}</span>}
      </header>

      <dl className="ui-card__conteudo">
        {campos.map((campo) => (
          <div key={campo.rotulo}>
            <dt>{campo.rotulo}</dt>
            <dd>{campo.valor}</dd>
          </div>
        ))}
      </dl>

      {aoVerDetalhes && (
        <button
          aria-haspopup="dialog"
          className="ui-card__botao"
          onClick={aoVerDetalhes}
          type="button"
        >
          {textoBotao}
        </button>
      )}

      {children}
    </article>
  );
}
