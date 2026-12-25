/* =====================================================================
   DRAFTLY — CONFIGURAÇÃO CENTRAL DO SITE
   =====================================================================
   Este é o ÚNICO arquivo que precisa mudar quando o ambiente muda.
   Todo o site (login, callback, envio) lê daqui.

   AO TROCAR O DOMÍNIO:
   1. Altere a linha REDIRECT_URI abaixo para
      "https://SEU-DOMINIO/callback.html"
   2. No portal TikTok for Developers (app 7717987130660063240),
      atualize: Website URL, Redirect URI, Privacy Policy URL e
      Terms of Service URL para o novo domínio.
   3. Pronto — nenhum outro arquivo precisa ser tocado.

   CLIENT_KEY: é o identificador PÚBLICO do app (ele aparece na URL de
   autorização do TikTok, não é segredo). O Client SECRET nunca entra
   neste site — ele vive só no servidor de token (TOKEN_API_BASE).

   TOKEN_API_BASE: endereço do servidor seguro de token do Draftly.
   É ele quem troca o código de autorização por tokens (guardando o
   Client Secret), renova tokens expirados e abre os envios. Enquanto
   estiver com o placeholder, o site roda em modo de demonstração
   (o callback guarda o código e a tela de envio aceita um token
   colado manualmente). Assim que a URL real for preenchida aqui,
   a conexão automática entra no ar sem tocar em nenhum outro arquivo.
   ===================================================================== */
window.DRAFTS_CONFIG = {
  APP_NAME: "Draftly",

  // Client key público do app (portal TikTok for Developers)
  CLIENT_KEY: "aw9gu2x7jkbb8o6u",

  // ↓↓↓ ÚNICA LINHA A MUDAR QUANDO O DOMÍNIO PRÓPRIO ENTRAR ↓↓↓
  REDIRECT_URI: "https://draftly.best/callback.html",

  // ↓↓↓ URL DO SERVIDOR DE TOKEN (Vercel) — preencher quando ele estiver no ar ↓↓↓
  TOKEN_API_BASE: "https://draftly-server-phi.vercel.app",

  // Escopos solicitados no login (Login Kit + Content Posting API)
  SCOPES: "user.info.basic,video.upload",

  // Endpoints oficiais do TikTok
  AUTHORIZE_URL: "https://www.tiktok.com/v2/auth/authorize/",
  API_BASE: "https://open.tiktokapis.com/v2"
};

// URL base do site, derivada da REDIRECT_URI (não edite esta linha)
window.DRAFTS_CONFIG.SITE_URL =
  window.DRAFTS_CONFIG.REDIRECT_URI.replace(/\/callback\.html$/, "");

// Verdadeiro quando o CLIENT_KEY real já foi colado acima
window.DRAFTS_CONFIG.isConfigured = function () {
  return window.DRAFTS_CONFIG.CLIENT_KEY &&
    window.DRAFTS_CONFIG.CLIENT_KEY.indexOf("COLE_AQUI") !== 0;
};

// Verdadeiro quando a URL real do servidor de token já foi preenchida
window.DRAFTS_CONFIG.isTokenApiConfigured = function () {
  var b = window.DRAFTS_CONFIG.TOKEN_API_BASE;
  return !!b && b.indexOf("PREENCHER") !== 0 && /^https?:\/\//.test(b);
};

// Monta a URL oficial de autorização do TikTok (Login Kit, OAuth 2.0)
window.DRAFTS_CONFIG.buildAuthorizeUrl = function () {
  var c = window.DRAFTS_CONFIG;
  var state = "drafts-" + Math.random().toString(36).slice(2, 10);
  try { sessionStorage.setItem("drafts_oauth_state", state); } catch (e) {}
  var params = new URLSearchParams({
    client_key: c.CLIENT_KEY,
    scope: c.SCOPES,
    response_type: "code",
    redirect_uri: c.REDIRECT_URI,
    state: state
  });
  return c.AUTHORIZE_URL + "?" + params.toString();
};

