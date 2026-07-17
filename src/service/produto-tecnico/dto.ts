export interface IngredienteAtivoDetalhado {
  ingrediente_ativo: string;
  grupo_quimico: string;
  concentracao: string;
  unidade_medida: string;
  percentual: string;
}

export interface DocumentoCadastrado {
  descricao: string;
  tipo_documento: string;
  data_inclusao: string;
  url: string;
  origem: string;
}

export interface ProdutoFormuladoVinculado {
  marca_comercial: string[];
  numero_registro: string;
  titular_registro: string;
}

export interface ProdutoTecnico {
  numero_registro: string;
  marca_comercial: string[];
  titular_registro: string;
  classe_categoria_agronomica: string[];
  ingrediente_ativo: string[];
  classificacao_toxicologica: string;
  classificacao_ambiental: string;
  formulacao: string;
  ingrediente_ativo_detalhado: IngredienteAtivoDetalhado[];
  documento_cadastrado: DocumentoCadastrado[];
  produto_formulado_vinculado: ProdutoFormuladoVinculado[];
  url_agrofit: string;
}

export interface FiltrosBuscaProdutosTecnicos {
  q?: string;
  numero_registro?: string;
  marca_comercial?: string;
  titular_registro?: string;
  classe_categoria_agronomica?: string;
  classificacao_ambiental?: string;
  classificacao_toxicologica?: string;
  formulacao?: string;
  ingrediente_ativo?: string;
  grupo_quimico?: string;
  produto_formulado_marca_comercial?: string;
  produto_formulado_numero_registro?: string;
  produto_formulado_titular_registro?: string;
  page?: number;
}
