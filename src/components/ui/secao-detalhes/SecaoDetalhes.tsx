import type { ReactNode } from "react";

interface SecaoDetalhesProps {
  children: ReactNode;
  titulo: string;
}

export function SecaoDetalhes({ children, titulo }: SecaoDetalhesProps) {
  return (
    <section className="ui-secao-detalhes">
      <h3>{titulo}</h3>
      <dl>{children}</dl>
    </section>
  );
}
