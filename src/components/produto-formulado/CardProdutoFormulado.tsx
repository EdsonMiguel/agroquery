import { useRef } from "react";

import { ListaDocumentosProduto } from "../documentos-produto";
import { ListaIngredientesDetalhados } from "../ingredientes-detalhados";
import { juntarValores, normalizarLista } from "../../lib/normalizacao";
import type { ProdutoFormulado } from "../../service/produto-formulado";
import {
  Card,
  CampoDetalhe,
  Dialog,
  ListaValores,
  SecaoDetalhes,
  ValorBooleano,
} from "../ui";

interface CardProdutoFormuladoProps {
  produto: ProdutoFormulado;
}

export function CardProdutoFormulado({ produto }: CardProdutoFormuladoProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const marca = juntarValores(produto.marca_comercial) || "Sem marca comercial";
  const indicacoesDeUso = normalizarLista(produto.indicacao_uso);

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
      categoria="Produto formulado"
      destaque={`Registro ${produto.numero_registro}`}
      titulo={marca}
    >
      <Dialog
        categoria="Produto formulado"
        referencia={dialogRef}
        titulo={marca}
      >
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

        <SecaoDetalhes titulo="Composição e aplicação">
          <CampoDetalhe rotulo="Ingredientes ativos">
            <ListaValores valores={produto.ingrediente_ativo} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Ingredientes ativos detalhados">
            <ListaIngredientesDetalhados
              ingredientes={produto.ingrediente_ativo_detalhado}
            />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Modos de ação">
            <ListaValores valores={produto.modo_acao} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Técnicas de aplicação">
            <ListaValores valores={produto.tecnica_aplicacao} />
          </CampoDetalhe>
        </SecaoDetalhes>

        <SecaoDetalhes titulo="Indicações de uso">
          <CampoDetalhe rotulo="Culturas e pragas">
            {indicacoesDeUso.length > 0 ? (
              <div className="produto-detalhe__lista">
                {indicacoesDeUso.map((indicacao, indice) => (
                  <article
                    className="produto-detalhe__item"
                    key={`${indicacao.cultura}-${indicacao.praga_nome_cientifico}-${indice}`}
                  >
                    <h4>{indicacao.cultura}</h4>
                    <dl>
                      <CampoDetalhe rotulo="Nome científico da praga">
                        {indicacao.praga_nome_cientifico}
                      </CampoDetalhe>
                      <CampoDetalhe rotulo="Nomes comuns da praga">
                        <ListaValores valores={indicacao.praga_nome_comum} />
                      </CampoDetalhe>
                    </dl>
                  </article>
                ))}
              </div>
            ) : (
              "Não informado"
            )}
          </CampoDetalhe>
        </SecaoDetalhes>

        <SecaoDetalhes titulo="Classificações e características">
          <CampoDetalhe rotulo="Classificação toxicológica">
            {produto.classificacao_toxicologica}
          </CampoDetalhe>
          <CampoDetalhe rotulo="Classificação ambiental">
            {produto.classificacao_ambiental}
          </CampoDetalhe>
          <CampoDetalhe rotulo="Produto biológico">
            <ValorBooleano valor={produto.produto_biologico} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Permitido na agricultura orgânica">
            <ValorBooleano valor={produto.produto_agricultura_organica} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Inflamável">
            <ValorBooleano valor={produto.inflamavel} />
          </CampoDetalhe>
          <CampoDetalhe rotulo="Corrosivo">
            <ValorBooleano valor={produto.corrosivo} />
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
