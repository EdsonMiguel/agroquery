import { api } from "../../api/axios";
import type { CategoriaAgronomica } from "./dto";

export async function listarCategoriasAgronomicas(): Promise<
  CategoriaAgronomica[]
> {
  const { data } = await api.get<CategoriaAgronomica[]>(
    "/classes-categorias-agronomicas",
  );
  return data;
}
