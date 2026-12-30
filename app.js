/* ==========================================================================
   DEAD BYTE SOCIETY — Interactive Behaviors
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Random Hero Status Phrase (rotates on each load / refresh)
     ------------------------------------------------------------------------ */
  const STATUS_PHRASES = [
    'We make things interesting!',
    'We saw you looking.',
    "We don't care. We verify.",
    'Trust issues since boot.',
    'Highly questionable personnel',
    "Birds aren't real. Neither are we.",
    'Suspiciously operational',
    'We were never involved.',
    'Nothing to see here',
    'Your problem is our hobby.',
    'Small. Toxic. Uninvited.',
    'Nothing good happens after midnight.',
    'Eyes open. Brains optional.',
    'We smell an opportunity.',
    'We investigate ourselves.',
    'Nothing unusual here.',
    'Your system has guests.',
    'We know where the pipes lead.',
    'We clean up your mess.',
    'Sleep is optional.',
    "Don't look too closely."
  ];

  const heroStatusPhrase = document.getElementById('heroStatusPhrase');
  if (heroStatusPhrase && STATUS_PHRASES.length > 0) {
    let lastIndex = -1;
    try {
      const stored = sessionStorage.getItem('dbs_last_status_idx');
      if (stored !== null) lastIndex = parseInt(stored, 10);
    } catch {
      // sessionStorage unavailable
    }

    let nextIndex = Math.floor(Math.random() * STATUS_PHRASES.length);
    if (STATUS_PHRASES.length > 1 && nextIndex === lastIndex) {
      nextIndex = (nextIndex + 1 + Math.floor(Math.random() * (STATUS_PHRASES.length - 1))) % STATUS_PHRASES.length;
    }

    heroStatusPhrase.textContent = STATUS_PHRASES[nextIndex];
    try {
      sessionStorage.setItem('dbs_last_status_idx', String(nextIndex));
    } catch {
      // sessionStorage unavailable
    }
  }

  // DevTools tactical Easter Egg (inspired by Cequrit)
  console.log(
    '%c[ DEAD BYTE SOCIETY // WEB PENTESTING & OFFENSIVE SECURITY ]',
    'color:#55fc52;background:#060906;font-size:13px;font-weight:bold;padding:6px 10px;border:1px solid #55fc52;font-family:monospace;'
  );
  console.log(
    "%c> Birds aren't real. Neither are we. — We make things interesting!",
    'color:#a8b4a9;font-size:11px;font-family:monospace;'
  );

  /* ------------------------------------------------------------------------
     Service & Dossier Data
     ------------------------------------------------------------------------ */
  const SERVICES = {
    'web-pentest': {
      code: 'WEB-01',
      category: 'PORTALES & SAAS',
      selectValue: 'Pentesting Web Black / Grey Box',
      title: 'Pentesting Web Black / Grey Box',
      desc: 'Evaluación ofensiva integral y 100% manual sobre aplicaciones web modernas (SPA, SSR, portales corporativos, SaaS y e-commerce). Detectamos vulnerabilidades técnicas y fallos de negocio antes de que sean explotados.',
      vectors: [
        'Inyecciones (SQLi, NoSQLi, SSTI, Command Injection)',
        'XSS reflejado, almacenado y DOM-based',
        'SSRF, LFI/RFI, subida insegura de archivos y path traversal',
        'CSRF, clickjacking, misconfiguración CORS y CSP bypass',
        'Validación de permisos por rol y acceso directo a recursos'
      ],
      deliverables: [
        'Resumen ejecutivo para dirección y clientes enterprise',
        'Informe técnico con PoCs HTTP reproducibles',
        'Severidad CVSS v3.1 y mapeo OWASP WSTG / Top 10',
        'Sesión de traspaso técnico con desarrollo',
        'Retest sin costo para certificar cierres'
      ],
      duration: 'Duración típica: 1 a 2 semanas'
    },
    'api-audit': {
      code: 'API-02',
      category: 'REST · GRAPHQL · GRPC',
      selectValue: 'Auditoría de APIs & Microservicios',
      title: 'Auditoría de APIs & Microservicios',
      desc: 'Pruebas especializadas sobre arquitecturas orientadas a APIs. Inspeccionamos esquemas OpenAPI/GraphQL, versiones heredadas y cada verbo HTTP con foco en abuso de autorización y exposición de datos.',
      vectors: [
        'BOLA / IDOR y Broken Function Level Authorization (BFLA)',
        'Mass assignment y exposición excesiva de propiedades',
        'Introspección, batching abuse y profundidad en GraphQL',
        'Evasión de rate limiting y abuso de webhooks',
        'Shadow APIs, versiones deprecadas (v1/beta) y fuga de tokens'
      ],
      deliverables: [
        'Matriz de cobertura de endpoints evaluados',
        'Colección cURL / requests reproducibles por hallazgo',
        'Mapeo directo a OWASP API Security Top 10',
        'Recomendaciones concretas por framework/gateway',
        'Retest incluido sobre endpoints corregidos'
      ],
      duration: 'Duración típica: 1 a 2 semanas'
    },
    'auth-multitenant': {
      code: 'AUTH-03',
      category: 'IAM · OAUTH2 · SSO',
      selectValue: 'Autenticación, Sesiones & Multi-Tenant',
      title: 'Autenticación, Sesiones & Multi-Tenant',
      desc: 'Nos enfocamos en el corazón de la confianza de tu app: login, recuperación de cuenta, tokens, SSO y separación lógica entre clientes dentro de plataformas multi-tenant.',
      vectors: [
        'Account takeover y fallos en reset de contraseña / magic links',
        'Implementaciones inseguras de OAuth2, OIDC, SAML y JWT',
        'Bypass de MFA, fijación y secuestro de sesiones',
        'Fugas cross-tenant en búsquedas, exports y notificaciones',
        'Escalación vertical/horizontal de privilegios internos'
      ],
      deliverables: [
        'Diagramas de las cadenas de compromiso detectadas',
        'Cuentas y pruebas de concepto reproducibles',
        'Guía de endurecimiento de sesiones y políticas IAM',
        'Checklist de validación cross-tenant para QA',
        'Retest certificado de controles de identidad'
      ],
      duration: 'Duración típica: 5 a 10 días hábiles'
    },
    'business-logic': {
      code: 'FLOW-04',
      category: 'PAGOS & WORKFLOWS',
      selectValue: 'Lógica de Negocio & Antifraude',
      title: 'Lógica de Negocio & Antifraude',
      desc: 'Las herramientas automatizadas no entienden cuánto vale un cupón ni cuándo un retiro debe bloquearse. Probamos tus flujos críticos buscando abusos reales con impacto económico.',
      vectors: [
        'Race conditions en saldos, transferencias y cupones',
        'Manipulación de precios, impuestos, monedas y cantidades',
        'Salteo de estados en onboarding, KYC y checkout',
        'Abuso de referidos, límites diarios y colas asíncronas',
        'Desincronización entre frontend, backend y pasarelas de pago'
      ],
      deliverables: [
        'Análisis de abuso sobre los flujos críticos priorizados',
        'Scripts de reproducción para condiciones de carrera',
        'Estimación clara de impacto financiero y operativo',
        'Propuestas de mitigación idempotentes y atómicas',
        'Retest focalizado post-despliegue'
      ],
      duration: 'Duración típica: 5 a 10 días hábiles'
    },
    'secure-code': {
      code: 'CODE-05',
      category: 'WHITE BOX & SAST MANUAL',
      selectValue: 'Revisión de Código Seguro',
      title: 'Revisión de Código Seguro',
      desc: 'Inspección manual de repositorios clave combinando criterio ofensivo con pruebas dinámicas en entorno controlado para detectar vulnerabilidades raíz desde el código fuente.',
      vectors: [
        'Flujos de datos inseguros hacia queries, shells y plantillas',
        'Deserialización peligrosa y dependencias con CVEs explotables',
        'Hardcoded secrets, llaves de firma y configuraciones inseguras',
        'Middlewares de autorización faltantes o mal ordenados',
        'Criptografía débil, generación predecible de tokens y logging'
      ],
      deliverables: [
        'Referencias exactas a archivo, función y línea de código',
        'Ejemplos de parche seguro listos para pull request',
        'Revisión de librerías críticas y superficie de build',
        'Reunión de cierre con arquitectos y tech leads',
        'Verificación sobre el commit o PR remediado'
      ],
      duration: 'Duración típica: 1 a 2 semanas'
    },
    'edge-surface': {
      code: 'EDGE-06',
      category: 'EXPOSICIÓN & HEADERS',
      selectValue: 'Superficie Externa & Hardening Web',
      title: 'Superficie Externa & Hardening Web',
      desc: 'Visibilidad real de cómo se ve tu perímetro web desde Internet. Descubrimos activos olvidados, errores de DNS/TLS y validamos si tu WAF frena ataques reales o solo aparenta hacerlo.',
      vectors: [
        'Enumeración de subdominios, entornos dev/staging expuestos',
        'Riesgo de subdomain takeover y registros DNS huérfanos',
        'Paneles administrativos, buckets y métricas públicas',
        'Hardening de cabeceras HTTP (HSTS, CSP, Permissions-Policy)',
        'Pruebas prácticas de bypass y ajuste de reglas WAF/CDN'
      ],
      deliverables: [
        'Inventario priorizado de superficie web expuesta',
        'Hallazgos reproducibles ordenados por exposición',
        'Plantillas recomendadas de headers, CORS y TLS',
        'Recomendaciones de ajuste de reglas para WAF/CDN',
        'Revalidación de activos críticos corregidos'
      ],
      duration: 'Duración típica: 4 a 7 días hábiles'
    }
  };

  const DOSSIERS = {
    'fintech-api': {
      code: 'DBS-OP-01',
      sevLabel: 'CVSS 9.1 · CRÍTICO',
      sevClass: 'critical',
      sector: 'FINTECH & BILLETERA VIRTUAL · API REST',
      title: 'Account Takeover vía BOLA y JWT débil',
      overview: 'Durante una auditoría Grey Box de dos semanas sobre una API transaccional, se encadenaron dos debilidades en la capa de identidad y recuperación de cuentas para acceder a sesiones de terceros sin interacción de la víctima.',
      chain: [
        'Reconocimiento del flujo de recuperación reveló un endpoint /v1/auth/recover sin rate limiting y con identificador incremental.',
        'Mediante BOLA en /v1/users/{id}/profile se obtuvo información de contexto de cuentas activas usando un token básico.',
        'El refresh token JWT utilizaba un secreto HMAC corto y predecible, permitiendo forjar tokens válidos para cualquier user_id.',
        'Con el token forjado se accedió al historial completo y se habilitó la modificación de datos de contacto.'
      ],
      fix: [
        'Migración a UUIDv4 y verificación estricta de ownership en cada controlador.',
        'Rotación inmediata de claves a RS256 con gestión segura en vault y revocación de refresh tokens.',
        'Implementación de rate limiting adaptativo y alertas ante fallos reiterados en recuperación.'
      ]
    },
    'saas-graphql': {
      code: 'DBS-OP-02',
      sevLabel: 'CVSS 8.6 · ALTO',
      sevClass: 'high',
      sector: 'PLATAFORMA B2B SAAS · GRAPHQL',
      title: 'Aislamiento roto entre tenants',
      overview: 'En una evaluación de arquitectura multi-tenant, se descubrió que la autorización se validaba únicamente en el gateway principal pero no dentro de un resolver secundario responsable de generar reportes.',
      chain: [
        'La mutación de actualización de perfil aceptaba el campo organizationId no expuesto en la UI (Mass Assignment).',
        'Al modificar dicho identificador, un usuario estándar pudo vincular solicitudes de exportación a una organización ajena.',
        'El worker de generación PDF leía directamente de la cola interna sin revalidar membresía del tenant solicitante.'
      ],
      fix: [
        'Whitelist explícita de campos aceptados en cada mutación GraphQL (DTOs tipados).',
        'Inyección obligatoria del tenantId desde el contexto firmado en la sesión, nunca desde el body.',
        'Tests automatizados de regresión cross-tenant incorporados al pipeline CI/CD.'
      ]
    },
    'ecommerce-race': {
      code: 'DBS-OP-03',
      sevLabel: 'CVSS 9.3 · CRÍTICO',
      sevClass: 'critical',
      sector: 'E-COMMERCE · LÓGICA DE NEGOCIO',
      title: 'Race condition en cupones y SSRF en factura',
      overview: 'Al evaluar un checkout de alto tráfico, se identificó una condición de carrera que permitía canjear el mismo crédito promocional múltiples veces en paralelo, junto a un SSRF ciego en el generador de comprobantes.',
      chain: [
        'Envío sincronizado (single-packet attack) de 20 solicitudes HTTP/2 a /api/credits/redeem acreditó el saldo repetidas veces antes del lock en DB.',
        'El campo de logo personalizado en la vista de factura aceptaba HTML/URLs remotas procesadas por el renderizador PDF server-side.',
        'A través de redirección HTTP se alcanzó un servicio interno de diagnóstico sin autenticación.'
      ],
      fix: [
        'Transacciones atómicas con bloqueo pesimista e índice único por cupón/usuario en base de datos.',
        'Sanitización estricta del motor PDF, desactivación de acceso de red saliente (egress allowlist) y bloqueo de IPs privadas.'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Terminal Commands
     ------------------------------------------------------------------------ */
  const TERMINAL_SCENARIOS = {
    scope: {
      cmd: 'scope --target web-app --mode manual',
      lines: [
        '<span class="dim">&gt; Birds aren&apos;t real. Neither are we</span>',
        '<span class="ok">[ OK ]</span> Establishing secure connection...',
        '<span class="ok">[ OK ]</span> Loading web-exploit modules...',
        'user: <span class="hl">raven</span> &nbsp;|&nbsp; status: <span class="warn">UNKNOWN</span>'
      ]
    },
    whoami: {
      cmd: 'whoami --unit raven',
      lines: [
        '<span class="hl">Dead Byte Society</span> // Web Offensive Unit',
        'focus: <span class="ok">web-apps · REST/GraphQL · auth · logic</span>',
        'noise: <span class="ok">0%</span> automated spam &nbsp;|&nbsp; nda: <span class="ok">enforced</span>',
        'motto: &quot;We make things interesting!&quot;'
      ]
    },
    findings: {
      cmd: 'findings --verified --only-real',
      lines: [
        '<span class="crit">[CRIT]</span> BOLA + JWT Forge &rarr; Account Takeover',
        '<span class="warn">[HIGH]</span> GraphQL Mass Assignment &rarr; Tenant Escape',
        '<span class="crit">[CRIT]</span> HTTP/2 Race Condition &rarr; Double Credit',
        '<span class="ok">[ OK ]</span> 3/3 reproduced with exact HTTP PoC'
      ]
    },
    retest: {
      cmd: 'retest --verify-patches --certify',
      lines: [
        '<span class="ok">[ OK ]</span> Re-testing WEB-01 patched endpoints...',
        '<span class="ok">[ OK ]</span> Re-testing API-02 authorization guards...',
        '<span class="ok">[ OK ]</span> No regressions detected.',
        'status: <span class="ok">VERIFIED // CLOSED</span>'
      ]
    }
  };

  const termChips = document.querySelectorAll('.term-chip');
  const terminalOutput = document.getElementById('terminalOutput');
  let typingTimer = null;

  function runTerminalScenario(key) {
    const data = TERMINAL_SCENARIOS[key];
    if (!data || !terminalOutput) return;

    termChips.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.cmd === key);
    });

    if (typingTimer) clearInterval(typingTimer);

    const staticHtml = data.lines
      .map((line) => `<p class="term-line">${line}</p>`)
      .join('');

    terminalOutput.innerHTML =
      staticHtml +
      '<p class="term-line term-cmd"><span class="prompt-user">root@raven:~$</span><span id="typedCommand"></span><span class="cursor-block" aria-hidden="true"></span></p>';

    const cmdEl = document.getElementById('typedCommand');
    let i = 0;
    const text = data.cmd;
    typingTimer = setInterval(() => {
      i += 1;
      if (cmdEl) cmdEl.textContent = text.slice(0, i);
      if (i >= text.length) {
        clearInterval(typingTimer);
        typingTimer = null;
      }
    }, 24);
  }

  termChips.forEach((chip) => {
    chip.addEventListener('click', () => runTerminalScenario(chip.dataset.cmd));
  });

  /* ------------------------------------------------------------------------
     Header Scroll State & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 24);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Service Filtering
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const serviceCards = document.querySelectorAll('.service-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.filter;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      serviceCards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Modals (Service Scope + Dossiers)
     ------------------------------------------------------------------------ */
  const serviceModal = document.getElementById('serviceModal');
  const dossierModal = document.getElementById('dossierModal');
  const serviceSelect = document.getElementById('serviceSelect');
  let activeServiceSelectValue = '';

  function openModal(modal) {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [serviceModal, dossierModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.style.overflow = '';
  }

  function openServiceModal(id) {
    const s = SERVICES[id];
    if (!s || !serviceModal) return;

    document.getElementById('serviceModalCode').textContent = s.code;
    document.getElementById('serviceModalCat').textContent = s.category;
    document.getElementById('serviceModalTitle').textContent = s.title;
    document.getElementById('serviceModalDesc').textContent = s.desc;
    document.getElementById('serviceModalDuration').textContent = s.duration;

    const vList = document.getElementById('serviceModalVectors');
    vList.innerHTML = s.vectors.map((item) => `<li>${item}</li>`).join('');

    const dList = document.getElementById('serviceModalDeliverables');
    dList.innerHTML = s.deliverables.map((item) => `<li>${item}</li>`).join('');

    activeServiceSelectValue = s.selectValue;
    openModal(serviceModal);
  }

  function openDossierModal(id) {
    const d = DOSSIERS[id];
    if (!d || !dossierModal) return;

    document.getElementById('dossierModalCode').textContent = d.code;
    const sevEl = document.getElementById('dossierModalSev');
    sevEl.textContent = d.sevLabel;
    sevEl.className = `sev-badge ${d.sevClass}`;
    document.getElementById('dossierModalSector').textContent = d.sector;
    document.getElementById('dossierModalTitle').textContent = d.title;
    document.getElementById('dossierModalOverview').textContent = d.overview;

    document.getElementById('dossierModalChain').innerHTML = d.chain
      .map((step) => `<li>${step}</li>`)
      .join('');
    document.getElementById('dossierModalFix').innerHTML = d.fix
      .map((step) => `<li>${step}</li>`)
      .join('');

    openModal(dossierModal);
  }

  serviceCards.forEach((card) => {
    const trigger = () => openServiceModal(card.dataset.service);
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  document.querySelectorAll('.dossier-card').forEach((card) => {
    const trigger = () => openDossierModal(card.dataset.dossier);
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  const serviceModalCta = document.getElementById('serviceModalCta');
  if (serviceModalCta) {
    serviceModalCta.addEventListener('click', () => {
      if (serviceSelect && activeServiceSelectValue) {
        serviceSelect.value = activeServiceSelectValue;
      }
      closeAllModals();
      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('fullName')?.focus(), 450);
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  [serviceModal, dossierModal].forEach((modal) => {
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  /* ------------------------------------------------------------------------
     Copy to Clipboard + Toast
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
      showToast(successMsg);
    }
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.copy || '';
      copyText(val, '[ OK ] Copiado al portapapeles');
    });
  });

  /* ------------------------------------------------------------------------
     Contact Form (Formspree + Defense-in-Depth Validation & Sanitization)
     ------------------------------------------------------------------------ */
  const FORM_CONFIG = {
    // Reemplaza YOUR_FORM_ID por el ID real creado en https://formspree.io/forms
    // El email destino (ej. ops@deadbytesociety.com) se configura SOLO en el panel
    // de Formspree y nunca se expone en el código cliente.
    endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
    // Timeout de red para evitar que el botón quede bloqueado indefinidamente
    requestTimeoutMs: 12000,
    // Trampa temporal anti-bot: rechaza envíos realizados en menos de 3 segundos
    minFillTimeMs: 3000,
    // Rate limiting en cliente (UX / defensa en profundidad; el límite real lo aplica el servidor)
    cooldownMs: 30000,
    rateWindowMs: 15 * 60 * 1000,
    maxSubmissionsPerWindow: 3,
    storageKey: 'dbs_contact_rate_v1',
    // Lista blanca exacta de servicios permitidos (evita manipulación del <select>)
    allowedServices: new Set([
      'Pentesting Web Black / Grey Box',
      'Auditoría de APIs & Microservicios',
      'Autenticación, Sesiones & Multi-Tenant',
      'Lógica de Negocio & Antifraude',
      'Revisión de Código Seguro',
      'Superficie Externa & Hardening Web'
    ])
  };

  // Patrones de cabeceras SMTP/HTTP para bloquear intentos de header injection
  const HEADER_INJECTION_RE = /(?:^|[\r\n])\s*(?:bcc|cc|to|from|subject|reply-to|content-type|mime-version)\s*:/i;
  // Validación práctica de email (sin espacios, dominio válido, TLD >= 2)
  const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

  /**
   * Elimina caracteres de control ASCII y caracteres Unicode bidi/zero-width
   * usados para ofuscar texto o inyectar secuencias de control.
   */
  function stripControlChars(value, keepNewlines = false) {
    const str = String(value || '');
    const re = keepNewlines
      ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g
      : /[\u0000-\u001F\u007F\u0085\u200B-\u200F\u2028-\u202E\u2066-\u2069]/g;
    return str.replace(re, '');
  }

  /**
   * Elimina bloques <script>/<style>, etiquetas HTML y esquemas peligrosos
   * de forma iterativa para impedir evasiones anidadas (ej. <scr<script>ipt>).
   */
  function stripDangerousMarkup(value) {
    let clean = String(value || '');
    let prev;
    do {
      prev = clean;
      clean = clean
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<[^>]*>/g, '')
        .replace(/\b(?:javascript|vbscript|data)\s*:/gi, '');
    } while (clean !== prev);
    // Remueve delimitadores angulares residuales para evitar re-interpretación HTML
    return clean.replace(/[<>]/g, '');
  }

  /**
   * Sanitiza un campo de una sola línea y previene inyección de saltos de línea / headers.
   */
  function sanitizeSingleLine(value, maxLen) {
    let clean = stripControlChars(value, false);
    clean = stripDangerousMarkup(clean);
    clean = clean
      .replace(/%0[ad]/gi, ' ')
      .replace(/[\r\n]+/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
    return clean.slice(0, maxLen);
  }

  /**
   * Sanitiza texto multilínea (textarea) conservando saltos de línea legítimos.
   */
  function sanitizeMultiline(value, maxLen) {
    let clean = String(value || '').replace(/\r\n?/g, '\n');
    clean = stripControlChars(clean, true);
    clean = stripDangerousMarkup(clean);
    clean = clean
      .replace(/%0[ad]/gi, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    return clean.slice(0, maxLen);
  }

  /**
   * Detecta intentos explícitos de inyección de cabeceras de correo.
   */
  function hasHeaderInjection(rawValue) {
    const str = String(rawValue || '');
    if (/%0[ad]/i.test(str)) return true;
    return HEADER_INJECTION_RE.test(str);
  }

  /**
   * Lee y actualiza el historial de envíos para rate limiting en cliente.
   * Usa memoria en caso de que localStorage no esté disponible.
   */
  const memoryRateHistory = [];

  function getSubmissionHistory() {
    const now = Date.now();
    let timestamps = [];
    try {
      const raw = localStorage.getItem(FORM_CONFIG.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          timestamps = parsed.filter((t) => typeof t === 'number' && Number.isFinite(t));
        }
      }
    } catch {
      timestamps = memoryRateHistory.slice();
    }
    return timestamps.filter((t) => now - t < FORM_CONFIG.rateWindowMs);
  }

  function recordSubmission() {
    const history = getSubmissionHistory();
    history.push(Date.now());
    memoryRateHistory.length = 0;
    memoryRateHistory.push(...history);
    try {
      localStorage.setItem(FORM_CONFIG.storageKey, JSON.stringify(history));
    } catch {
      // localStorage bloqueado; se mantiene el fallback en memoria
    }
  }

  function checkRateLimit() {
    const now = Date.now();
    const history = getSubmissionHistory();
    if (history.length === 0) return { allowed: true, waitSeconds: 0, reason: '' };

    const lastTs = history[history.length - 1];
    const sinceLast = now - lastTs;
    if (sinceLast < FORM_CONFIG.cooldownMs) {
      return {
        allowed: false,
        waitSeconds: Math.ceil((FORM_CONFIG.cooldownMs - sinceLast) / 1000),
        reason: 'cooldown'
      };
    }

    if (history.length >= FORM_CONFIG.maxSubmissionsPerWindow) {
      const oldest = history[0];
      return {
        allowed: false,
        waitSeconds: Math.ceil((FORM_CONFIG.rateWindowMs - (now - oldest)) / 1000),
        reason: 'window'
      };
    }

    return { allowed: true, waitSeconds: 0, reason: '' };
  }

  /**
   * Genera una marca temporal legible + ISO 8601 para trazabilidad del envío.
   */
  function getTimestampMeta() {
    const now = new Date();
    const localFormatted = new Intl.DateTimeFormat('es-AR', {
      dateStyle: 'short',
      timeStyle: 'medium',
      hour12: false
    }).format(now);
    return `${localFormatted} (${now.toISOString()})`;
  }

  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');
  const submitBtnLabel = document.getElementById('submitBtnLabel');

  if (contactForm && formFeedback && submitBtn && submitBtnLabel) {
    const formLoadedAt = Date.now();
    let isSubmitting = false;

    const fieldMap = {
      fullName: document.getElementById('fullName'),
      company: document.getElementById('company'),
      email: document.getElementById('email'),
      serviceSelect: document.getElementById('serviceSelect'),
      scopeDetails: document.getElementById('scopeDetails')
    };

    const honeypotInput = document.getElementById('websiteUrl');

    // Renderizado seguro del feedback global (solo textContent, cero innerHTML => anti-XSS)
    function setFormFeedback(type, title, detail) {
      formFeedback.replaceChildren();
      formFeedback.hidden = false;
      formFeedback.className = `form-feedback ${type === 'success' ? 'is-success' : 'is-error'}`;

      const titleEl = document.createElement('div');
      titleEl.className = 'form-feedback-title';
      titleEl.textContent = title;
      formFeedback.appendChild(titleEl);

      if (detail) {
        const detailEl = document.createElement('div');
        detailEl.textContent = detail;
        formFeedback.appendChild(detailEl);
      }
    }

    function clearFormFeedback() {
      formFeedback.hidden = true;
      formFeedback.replaceChildren();
      formFeedback.className = 'form-feedback';
    }

    function setFieldError(key, message) {
      const input = fieldMap[key];
      const errEl = document.getElementById(`err-${key}`);
      if (!input || !errEl) return;

      if (message) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        errEl.textContent = message;
        errEl.hidden = false;
      } else {
        input.classList.remove('is-invalid');
        input.setAttribute('aria-invalid', 'false');
        errEl.textContent = '';
        errEl.hidden = true;
      }
    }

    function clearAllFieldErrors() {
      Object.keys(fieldMap).forEach((key) => setFieldError(key, ''));
    }

    function setLoadingState(loading) {
      isSubmitting = loading;
      submitBtn.disabled = loading;
      submitBtn.classList.toggle('is-loading', loading);
      submitBtn.setAttribute('aria-busy', String(loading));
      submitBtnLabel.textContent = loading ? 'Transmitiendo...' : 'TRANSMITIR SOLICITUD';
    }

    function validateField(key) {
      const el = fieldMap[key];
      if (!el) return { valid: true, value: '' };
      const raw = el.value;

      if (key === 'fullName') {
        if (hasHeaderInjection(raw) || /[\r\n]/.test(raw)) {
          return { valid: false, error: '[ ERROR ] El nombre contiene caracteres no permitidos.' };
        }
        const clean = sanitizeSingleLine(raw, 100);
        if (clean.length < 2) {
          return { valid: false, error: '[ ERROR ] Ingresá tu nombre y apellido (mín. 2 caracteres).' };
        }
        return { valid: true, value: clean };
      }

      if (key === 'company') {
        if (hasHeaderInjection(raw) || /[\r\n]/.test(raw)) {
          return { valid: false, error: '[ ERROR ] La organización contiene caracteres no permitidos.' };
        }
        const clean = sanitizeSingleLine(raw, 120);
        if (clean.length < 2) {
          return { valid: false, error: '[ ERROR ] Ingresá tu empresa u organización (mín. 2 caracteres).' };
        }
        return { valid: true, value: clean };
      }

      if (key === 'email') {
        if (hasHeaderInjection(raw) || /[\r\n]/.test(raw)) {
          return { valid: false, error: '[ ERROR ] Dirección de email inválida.' };
        }
        const clean = sanitizeSingleLine(raw, 254).toLowerCase();
        if (!clean || !EMAIL_RE.test(clean) || clean.length > 254) {
          return { valid: false, error: '[ ERROR ] Ingresá un email válido (ej. nombre@empresa.com).' };
        }
        return { valid: true, value: clean };
      }

      if (key === 'serviceSelect') {
        const clean = sanitizeSingleLine(raw, 80);
        if (!FORM_CONFIG.allowedServices.has(clean)) {
          return { valid: false, error: '[ ERROR ] Seleccioná un servicio válido de la lista.' };
        }
        return { valid: true, value: clean };
      }

      if (key === 'scopeDetails') {
        if (hasHeaderInjection(raw)) {
          return { valid: false, error: '[ ERROR ] El mensaje contiene patrones de cabecera no permitidos.' };
        }
        const clean = sanitizeMultiline(raw, 2000);
        if (clean.length < 10) {
          return { valid: false, error: '[ ERROR ] Describí brevemente tu alcance o consulta (mín. 10 caracteres).' };
        }
        return { valid: true, value: clean };
      }

      return { valid: true, value: '' };
    }

    // Limpia el error individual en cuanto el usuario corrige el campo
    Object.keys(fieldMap).forEach((key) => {
      const el = fieldMap[key];
      if (!el) return;
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, () => {
        if (el.classList.contains('is-invalid')) {
          const check = validateField(key);
          setFieldError(key, check.valid ? '' : check.error);
        }
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      clearFormFeedback();
      clearAllFieldErrors();

      // 1. Defensa anti-bot: honeypot invisible y tiempo mínimo de llenado
      const botTrapTriggered =
        (honeypotInput && honeypotInput.value.trim() !== '') ||
        Date.now() - formLoadedAt < FORM_CONFIG.minFillTimeMs;

      if (botTrapTriggered) {
        // Respuesta neutra para no revelar a bots que fueron detectados
        setFormFeedback(
          'success',
          '[ OK ] Solicitud recibida.',
          'Si el canal está activo, nos pondremos en contacto a la brevedad.'
        );
        contactForm.reset();
        return;
      }

      // 2. Validación y sanitización estricta de todos los campos
      const sanitized = {};
      let firstInvalidKey = null;

      Object.keys(fieldMap).forEach((key) => {
        const result = validateField(key);
        if (!result.valid) {
          setFieldError(key, result.error);
          if (!firstInvalidKey) firstInvalidKey = key;
        } else {
          sanitized[key] = result.value;
        }
      });

      if (firstInvalidKey) {
        setFormFeedback(
          'error',
          '[ ERROR ] Revisá los campos marcados antes de transmitir.',
          'No se envió ninguna solicitud hasta corregir la validación.'
        );
        fieldMap[firstInvalidKey]?.focus();
        return;
      }

      // 3. Rate limiting en cliente (cooldown + límite por ventana de tiempo)
      const rate = checkRateLimit();
      if (!rate.allowed) {
        const waitMsg =
          rate.reason === 'cooldown'
            ? `Esperá ${rate.waitSeconds}s antes de enviar otra solicitud.`
            : `Alcanzaste el límite temporal de envíos. Reintentá en ${Math.ceil(rate.waitSeconds / 60)} min.`;
        setFormFeedback('error', '[ ERROR ] Demasiadas solicitudes.', waitMsg);
        return;
      }

      // 4. Verifica que el endpoint real de Formspree esté configurado
      if (FORM_CONFIG.endpoint.includes('YOUR_FORM_ID')) {
        setFormFeedback(
          'error',
          '[ CONFIG ] Endpoint de Formspree pendiente.',
          'Reemplazá YOUR_FORM_ID en index.html y app.js con el ID real de tu formulario en formspree.io.'
        );
        return;
      }

      // 5. Construcción del payload seguro (sin email de destino expuesto en cliente)
      //    El asunto se sanitiza para impedir header injection.
      const subject = sanitizeSingleLine(
        `Nueva solicitud de Evaluación Web - ${sanitized.fullName} - ${sanitized.company}`,
        180
      );
      const userAgent = sanitizeSingleLine(navigator.userAgent || 'No disponible', 300);
      const submittedAt = getTimestampMeta();

      const payload = {
        _subject: subject,
        _replyto: sanitized.email,
        _gotcha: '',
        nombre_apellido: sanitized.fullName,
        empresa_organizacion: sanitized.company,
        email: sanitized.email,
        servicio_interes: sanitized.serviceSelect,
        alcance_consulta: sanitized.scopeDetails,
        fecha_hora_envio: submittedAt,
        user_agent: userAgent,
        origen_pagina: sanitizeSingleLine(window.location.href, 250)
        // Nota: la IP real del visitante la captura el servidor de Formspree
        // de forma confiable (evita enviar datos a APIs externas desde el navegador).
      };

      // 6. Envío HTTPS con timeout para evitar estados colgados
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), FORM_CONFIG.requestTimeoutMs);
      setLoadingState(true);

      try {
        const response = await fetch(FORM_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
          credentials: 'omit',
          referrerPolicy: 'no-referrer'
        });

        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }

        if (response.ok) {
          recordSubmission();
          contactForm.reset();
          setFormFeedback(
            'success',
            '[ OK ] Transmisión completada con éxito.',
            'Recibimos tu solicitud de Evaluación Web. Un operador te responderá a la brevedad bajo confidencialidad.'
          );
          showToast('[ OK ] Solicitud transmitida');
          return;
        }

        if (response.status === 429) {
          setFormFeedback(
            'error',
            '[ ERROR ] Límite de envíos alcanzado en el servidor.',
            'Por favor aguardá unos minutos e intentá nuevamente.'
          );
          return;
        }

        // Muestra el error devuelto por el servidor de forma segura (solo texto plano)
        const serverMsg =
          data && Array.isArray(data.errors) && data.errors.length > 0 && typeof data.errors[0].message === 'string'
            ? sanitizeSingleLine(data.errors[0].message, 200)
            : 'No pudimos procesar tu solicitud en este momento. Verificá los datos o intentá más tarde.';

        setFormFeedback('error', '[ ERROR ] No se pudo transmitir la solicitud.', serverMsg);
      } catch (err) {
        if (err && err.name === 'AbortError') {
          setFormFeedback(
            'error',
            '[ ERROR ] Tiempo de espera agotado.',
            'El servidor demoró demasiado en responder. Verificá tu conexión e intentá nuevamente.'
          );
        } else {
          setFormFeedback(
            'error',
            '[ ERROR ] Error de red al transmitir.',
            'Verificá tu conexión a Internet o si un bloqueador impide la conexión con el servicio.'
          );
        }
      } finally {
        clearTimeout(timeoutId);
        setLoadingState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));

    // Also reveal anything skipped during a fast jump scroll
    window.addEventListener(
      'scroll',
      () => {
        revealEls.forEach((el) => {
          if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight * 1.05) {
            el.classList.add('is-visible');
          }
        });
      },
      { passive: true }
    );
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
