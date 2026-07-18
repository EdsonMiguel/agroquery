import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

interface ConfiguracaoComNovaTentativa extends InternalAxiosRequestConfig {
  _novaTentativaAutenticacao?: boolean;
}

const urlApiExterna = import.meta.env.VITE_AGROQUERY_API_URL?.replace(
  /\/$/,
  "",
);

export const api = axios.create({
  baseURL: urlApiExterna || "/api-embrapa/agrofit/v1",
});

function configurarAutenticacaoLocal(): void {
  api.interceptors.request.use(async (configuracao) => {
    const { obterTokenAgrofit } = await import("./autenticacao");
    const token = await obterTokenAgrofit();

    configuracao.headers.set("Authorization", `Bearer ${token}`);

    return configuracao;
  });

  api.interceptors.response.use(
    (resposta) => resposta,
    async (erro: AxiosError) => {
      const configuracao = erro.config as
        ConfiguracaoComNovaTentativa | undefined;

      if (
        erro.response?.status !== 401 ||
        !configuracao ||
        configuracao._novaTentativaAutenticacao
      ) {
        return Promise.reject(erro);
      }

      configuracao._novaTentativaAutenticacao = true;

      const autorizacao = configuracao.headers.get("Authorization");
      const tokenRejeitado =
        typeof autorizacao === "string"
          ? autorizacao.replace(/^Bearer\s+/i, "")
          : undefined;
      const { renovarTokenAgrofit } = await import("./autenticacao");
      const novoToken = await renovarTokenAgrofit(tokenRejeitado);

      configuracao.headers.set("Authorization", `Bearer ${novoToken}`);

      return api(configuracao);
    },
  );
}

if (import.meta.env.DEV && !urlApiExterna) {
  configurarAutenticacaoLocal();
}
