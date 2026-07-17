export interface IngredienteAtivoDetalhado {
  ingrediente_ativo: string;
  grupo_quimico: string;
  concentracao: string;
  unidade_medida: string;
  percentual: string;
}

export interface IndicacaoUso {
  cultura: string;
  praga_nome_cientifico: string;
  praga_nome_comum: string[];
}

export interface DocumentoCadastrado {
  descricao: string;
  tipo_documento: string;
  data_inclusao: string;
  url: string;
  origem: string;
  data_hora_inclusao?: string;
}

export interface ProdutoFormulado {
  numero_registro: string;
  marca_comercial: string[];
  titular_registro: string;
  produto_biologico: boolean;
  classe_categoria_agronomica: string[];
  formulacao: string;
  ingrediente_ativo: string[];
  ingrediente_ativo_detalhado: IngredienteAtivoDetalhado[];
  modo_acao: string[];
  tecnica_aplicacao: string[];
  indicacao_uso: IndicacaoUso[];
  classificacao_toxicologica: string;
  classificacao_ambiental: string;
  inflamavel: boolean;
  corrosivo: boolean;
  documento_cadastrado: DocumentoCadastrado[];
  produto_agricultura_organica: boolean;
  url_agrofit: string;
}

export interface FiltrosBuscaProdutosFormulados {
  q?: string;
  praga_nome_cientifico?: string;
  praga_nome_comum?: string;
  numero_registro?: string;
  marca_comercial?: string;
  titular_registro?: string;
  cultura?: string;
  classe_categoria_agronomica?: string;
  classificacao_ambiental?: string;
  classificacao_toxicologica?: string;
  formulacao?: string;
  ingrediente_ativo?: string;
  grupo_quimico?: string;
  modo_acao?: string;
  tecnica_aplicacao?: string;
  produto_biologico?: boolean;
  produto_agricultura_organica?: boolean;
  inflamavel?: boolean;
  corrosivo?: boolean;
  page?: number;
}