/* ---------------------------------------------------------------------
   TOKENS — guarda e renovação (sessionStorage: vivem só nesta aba)
   O servidor de token responde no formato oficial do TikTok:
   { access_token, refresh_token, expires_in, open_id, scope, ... }
   (algumas respostas podem vir embrulhadas em { data: { ... } }).
   --------------------------------------------------------------------- */
function draftsUnwrap(j) {
  return (j && j.data && (j.data.access_token || j.data.upload_url)) ? j.data : j;
}

window.DRAFTS_CONFIG.saveTokens = function (j) {
  var d = draftsUnwrap(j) || {};
  try {
    if (d.access_token) sessionStorage.setItem("drafts_access_token", d.access_token);
    if (d.refresh_token) sessionStorage.setItem("drafts_refresh_token", d.refresh_token);
    if (d.expires_in) {
      sessionStorage.setItem("drafts_token_expires_at",
        String(Date.now() + (Number(d.expires_in) - 60) * 1000));
    }
    if (d.open_id) sessionStorage.setItem("drafts_open_id", d.open_id);
  } catch (e) {}
  return d;
};

window.DRAFTS_CONFIG.storedAccessToken = function () {
  try { return sessionStorage.getItem("drafts_access_token"); } catch (e) { return null; }
};

window.DRAFTS_CONFIG.storedRefreshToken = function () {
  try { return sessionStorage.getItem("drafts_refresh_token"); } catch (e) { return null; }
};

// Verdadeiro se o token guardado já passou da validade (com margem)
window.DRAFTS_CONFIG.accessTokenExpired = function () {
  try {
    var exp = Number(sessionStorage.getItem("drafts_token_expires_at") || 0);
    return exp > 0 && Date.now() >= exp;
  } catch (e) { return false; }
};

function draftsPostJson(path, body, headers) {
  var h = { "Content-Type": "application/json; charset=UTF-8" };
  if (headers) { for (var k in headers) h[k] = headers[k]; }
  return fetch(window.DRAFTS_CONFIG.TOKEN_API_BASE + path, {
    method: "POST",
    headers: h,
    body: JSON.stringify(body || {})
  }).then(function (r) {
    return r.json().catch(function () { return null; }).then(function (j) {
      if (!r.ok) {
        var msg = (j && (j.error_description || (j.error && (j.error.message || j.error.code)) || j.message)) ||
          ("HTTP " + r.status);
        throw new Error(msg);
      }
      return j;
    });
  });
}

// Troca o código de autorização por tokens, no servidor seguro.
// POST {TOKEN_API_BASE}/api/exchange { code, redirect_uri }
window.DRAFTS_CONFIG.exchangeCode = function (code) {
  var c = window.DRAFTS_CONFIG;
  return draftsPostJson("/api/exchange", { code: code, redirect_uri: c.REDIRECT_URI })
    .then(function (j) { return c.saveTokens(j); });
};

// Renova o access token usando o refresh token guardado.
// POST {TOKEN_API_BASE}/api/refresh { refresh_token }
window.DRAFTS_CONFIG.refreshTokens = function () {
  var c = window.DRAFTS_CONFIG;
  var rt = c.storedRefreshToken();
  if (!rt) return Promise.reject(new Error("Nenhum refresh token nesta sessão."));
  return draftsPostJson("/api/refresh", { refresh_token: rt })
    .then(function (j) { return c.saveTokens(j); });
};

// Abre o envio de um vídeo pelo servidor (ele fala com a Content
// Posting API do TikTok usando o token da conta conectada).
// POST {TOKEN_API_BASE}/api/upload-init  Authorization: Bearer <token>
// Corpo: os metadados do vídeo (mesmo formato do inbox/video/init).
// Resposta: { publish_id, upload_url } (possivelmente dentro de data).
window.DRAFTS_CONFIG.uploadInit = function (accessToken, sourceInfo) {
  return draftsPostJson("/api/upload-init",
    { source_info: sourceInfo },
    { "Authorization": "Bearer " + accessToken })
    .then(function (j) { return draftsUnwrap(j); });
};
