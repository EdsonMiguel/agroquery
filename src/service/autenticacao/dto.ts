export interface CredenciaisAgrofit {
  usuario: string;
  senha: string;
  consumerKey: string;
  consumerSecret: string;
}

export interface RespostaTokenAgrofit {
  access_token: string;
  expires_in?: number;
  scope?: string;
  token_type?: string;
}
