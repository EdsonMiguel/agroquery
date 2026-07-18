import { normalizarLista } from "../../lib/normalizacao";
import { CampoDetalhe } from "../ui";

interface DocumentoProduto {
  data_hora_inclusao?: string;
  data_inclusao: string;
  descricao: string;
  origem: string;
  tipo_documento: string;
  url: string;
}

interface ListaDocumentosProdutoProps {
  documentos: DocumentoProduto[];
}

export function ListaDocumentosProduto({
  documentos,
}: ListaDocumentosProdutoProps) {
  const lista = normalizarLista(documentos);

  if (lista.length === 0) {
    return "Nenhum documento cadastrado";
  }

  return (
    <div className="produto-detalhe__lista">
      {lista.map((documento, indice) => (
        <article
          className="produto-detalhe__item"
          key={`${documento.url}-${indice}`}
        >
          <h4>{documento.tipo_documento}</h4>
          <dl>
            <CampoDetalhe rotulo="Descrição">
              {documento.descricao}
            </CampoDetalhe>
            <CampoDetalhe rotulo="Data de inclusão">
              {documento.data_inclusao}
            </CampoDetalhe>
            {documento.data_hora_inclusao && (
              <CampoDetalhe rotulo="Data e hora de inclusão">
                {documento.data_hora_inclusao}
              </CampoDetalhe>
            )}
            <CampoDetalhe rotulo="Origem">{documento.origem}</CampoDetalhe>
            <CampoDetalhe rotulo="Arquivo">
              <a
                className="produto-detalhe__link"
                href={documento.url}
                rel="noreferrer"
                target="_blank"
              >
                Abrir documento
              </a>
            </CampoDetalhe>
          </dl>
        </article>
      ))}
    </div>
  );
}
