import { gerarTokenAgrofit } from "../service/autenticacao";
import type { CredenciaisAgrofit } from "../service/autenticacao";

let tokenEmMemoria: string | null = null;
let solicitacaoTokenEmAndamento: Promise<string> | null = null;

function obterCredenciais(): CredenciaisAgrofit {
  const credenciais: CredenciaisAgrofit = {
    usuario: import.meta.env.VITE_AGROFIT_USERNAME,
    senha: import.meta.env.VITE_AGROFIT_PASSWORD,
    consumerKey: import.meta.env.VITE_AGROFIT_CONSUMER_KEY,
    consumerSecret: import.meta.env.VITE_AGROFIT_CONSUMER_SECRET,
  };

  const variaveisAusentes = [
    ["VITE_AGROFIT_USERNAME", credenciais.usuario],
    ["VITE_AGROFIT_PASSWORD", credenciais.senha],
    ["VITE_AGROFIT_CONSUMER_KEY", credenciais.consumerKey],
    ["VITE_AGROFIT_CONSUMER_SECRET", credenciais.consumerSecret],
  ]
    .filter(([, valor]) => !valor)
    .map(([nome]) => nome);

  if (variaveisAusentes.length > 0) {
    throw new Error(
      `Configure as variáveis de ambiente: ${variaveisAusentes.join(", ")}.`,
    );
  }

  return credenciais;
}

export function obterTokenAgrofit(): Promise<string> {
  if (tokenEmMemoria) {
    return Promise.resolve(tokenEmMemoria);
  }

  if (!solicitacaoTokenEmAndamento) {
    solicitacaoTokenEmAndamento = gerarTokenAgrofit(obterCredenciais())
      .then((token) => {
        tokenEmMemoria = token;
        return token;
      })
      .finally(() => {
        solicitacaoTokenEmAndamento = null;
      });
  }

  return solicitacaoTokenEmAndamento;
}

export function renovarTokenAgrofit(tokenRejeitado?: string): Promise<string> {
  if (!tokenRejeitado || tokenEmMemoria === tokenRejeitado) {
    tokenEmMemoria = null;
  }

  return obterTokenAgrofit();
}
