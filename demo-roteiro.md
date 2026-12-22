# Roteiro do vídeo de demonstração — Dora Achadinhos Drafts

Vídeo exigido na revisão do TikTok for Developers: demonstração **real, ponta
a ponta**, do Login Kit (OAuth) e da Content Posting API **no site ao vivo**,
com a **barra de endereços do navegador sempre visível**. Gravar somente
depois que o domínio próprio estiver no ar e as URLs do portal atualizadas.

## Antes de gravar (pré-condições)

- [ ] Domínio próprio ativo e `config.js` apontando para ele (ver README)
- [ ] URLs do portal conferindo com o site ao vivo (Website, Redirect, Privacidade, Termos)
- [ ] `CLIENT_KEY` real configurado — login funcionando de verdade
- [ ] Conta do TikTok de teste/criador logada no navegador **ou** pronta para logar na tela de autorização
- [ ] Um vídeo curto de teste pronto no computador (ex.: 10–15 s, MP4)
- [ ] Celular ao lado, com o app do TikTok logado **na mesma conta**, caixa de entrada acessível
- [ ] Navegador em janela maximizada, sem abas pessoais visíveis; zoom 100%

## Regras de gravação (o que a reprovação anterior cobrou)

- Barra de endereços **sempre visível** — nada de tela cheia (F11) nem cortes que escondam a URL.
- **Sem terminal, sem linha de comando, sem capturas de CLI.**
- **Sem credenciais de exemplo/placeholder** — conta real (de teste) do início ao fim.
- Fluxo contínuo e honesto: se alguma tela demorar, acelere o vídeo, mas não corte o redirecionamento do OAuth.
- Mostre o nome do app e os escopos na tela de autorização do TikTok.

## Cenas

| # | Tempo alvo | O que gravar | O que precisa aparecer |
|---|---|---|---|
| 1 | 0:00–0:15 | Abrir o navegador e digitar/acessar o **site oficial no domínio próprio**. Rolar a landing: proposta de valor, “Como funciona”, botão de entrar. | Barra de endereços com o domínio próprio; ícone e nome do app no topo da página |
| 2 | 0:15–0:30 | Clicar em **“Entrar com TikTok”** e mostrar a página de login do site, que explica os escopos pedidos. Clicar em **“Continuar com o TikTok”**. | URL do site ao vivo; texto dos escopos `user.info.basic` e `video.upload` |
| 3 | 0:30–1:00 | **Tela oficial de autorização do TikTok**: mostrar o nome do app, a conta e as permissões; clicar em **Autorizar**. | Domínio `tiktok.com` na barra de endereços; nome “Dora Achadinhos Drafts”; botão de autorizar |
| 4 | 1:00–1:20 | Retorno automático para o **callback no domínio próprio**: página confirma “Autorização recebida” e a conta aparece **conectada, com nome e foto** (via API). Clicar para ir à tela de envio. | URL de retorno no domínio próprio, com o código na barra; estado conectado com nome/foto reais |
| 5 | 1:20–1:50 | Na tela de envio: **escolher o arquivo de vídeo** de teste e **digitar a legenda**. Mostrar o resumo do envio (arquivo, tamanho). | Nome/tamanho do arquivo; campo de legenda preenchido |
| 6 | 1:50–2:40 | Clicar em **“Enviar como rascunho”** e filmar o progresso real: abertura do envio, upload das partes e acompanhamento de status até a confirmação **“Rascunho entregue”** (`SEND_TO_USER_INBOX`). | Etapas avançando na tela, sem cortes; mensagem final de sucesso |
| 7 | 2:40–3:20 | Pegar o **celular**: abrir o app do TikTok, mostrar a **notificação na caixa de entrada** e tocar nela — o rascunho abre no aplicativo, com o vídeo tocando. | Notificação do rascunho; vídeo abrindo dentro do app do TikTok |
| 8 | 3:20–3:45 | No app, mostrar o rascunho em modo de edição/publicação (legenda sendo aplicada, tela de publicar) — **sem publicar** (ou publicar na conta de teste, se preferir). Reforçar: quem publica é o criador. | Tela de edição do rascunho no app; deixar claro que nada foi postado automaticamente |
| 9 | 3:45–4:00 | Encerramento: voltar ao site (tela inicial) e fechar com o endereço do site na barra de endereços. | Domínio próprio visível pela última vez |

**Duração total alvo:** ~4 minutos (aceitável entre 3 e 5).

## Narração/texto na tela (sugestão, frases curtas)

1. “Este é o Dora Achadinhos Drafts, uma ferramenta para criadores do TikTok.”
2. “O criador conecta a própria conta com o login oficial do TikTok.”
3. “Ele autoriza apenas duas permissões: ver o perfil básico e enviar vídeos como rascunho.”
4. “De volta ao site, a conta aparece conectada.”
5. “O criador escolhe um vídeo pronto e escreve a legenda.”
6. “O envio usa a Content Posting API oficial — e o vídeo chega como rascunho, não como publicação.”
7. “No celular, o rascunho está na caixa de entrada do TikTok.”
8. “Quem revisa e publica é o criador, dentro do aplicativo.”

## Depois de gravar

- [ ] Assistir ao vídeo inteiro conferindo: barra de endereços em 100% das cenas de navegador; nenhum dado pessoal estranho ao teste; nenhuma credencial à mostra (token nunca aparece na tela de envio no vídeo — usar a conta já conectada ou cobrir o campo)
- [ ] Subir o vídeo conforme o campo “Demo video” do portal e reenviar o app
