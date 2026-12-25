# Draftly — site oficial do aplicativo

Site do aplicativo **Draftly** (TikTok for Developers, app ID
`7717987130660063240`): uma ferramenta para **criadores do TikTok** enviarem
vídeos prontos do computador direto para os rascunhos da própria conta, via
Login Kit + Content Posting API oficiais. Nada é publicado automaticamente —
o criador revisa e publica no aplicativo.

Publicado via GitHub Pages a partir deste repositório.

## Páginas

| Arquivo | O que é |
|---|---|
| `index.html` | Landing do produto: proposta de valor, como funciona (3 passos), público, FAQ |
| `entrar.html` | Página de login: explica os escopos e dispara o OAuth real do TikTok |
| `callback.html` | Redirect URI do OAuth: recebe o código, valida o `state` e mostra o estado da conexão |
| `app.html` | Tela de envio: identifica a conta via API (`/user/info/`) e executa o fluxo real de envio de rascunho (`inbox/video/init` → upload em partes → `status/fetch` até `SEND_TO_USER_INBOX`) |
| `politica-de-privacidade.html` | Política de Privacidade (produto para terceiros, LGPD) |
| `termos-de-servico.html` | Termos de Serviço (produto para terceiros) |
| `config.js` | **Configuração central** — ver abaixo |
| `style.css` | Estilo compartilhado |
| `app-icon.png` | Ícone do app (também é o favicon de todas as páginas) |
| `tiktok*.txt` | Arquivo de verificação de propriedade do TikTok — **não apagar** |
| `demo-roteiro.md` | Roteiro cena a cena do vídeo de demonstração para a revisão do app |

## Configuração central (`config.js`)

Tudo que depende de ambiente mora em **um único arquivo**: `config.js`.

- `CLIENT_KEY` — identificador público do app. Copiar do portal
  (developers.tiktok.com → My apps → Draftly → Credentials).
  Enquanto estiver como placeholder, a página de login mostra o aviso
  “configuração em andamento” e não dispara um OAuth quebrado.
  O **Client Secret nunca** entra neste site.
- `REDIRECT_URI` — endereço de retorno do OAuth. É a **única linha** que
  muda na troca de domínio (a `SITE_URL` é derivada dela automaticamente).

### Como a troca de domínio funciona (quando o Mayke decidir)

1. Editar `REDIRECT_URI` em `config.js` para `https://SEU-DOMINIO/callback.html`.
2. No portal TikTok for Developers, atualizar para o novo domínio:
   Website URL, Redirect URI, Privacy Policy URL e Terms of Service URL.
3. Configurar o domínio no GitHub Pages (arquivo `CNAME`) ou migrar a
   hospedagem — o conteúdo é estático e portável.

## O que é funcional de verdade × o que é vitrine honesta

**Funcional hoje (neste endereço):**
- Landing, páginas legais e navegação completas, como produto para criadores.
- A página de login monta a URL oficial de autorização do TikTok a partir
  de `config.js` (Login Kit, OAuth 2.0, escopos `user.info.basic` e
  `video.upload`).
- O callback recebe o código real, confere o `state` e registra a sessão.
- A tela de envio executa, no navegador, as chamadas reais da Content
  Posting API quando há um token de acesso válido: identificação da conta,
  abertura do envio, upload em partes (regras oficiais de chunk) e
  acompanhamento de status até `SEND_TO_USER_INBOX` — com os erros reais
  da API exibidos no log, sem sucesso simulado.

**Vitrine / pendente de ativação (declarado nas próprias páginas):**
- A troca automática do código de autorização por token exige um servidor
  seguro (guarda o Client Secret). O front já implementa as chamadas ao
  servidor — `POST /api/exchange` no callback, `POST /api/refresh` quando o
  token expira, `POST /api/upload-init` na abertura do envio e
  `POST /api/status` no acompanhamento (a rota de status do TikTok não
  responde CORS pro navegador, então a consulta também passa pelo
  servidor; só o PUT das partes vai direto à `upload_url`) — todas
  atrás da chave `TOKEN_API_BASE` em `config.js`. Enquanto ela estiver com
  o placeholder, o site roda em **modo de demonstração**: o callback guarda
  o código e a tela de envio aceita um token colado manualmente. Basta
  preencher a URL real do servidor em `config.js` para a conexão
  automática entrar no ar, sem tocar em nenhum outro arquivo.
- Enquanto o app não for aprovado em produção no portal, a API do TikTok
  pode recusar identificações/envios (escopo não aprovado, conta fora do
  ambiente de teste). A tela mostra a resposta real da API nesses casos.

## Checklist — o que falta para a reaplicação

- [x] **Domínio próprio** — draftly.best ativo, DNS no GitHub Pages (CNAME)
- [x] `REDIRECT_URI` em `config.js` apontando para draftly.best
- [x] `CLIENT_KEY` real colado em `config.js` (25/12/2026)
- [ ] Atualizar as 4 URLs no portal para o domínio próprio (pacote de reenvio)
- [ ] Servidor seguro de troca de código → token no ar e a URL dele
      preenchida em `TOKEN_API_BASE` (`config.js`) — o front já chama
      `/api/exchange`, `/api/refresh` e `/api/upload-init`
- [ ] Definir o e-mail oficial de contato do produto e citá-lo nas páginas legais
- [ ] Regravar o vídeo de demonstração seguindo `demo-roteiro.md`
      (site ao vivo no domínio próprio, barra de endereços visível,
      OAuth + envio reais, rascunho abrindo no app do TikTok)
- [ ] Reenviar o app para revisão no portal com as URLs novas

## Histórico

O site anterior se apresentava como “ferramenta de uso interno” de uma única
conta — foi o motivo central das reprovações do app (a última em 21/12/2026:
produto precisa ser comercial e voltado a criadores terceiros, site oficial
em domínio próprio com experiência funcional e login, e vídeo demo real
ponta a ponta). Esta versão reconstrói o site como produto; o domínio
próprio é a etapa final, isolada em `config.js`.

Em 22/12/2026 o produto foi renomeado de “Dora Achadinhos Drafts” para
**Draftly** — a Dora Achadinhos passa a constar como criadora do produto
(assinatura no rodapé do site e nos textos legais). A troca do nome no
portal TikTok for Developers entra no pacote de reenvio do app.
