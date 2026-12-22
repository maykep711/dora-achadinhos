/* =====================================================================
   DRAFTLY — CONFIGURAÇÃO CENTRAL DO SITE
   =====================================================================
   Este é o ÚNICO arquivo que precisa mudar quando o domínio próprio
   entrar no ar. Todo o site (login, callback, envio) lê daqui.

   AO TROCAR O DOMÍNIO:
   1. Altere a linha REDIRECT_URI abaixo para
      "https://SEU-DOMINIO/callback.html"
   2. No portal TikTok for Developers (app 7717987130660063240),
      atualize: Website URL, Redirect URI, Privacy Policy URL e
      Terms of Service URL para o novo domínio.
   3. Pronto — nenhum outro arquivo precisa ser tocado.

   CLIENT_KEY: é o identificador PÚBLICO do app (ele aparece na URL de
   autorização do TikTok, não é segredo). Copie do portal:
   developers.tiktok.com → My apps → Draftly →
   Credentials → Client key. O Client SECRET nunca entra neste site.
   (O produto foi renomeado para Draftly; a troca do nome no portal
   entra no pacote de reenvio do app.)
   ===================================================================== */
window.DRAFTS_CONFIG = {
  APP_NAME: "Draftly",

  // ↓↓↓ COLE O CLIENT KEY DO APP AQUI (portal TikTok for Developers) ↓↓↓
  CLIENT_KEY: "COLE_AQUI_O_CLIENT_KEY_DO_APP",

  // ↓↓↓ ÚNICA LINHA A MUDAR QUANDO O DOMÍNIO PRÓPRIO ENTRAR ↓↓↓
  REDIRECT_URI: "https://maykep711.github.io/dora-achadinhos/callback.html",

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
