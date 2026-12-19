# Gold Ar Condicionado

Site da Gold Ar Condicionado: climatização em Goiânia e Região Metropolitana.

- Página única estática (`index.html`), publicada pelo GitHub Pages.
- WhatsApp / telefone: (62) 98534-6551
- Instagram: [@gold.clima_](https://www.instagram.com/gold.clima_/)

Para editar textos, abra `index.html`. As imagens ficam em `assets/`.

## Anúncios (Google Ads, Google Analytics e Meta)

O site já está preparado. Para ativar, preencha os IDs no topo de [`js/rastreamento.js`](js/rastreamento.js):

| Campo | Onde encontrar | Exemplo |
|---|---|---|
| `googleAdsId` | Google Ads → Metas → Conversões → Configuração da tag | `AW-123456789` |
| `conversoes.whatsapp` / `ligacao` / `formulario` | Rótulo de cada ação de conversão (parte depois da `/` em `send_to`) | `AbCdEfGh` |
| `ga4Id` (opcional) | Google Analytics → Administrador → Fluxos de dados | `G-ABC123XYZ` |
| `metaPixelId` | Meta → Gerenciador de Eventos → Fontes de dados | `123456789012345` |

Eventos medidos automaticamente:

| Ação no site | Google Ads | GA4 | Meta |
|---|---|---|---|
| Clique em botão de WhatsApp | conversão `whatsapp` | `contato_whatsapp` | `Contact` |
| Clique em telefone | conversão `ligacao` | `contato_telefone` | `Contact` |
| Envio do formulário de orçamento | conversão `formulario` | `generate_lead` | `Lead` |

Enquanto todos os IDs estiverem vazios, nada é carregado e o aviso de cookies não aparece. Com IDs preenchidos, as tags só carregam depois que o visitante clica em **Aceitar** (LGPD). A Política de Privacidade está em `privacidade.html`.
