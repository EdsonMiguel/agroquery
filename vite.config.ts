import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const proxyEmbrapa = {
  target: "https://api.cnptia.embrapa.br",
  changeOrigin: true,
  rewrite: (caminho: string) => caminho.replace(/^\/api-embrapa/, ""),
};

function obterCaminhoBase(): string {
  const nomeRepositorio = process.env.GITHUB_REPOSITORY?.split("/").at(-1);

  if (!nomeRepositorio || nomeRepositorio.endsWith(".github.io")) {
    return "/";
  }

  return `/${nomeRepositorio}/`;
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const variaveis = loadEnv(mode, process.cwd(), "VITE_");
  const urlApi = variaveis.VITE_AGROQUERY_API_URL?.trim();

  if (command === "build" && !urlApi?.startsWith("https://")) {
    throw new Error(
      "VITE_AGROQUERY_API_URL deve conter a URL HTTPS do backend seguro.",
    );
  }

  return {
    base: obterCaminhoBase(),
    plugins: [react()],
    server: {
      proxy: {
        "/api-embrapa": proxyEmbrapa,
      },
    },
  };
});
