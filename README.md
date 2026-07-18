# Agroquery

Aplicação React para consultar produtos técnicos e formulados do Agrofit.

## Desenvolvimento local

Copie `.env.example` para `.env`, preencha as quatro credenciais Agrofit e
deixe `VITE_AGROQUERY_API_URL` vazia. O servidor do Vite encaminha as chamadas
para a Embrapa e evita o bloqueio de CORS durante o desenvolvimento.

```bash
npm install
npm run dev
```

O bearer é mantido somente em memória e renovado depois de uma resposta `401`.
O arquivo `.env` está ignorado pelo Git e não deve ser versionado.

Para testar o servidor de desenvolvimento por um túnel ngrok, configure no
`.env` apenas o hostname recebido, sem `https://`:

```env
VITE_DEV_ALLOWED_HOST=seu-subdominio.ngrok-free.app
```

Reinicie `npm run dev` depois de alterar o hostname. Essa permissão é aplicada
somente pelo servidor de desenvolvimento e não interfere no GitHub Pages.

## Publicação segura no GitHub Pages

GitHub Pages hospeda apenas arquivos estáticos. Usuário, senha, consumer key e
consumer secret não podem ser usados no build do Pages: mesmo armazenados como
secrets do GitHub Actions, eles seriam incorporados ao JavaScript público.

Em produção, use um backend HTTPS intermediário com estas responsabilidades:

- guardar as credenciais da Embrapa;
- gerar, armazenar em memória e renovar o bearer;
- encaminhar as rotas de `/agrofit/v1` usadas pelo frontend;
- aceitar CORS somente de `https://SEU_USUARIO.github.io/agroquery`;
- expor somente as operações necessárias, validar filtros e aplicar rate limit;
- não expor uma rota pública que devolva o bearer ao navegador.

CORS reduz chamadas indevidas feitas por outros sites, mas não substitui controle
de abuso: clientes fora do navegador ainda podem acessar uma API pública.

Depois que o backend estiver publicado:

1. No repositório, abra **Settings → Secrets and variables → Actions → Variables**.
2. Crie `VITE_AGROQUERY_API_URL` com a URL pública que corresponde à raiz da API,
   por exemplo `https://api.seudominio.com/agrofit/v1`.
3. Não crie variáveis ou secrets `VITE_AGROFIT_*` no GitHub.
4. Em **Settings → Pages**, escolha **GitHub Actions** como fonte de publicação.
5. Envie as alterações para a branch `master` ou execute manualmente o workflow
   **Publicar no GitHub Pages**.

O workflow valida a URL HTTPS, executa lint e build, calcula automaticamente o
caminho base pelo nome do repositório e publica o diretório `dist`. O Dependabot
verifica semanalmente as dependências npm e as Actions.

## Comandos

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

Para executar o build de produção localmente, informe uma URL HTTPS de backend:

```powershell
$env:VITE_AGROQUERY_API_URL="https://api.seudominio.com/agrofit/v1"
npm run build
```
