import axios from "axios";

import type { CredenciaisAgrofit, RespostaTokenAgrofit } from "./dto";

const URL_TOKEN = "/api-embrapa/token";

function codificarBase64(valor: string): string {
  const bytes = new TextEncoder().encode(valor);
  let valorBinario = "";

  bytes.forEach((byte) => {
    valorBinario += String.fromCharCode(byte);
  });

  return btoa(valorBinario);
}

export async function gerarTokenAgrofit(
  credenciais: CredenciaisAgrofit,
): Promise<string> {
  const credenciaisBasicas = codificarBase64(
    `${credenciais.consumerKey}:${credenciais.consumerSecret}`,
  );
  const corpo = new URLSearchParams({
    grant_type: "password",
    username: credenciais.usuario,
    password: credenciais.senha,
  });

  const { data } = await axios.post<RespostaTokenAgrofit>(URL_TOKEN, corpo, {
    headers: {
      Authorization: `Basic ${credenciaisBasicas}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  if (!data.access_token) {
    throw new Error("A API não retornou um token de acesso válido.");
  }

  return data.access_token;
}
