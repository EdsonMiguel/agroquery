interface ValorBooleanoProps {
  valor: boolean;
}

export function ValorBooleano({ valor }: ValorBooleanoProps) {
  return valor ? "Sim" : "Não";
}
