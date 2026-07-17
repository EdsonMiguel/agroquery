import { api } from "../../api/axios";
import type { IngredienteAtivo } from "./dto";

export async function listarIngredientesAtivos(): Promise<IngredienteAtivo[]> {
  const { data } = await api.get<IngredienteAtivo[]>(
    "/ingredientes-ativos",
  );
  return data;
}
