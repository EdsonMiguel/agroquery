import { useId, type ReactNode, type RefObject } from "react";

interface DialogProps {
  categoria?: string;
  children: ReactNode;
  referencia: RefObject<HTMLDialogElement | null>;
  textoFechar?: string;
  titulo: ReactNode;
}

export function Dialog({
  categoria,
  children,
  referencia,
  textoFechar = "Fechar detalhes",
  titulo,
}: DialogProps) {
  const tituloId = useId();

  return (
    <dialog aria-labelledby={tituloId} className="ui-dialog" ref={referencia}>
      <header className="ui-dialog__cabecalho">
        <div>
          {categoria && <span className="ui-card__tipo">{categoria}</span>}
          <h2 id={tituloId}>{titulo}</h2>
        </div>
        <form method="dialog">
          <button
            aria-label={textoFechar}
            className="ui-dialog__fechar ui-dialog__fechar--icone"
            type="submit"
          >
            ×
          </button>
        </form>
      </header>

      <div className="ui-dialog__conteudo">
        {children}
        <form className="ui-dialog__rodape" method="dialog">
          <button className="ui-dialog__fechar" type="submit">
            {textoFechar}
          </button>
        </form>
      </div>
    </dialog>
  );
}
