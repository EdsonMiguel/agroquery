export function normalizarLista<T>(valor: T[] | T | null | undefined): T[] {
  if (Array.isArray(valor)) {
    return valor;
  }

  return valor === null || valor === undefined ? [] : [valor];
}

export function normalizarTextos(valor: unknown): string[] {
  const valores = Array.isArray(valor) ? valor : normalizarLista(valor);

  return valores.flatMap((item) => {
    if (typeof item === "string") {
      return item.trim() ? [item] : [];
    }

    if (typeof item === "number" || typeof item === "boolean") {
      return [String(item)];
    }

    if (
      item &&
      typeof item === "object" &&
      "nome" in item &&
      typeof item.nome === "string"
    ) {
      return [item.nome];
    }

    return [];
  });
}

export function juntarValores(valor: unknown, separador = ", ") {
  return normalizarTextos(valor).join(separador);
}
