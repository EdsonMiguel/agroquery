import { useRef } from "react";

import { ListaDocumentosProduto } from "../documentos-produto";
import { ListaIngredientesDetalhados } from "../ingredientes-detalhados";
import { juntarValores, normalizarLista } from "../../lib/normalizacao";
import type { ProdutoTecnico } from "../../service/produto-tecnico";
import { Card, CampoDetalhe, Dialog, ListaValores, SecaoDetalhes } from "../ui";

interface CardProdutoTecnicoProps {
  produto: ProdutoTecnico;
}

export function CardProdutoTecnico({ produto }: CardProdutoTecnicoProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const marca = juntarValores(produto.marca_comercial) || "Sem marca comercial";
  const produtosVinculados = normalizarLista(
    produto.produto_formulado_vinculado,
  );

  return (
    <Card
      aoVerDetalhes={() => dialogRef.current?.showModal()}
      campos={[
        { rotulo: "Titular", valor: produto.titular_registro },
        {
          rotulo: "Categoria agronômica",
          valor:
            juntarValores(produto.classe_categoria_agronomica) ||
            "Não informado",
        },
        { rotulo: "Formulação", valor: produto.formulacao },
        {
          rotulo: "Ingredientes ativos",
          valor: juntarValores(produto.ingrediente_ativo) || "Não informado",
        },
      ]}
      categoria="Produto técnico"
      destaque={`Registro ${produto.numero_registro}`}
      titulo={marca}
    >
      <Dialog categoria="Produto técnico" referencia={dialogRef} titulo={marca}>
        <SecaoDetalhes titulo="Identificação">
          <CampoDetalhe rotulo="Número de registro">
            {produto.numero_registro}
          </CampoDetalhe>
          <CampoDetalhe rotulo="Marca comercial">
            <ListaValores valores={produto.marca_comercial} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Titular do registro">
            {produto.titular_registro}
          </CampoDetalhe>
          <CampoDetalhe rotulo="Classe e categoria agronômica">
            <ListaValores valores={produto.classe_categoria_agronomica} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Formulação">{produto.formulacao}</CampoDetalhe>
        </SecaoDetalhes>

        <SecaoDetalhes titulo="Composição">
          <CampoDetalhe rotulo="Ingredientes ativos">
            <ListaValores valores={produto.ingrediente_ativo} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Ingredientes ativos detalhados">
            <ListaIngredientesDetalhados
              ingredientes={produto.ingrediente_ativo_detalhado}
            />
          </CampoDetalhe>
        </SecaoDetalhes>

        <SecaoDetalhes titulo="Classificações">
          <CampoDetalhe rotulo="Classificação toxicológica">
            {produto.classificacao_toxicologica}
          </CampoDetalhe>
          <CampoDetalhe rotulo="Classificação ambiental">
            {produto.classificacao_ambiental}
          </CampoDetalhe>
        </SecaoDetalhes>

        <SecaoDetalhes titulo="Produtos formulados vinculados">
          <CampoDetalhe rotulo="Produtos">
            {produtosVinculados.length > 0 ? (
              <div className="produto-detalhe__lista">
                {produtosVinculados.map((produtoVinculado, indice) => (
                  <article
                    className="produto-detalhe__item"
                    key={`${produtoVinculado.numero_registro}-${indice}`}
                  >
                    <h4>
                      {juntarValores(produtoVinculado.marca_comercial) ||
                        "Sem marca comercial"}
                    </h4>
                    <dl>
                      <CampoDetalhe rotulo="Número de registro">
                        {produtoVinculado.numero_registro}
                      </CampoDetalhe>
                      <CampoDetalhe rotulo="Marcas comerciais">
                        <ListaValores
                          valores={produtoVinculado.marca_comercial}
                        />
                      </CampoDetalhe>
                      <CampoDetalhe rotulo="Titular do registro">
                        {produtoVinculado.titular_registro}
                      </CampoDetalhe>
                    </dl>
                  </article>
                ))}
              </div>
            ) : (
              "Nenhum produto formulado vinculado"
            )}
          </CampoDetalhe>
        </SecaoDetalhes>

        <SecaoDetalhes titulo="Documentos cadastrados">
          <CampoDetalhe rotulo="Documentos">
            <ListaDocumentosProduto documentos={produto.documento_cadastrado} />
          </CampoDetalhe>
        </SecaoDetalhes>

        <SecaoDetalhes titulo="Fonte">
          <CampoDetalhe rotulo="Cadastro no Agrofit">
            <a
              className="produto-detalhe__link"
              href={produto.url_agrofit}
              rel="noreferrer"
              target="_blank"
            >
              Acessar cadastro original
            </a>
          </CampoDetalhe>
        </SecaoDetalhes>
      </Dialog>
    </Card>
  );
}
