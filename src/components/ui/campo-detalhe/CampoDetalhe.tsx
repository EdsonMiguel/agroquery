import type { ReactNode } from "react";

interface CampoDetalheProps {
  children: ReactNode;
  rotulo: string;
}

export function CampoDetalhe({ children, rotulo }: CampoDetalheProps) {
  return (
    <div className="ui-campo-detalhe">
      <dt>{rotulo}</dt>
      <dd>{children}</dd>
    </div>
  );
}
