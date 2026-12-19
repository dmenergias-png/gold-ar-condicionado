/* =====================================================================
   RASTREAMENTO DE ANÚNCIOS — Google Ads / Google Analytics 4 / Meta Pixel
   ---------------------------------------------------------------------
   Preencha só os IDs abaixo. Deixe '' (vazio) o que ainda não tiver.
   Nada é carregado enquanto todos estiverem vazios, e nada é carregado
   antes de o visitante aceitar os cookies (LGPD).
   ===================================================================== */
const RASTREAMENTO = {
  // Google Ads → Ferramentas → Conversões → "Configuração da tag". Ex.: 'AW-123456789'
  googleAdsId: '',

  // Rótulo de cada ação de conversão do Google Ads (parte depois da barra
  // em "send_to": 'AW-123456789/AbCdEfGh'). Ex.: whatsapp: 'AbCdEfGh'
  conversoes: {
    whatsapp: '',    // clique em qualquer botão de WhatsApp
    ligacao: '',     // clique em "Ligar agora" / telefone
    formulario: ''   // envio do formulário de orçamento
  },

  // Google Analytics 4 (opcional). Ex.: 'G-ABC123XYZ'
  ga4Id: '',

  // Meta (Facebook/Instagram) → Gerenciador de Eventos → Pixel. Ex.: '123456789012345'
  metaPixelId: ''
};

/* ---------------- daqui para baixo não precisa mexer ---------------- */
(() => {
  const C = RASTREAMENTO;
  const ativo = !!(C.googleAdsId || C.ga4Id || C.metaPixelId);
  const KEY = 'gold_consent';
  const ls = {
    get() { try { return localStorage.getItem(KEY); } catch (_) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (_) {} }
  };
  let carregado = false;

  // Guarda gclid / fbclid / utm da visita (ajuda na atribuição)
  try {
    const q = new URLSearchParams(location.search);
    ['gclid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign'].forEach(k => {
      if (q.get(k)) sessionStorage.setItem('gold_' + k, q.get(k));
    });
  } catch (_) {}

  function carregarScript(src) {
    const s = document.createElement('script');
    s.async = true; s.src = src;
    document.head.appendChild(s);
  }

  function carregar() {
    if (carregado || !ativo) return;
    carregado = true;
    const gId = C.googleAdsId || C.ga4Id;
    if (gId) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
      gtag('js', new Date());
      if (C.googleAdsId) gtag('config', C.googleAdsId);
      if (C.ga4Id) gtag('config', C.ga4Id);
      carregarScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gId));
    }
    if (C.metaPixelId) {
      /* código-base oficial do Meta Pixel */
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', C.metaPixelId);
      fbq('track', 'PageView');
    }
  }

  // Dispara a conversão nas três plataformas
  function evento(tipo, extra) {
    if (!carregado) return;
    const ga4 = { whatsapp: 'contato_whatsapp', ligacao: 'contato_telefone', formulario: 'generate_lead' }[tipo] || tipo;
    if (window.gtag) {
      if (C.googleAdsId && C.conversoes[tipo]) gtag('event', 'conversion', { send_to: C.googleAdsId + '/' + C.conversoes[tipo] });
      if (C.ga4Id) gtag('event', ga4, extra || {});
    }
    if (window.fbq) {
      if (tipo === 'formulario') fbq('track', 'Lead', extra || {});
      else if (tipo === 'whatsapp' || tipo === 'ligacao') fbq('track', 'Contact', { method: tipo });
    }
  }
  window.goldEvento = evento;

  // Escuta cliques (funciona para todos os botões, inclusive os que forem adicionados depois)
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    const h = a.getAttribute('href') || '';
    if (a.classList.contains('wa-link') || h.includes('wa.me/')) evento('whatsapp', { local: a.dataset.local || a.textContent.trim().slice(0, 40) });
    else if (h.startsWith('tel:')) evento('ligacao');
    else if (h.startsWith('mailto:')) evento('email');
    else if (h.includes('instagram.com')) evento('instagram');
  }, true);

  // ---------------- aviso de cookies (LGPD) ----------------
  function banner() {
    if (document.getElementById('cookie-bar')) return;
    const d = document.createElement('div');
    d.id = 'cookie-bar';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Aviso de cookies');
    d.innerHTML = '<p>Usamos cookies para medir o resultado dos nossos anúncios e melhorar sua experiência. Veja a <a href="privacidade.html">Política de Privacidade</a>.</p><div><button type="button" class="ck-no">Recusar</button><button type="button" class="ck-ok">Aceitar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.ck-ok').onclick = () => { ls.set('aceito'); d.remove(); carregar(); };
    d.querySelector('.ck-no').onclick = () => { ls.set('recusado'); d.remove(); };
  }
  window.goldCookies = () => { if (ativo) banner(); };

  function iniciar() {
    if (!ativo) return;
    const c = ls.get();
    if (c === 'aceito') carregar();
    else if (c !== 'recusado') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
