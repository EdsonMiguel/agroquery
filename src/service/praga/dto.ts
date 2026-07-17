export interface CulturaDaPraga {
  nome: string;
  url_agrofit: string;
}

export interface Praga {
  classificacao: string;
  nome_cientifico: string;
  nome_comum: string[];
  cultura: CulturaDaPraga[];
}
