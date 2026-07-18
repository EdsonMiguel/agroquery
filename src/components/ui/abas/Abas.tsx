export interface OpcaoAba<T extends string> {
  idAba: string;
  idPainel: string;
  rotulo: string;
  valor: T;
}

interface AbasProps<T extends string> {
  aoMudar: (valor: T) => void;
  ariaLabel: string;
  opcoes: OpcaoAba<T>[];
  valor: T;
}

export function Abas<T extends string>({
  aoMudar,
  ariaLabel,
  opcoes,
  valor,
}: AbasProps<T>) {
  return (
    <nav aria-label={ariaLabel} className="abas" role="tablist">
      {opcoes.map((opcao) => (
        <button
          aria-controls={opcao.idPainel}
          aria-selected={valor === opcao.valor}
          className="abas__opcao"
          id={opcao.idAba}
          key={opcao.valor}
          onClick={() => aoMudar(opcao.valor)}
          role="tab"
          type="button"
        >
          {opcao.rotulo}
        </button>
      ))}
    </nav>
  );
}
