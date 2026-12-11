// ============================================================
//  EDITÁ ESTE ARCHIVO con tus datos. Todo el sitio se arma desde acá.
// ============================================================
const DATA = {
  name: "Nicolás Coluccio",
  initials: "NC",
  role: "Backend Developer · .NET",
  // frases que rotan debajo del puesto
  rotating: ["APIs REST", "Microservicios", "Apps con IA", "Código con tests"],
  bio: "Diseño APIs y microservicios en C# y .NET para flujos críticos de facturación y pagos de alto tráfico. Vengo del mundo QA, así que la calidad viene de fábrica. En mis ratos libres construyo apps full stack con IA.",
  cv: "cv-nicolas-coluccio.pdf",

  // Métricas con GoatCounter (gratis, sin cookies: no hace falta banner de consentimiento).
  // 1) Creá una cuenta en https://www.goatcounter.com  2) Poné acá el código de tu sitio
  //    (si tu panel es https://nicolas.goatcounter.com, el código es "nicolas").
  // Mientras esté vacío no se envía nada; los eventos solo se muestran en la consola del navegador.
  analytics: {
    goatcounter: "",
    showCounter: true, // muestra "Jugadores que pasaron por acá" en el pie (activalo también en GoatCounter > Settings)
  },

  sheet: [
    ["CLASE", "Backend .NET"],
    ["MULTICLASE", "QA Automation"],
    ["XP", "+9 años en IT"],
    ["ZONA", "Ourense, España"],
    ["IDIOMAS", "ES nativo · EN intermedio"],
    ["ESTADO", "● Abierto a propuestas"],
  ],

  // Nivel autoevaluado (0-100). Ajustalo a gusto.
  skills: [
    { name: "C# / .NET / ASP.NET Core", level: 90 },
    { name: "APIs REST y microservicios", level: 90 },
    { name: "Testing y QA Automation", level: 90 },
    { name: "PostgreSQL / SQL Server", level: 85 },
    { name: "Seguridad (RBAC, MFA, JWT)", level: 80 },
    { name: "Mensajería (RabbitMQ)", level: 75 },
    { name: "MongoDB / Redis", level: 70 },
    { name: "Docker / Kubernetes", level: 70 },
    { name: "Observabilidad (Grafana, Datadog, Kibana)", level: 70 },
    { name: "Cloud (AWS)", level: 60 },
    { name: "React / TypeScript", level: 65 },
    { name: "IA aplicada (agentes, Gemini)", level: 75 },
  ],

  inventory: [
    { group: "Backend", items: ["C#", ".NET 8/10", "ASP.NET Core", "EF Core", "Polly", "FluentValidation", "Swagger", "Java", "Python básico", "Go básico"] },
    { group: "Arquitectura", items: ["Clean Architecture", "Hexagonal", "DDD", "SOLID", "Microservicios", "Eventos", "Patrones de diseño", "TDD"] },
    { group: "Datos y mensajería", items: ["PostgreSQL", "SQL Server", "MongoDB", "Redis", "RabbitMQ"] },
    { group: "Pagos y facturación", items: ["Mercado Pago", "Factura A / B2B", "Financiadores", "Comprobantes"] },
    { group: "DevOps y cloud", items: ["Docker", "Kubernetes", "AWS (EKS, RDS, S3)", "GitLab CI/CD", "GitHub Actions", "Jenkins"] },
    { group: "Observabilidad", items: ["Grafana", "Prometheus", "Datadog", "Kibana", "OpenSearch"] },
    { group: "Testing", items: ["xUnit", "Moq", "FluentAssertions", "Playwright", "Cypress", "Selenium", "Postman"] },
    { group: "Frontend y mobile", items: ["React", "Next.js", "TypeScript", "Kotlin", "Jetpack Compose"] },
    { group: "IA", items: ["Claude Code (agentes)", "Google Gemini", "Function calling"] },
  ],

  // rarity: comun | raro | epico | legendario (solo cambia el color y el brillo)
  projects: [
    {
      title: "SubscriptionHub",
      icon: "💳",
      platform: "WEB",
      rarity: "legendario",
      desc: "App web full stack para gestionar suscripciones y gastos recurrentes, construida con un sistema de tres agentes de IA que se revisan entre sí.",
      metrics: ["2.400+ tests", "99,7% cobertura", "3 agentes IA"],
      tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Playwright", "IA"],
      highlights: [
        "Next.js 16 con Server Components y Server Actions, React 19, TypeScript estricto, Tailwind 4 y shadcn/ui.",
        "Seguridad en la base de datos: Row Level Security forzado en todas las tablas y privilegios mínimos.",
        "Pagos atómicos: registrar un pago avanza la próxima renovación en la misma operación (RPC en PostgreSQL).",
        "1690 tests unitarios, 404 de integración, 133 de base de datos (pgTAP), 188 E2E y 17 smoke contra producción.",
        "Orchestrator, Develop y Testing en Claude Code: 37 revisiones registradas (11 FAIL / 26 PASS) en 12 etapas.",
        "CI con GitHub Actions en 3 jobs y despliegue en Vercel solo desde main. 0 vulnerabilidades y 0 secretos.",
      ],
      demo: "https://subscriptionhub-app.vercel.app/login", // tiene botón "Probar demo"
      code: "https://github.com/nicolasmcoluccio/SubscriptionHub",
      device: "desktop",
      images: [
        { src: "img/subscriptionhub/02-dashboard-desktop.jpg", caption: "Dashboard con gasto mensual, anual y renovaciones" },
        { src: "img/subscriptionhub/03-dashboard-dark.jpg", caption: "Gráficos de pagos y gasto por categoría (modo oscuro)" },
        { src: "img/subscriptionhub/04-suscripciones-desktop.jpg", caption: "Suscripciones con buscador, filtros y estados" },
        { src: "img/subscriptionhub/05-detalle-suscripcion-desktop.jpg", caption: "Detalle con acciones e historial de pagos" },
        { src: "img/subscriptionhub/06-registrar-pago-desktop.jpg", caption: "Registrar un pago y calcular la próxima renovación" },
        { src: "img/subscriptionhub/07-pagos-dark.jpg", caption: "Historial de pagos con el gasto real (modo oscuro)" },
        { src: "img/subscriptionhub/08-dashboard-mobile.jpg", caption: "Dashboard en el celular", device: "phone" },
        { src: "img/subscriptionhub/01-login-desktop.jpg", caption: "Login con el botón «Probar demo»" },
      ],
    },
    {
      title: "Wardrobe AI",
      icon: "👕",
      platform: "PWA",
      rarity: "epico",
      desc: "Armario digital con IA: analiza prendas desde una foto, genera outfits, planifica eventos y valijas según el clima y busca compras en varias tiendas.",
      metrics: [".NET 10 + React 19", "4 tiendas", "Gemini"],
      tags: ["React", "TypeScript", ".NET", "PostgreSQL", "Docker", "IA"],
      highlights: [
        "API REST en ASP.NET Core con arquitectura por capas (Domain, Application, Infrastructure, API) y EF Core.",
        "Gemini analiza fotos de prendas y arma outfits según perfil, clima y feedback, con fallback propio si la IA no responde.",
        "Búsqueda en Mercado Libre (OAuth 2.0 + PKCE), eBay, Amazon y Google Shopping, con deduplicado y mejor precio.",
        "Agenda de outfits, planificador de viajes con clima (Open-Meteo), estadísticas de uso y notificaciones.",
        "Seguridad: cookies HttpOnly, CSRF, PBKDF2, rate limiting, bloqueo por intentos y aislamiento total por usuario.",
        "Una sola imagen Docker para front y back, CI con GitHub Actions y despliegue en Render + Neon + Cloudinary.",
      ],
      demo: "https://wardrobe-ai-e4zw.onrender.com/login", // tiene botón "Probar demo"
      demoHint: "Está en Render gratis: si estaba dormida, tarda ~1 minuto en despertar.",
      code: "",
      note: "Código disponible a pedido",
      device: "desktop",
      images: [
        { src: "img/wardrobe/01-outfits.jpg", caption: "Outfits generados con IA, con favoritos y ocasión" },
        { src: "img/wardrobe/02-armario.jpg", caption: "Armario digital con búsqueda y filtros" },
        { src: "img/wardrobe/03-inicio.jpg", caption: "Inicio: recordatorios, recomendación y resumen" },
        { src: "img/wardrobe/04-viaje.jpg", caption: "Viaje con cápsula y checklist de valija" },
        { src: "img/wardrobe/05-compras.jpg", caption: "Compras inteligentes con búsqueda guiada" },
        { src: "img/wardrobe/06-estadisticas.jpg", caption: "Estadísticas y ranking de uso de prendas" },
        { src: "img/wardrobe/07-agenda.jpg", caption: "Agenda mensual de outfits" },
        { src: "img/wardrobe/08-inicio-mobile.jpg", caption: "Inicio en el celular", device: "phone" },
      ],
    },
    {
      title: "Ricorda",
      icon: "🎂",
      platform: "ANDROID",
      rarity: "epico",
      desc: "App Android offline-first para no olvidarse de cumpleaños, eventos y vencimientos. Prepara felicitaciones con IA y crea eventos desde una foto.",
      metrics: ["583 tests", "43k líneas Kotlin", "v4.4"],
      tags: ["Kotlin", "Android", "IA"],
      // Demo jugable en un emulador Android (Appetize).
      // embed: false → abre la página pública de Appetize en otra pestaña (funciona con el plan gratis).
      // embed: true  → lo abre dentro del portfolio y lo corta a los `seconds` (requiere un plan pago con embeds).
      emulator: {
        embed: false,
        link: "https://appetize.io/app/b_plesgdqarskhq2l2tm737yi3my?device=pixel7&osVersion=13.0&toolbar=true",
        url: "https://appetize.io/embed/b_plesgdqarskhq2l2tm737yi3my",
        seconds: 120,
      },
      highlights: [
        "Kotlin y Jetpack Compose con MVVM + Repository. Sin cuentas ni backend: todo vive en el celular.",
        "Asistente con Gemini y function calling: la IA propone cambios y solo se ejecutan cuando el usuario confirma.",
        "OCR local con ML Kit para crear eventos desde fotos. Lo ambiguo se marca, nunca se adivina.",
        "Copias de seguridad cifradas con AES-256-GCM, PBKDF2 y Android Keystore, con protección contra path traversal.",
        "Room en la versión 13 con todas las migraciones cubiertas por tests. 30 PRs y CI en GitHub Actions.",
        "Compartir eventos entre celulares con un formato JSON propio y versionado, sin servidor.",
      ],
      demo: "",
      code: "",
      note: "Código disponible a pedido",
      device: "phone", // phone | desktop: cómo se muestran las capturas
      images: [
        { src: "img/ricorda/01-inicio.jpg", caption: "Inicio con sugerencias y vencimientos" },
        { src: "img/ricorda/05-asistente.jpg", caption: "Ricorda AI responde con los datos del celular" },
        { src: "img/ricorda/06-evento-desde-imagen.jpg", caption: "Evento leído de una foto con OCR local" },
        { src: "img/ricorda/03-felicitacion.jpg", caption: "Felicitación lista para WhatsApp" },
        { src: "img/ricorda/04-calendario.jpg", caption: "Calendario con filtros por tipo" },
        { src: "img/ricorda/07-compartir-evento.jpg", caption: "Compartir un evento sin servidor" },
        { src: "img/ricorda/08-inicio-oscuro.jpg", caption: "Modo oscuro" },
      ],
    },
    {
      title: "DM Flex",
      icon: "🚚",
      platform: "LANDING",
      rarity: "raro",
      desc: "Landing page para DM Flex, una empresa de logística de Zona Sur que hace envíos de Mercado Flex para PyMEs y e-commerce. Un proyecto para un cliente real, online en producción.",
      metrics: ["Cliente real", "React 19", "Responsive"],
      tags: ["React", "TypeScript", "Tailwind", "Netlify"],
      highlights: [
        "SPA en React 19 y TypeScript compilada con Vite, con Tailwind CSS, íconos de lucide-react y tipografía Inter.",
        "Organizada en componentes por sección: Hero, Nosotros, Servicios, Cobertura, Contacto, Navbar y Footer.",
        "Secciones pensadas para vender: propuesta de valor, equipo, servicios, zonas de cobertura y horarios de corte.",
        "Formulario de cotización que envía los pedidos por email con EmailJS, con las claves en variables de entorno.",
        "Botón flotante de WhatsApp, navegación por anclas con menú mobile y diseño adaptado de celular a escritorio.",
        "Desplegada en Netlify.",
      ],
      demo: "https://dm-flex.netlify.app/",
      demoLabel: "Ver sitio",
      code: "https://github.com/nicolasmcoluccio/dm-flex",
      device: "desktop",
      images: [
        { src: "img/dmflex/01-inicio-desktop.jpg", caption: "Hero con la propuesta de valor" },
        { src: "img/dmflex/02-quienes-somos-desktop.jpg", caption: "Quiénes somos: el equipo" },
        { src: "img/dmflex/03-servicios-desktop.jpg", caption: "Servicios y cobertura ampliada" },
        { src: "img/dmflex/04-cobertura-desktop.jpg", caption: "Zonas de operación y horarios de corte" },
        { src: "img/dmflex/05-contacto-desktop.jpg", caption: "Contacto y formulario de cotización" },
        { src: "img/dmflex/06-inicio-mobile.jpg", caption: "Inicio en el celular", device: "phone" },
        { src: "img/dmflex/07-servicios-mobile.jpg", caption: "Servicios en el celular", device: "phone" },
        { src: "img/dmflex/08-contacto-mobile.jpg", caption: "Contacto en el celular", device: "phone" },
      ],
    },
  ],

  // del más reciente al más antiguo
  experience: [
    {
      level: "Nivel 05",
      role: "SSr Backend Developer (.NET)",
      company: "Brainmart",
      dates: "Feb 2026 — Hoy",
      points: [
        "APIs REST para una plataforma multi-tenant de investigación clínica con .NET 8/10, EF Core y PostgreSQL.",
        "Seguridad con RBAC, permisos granulares, MFA y protección contra IDOR y path traversal.",
        "Motor de firma electrónica para registros clínicos con SHA-256, AES-GCM, enmiendas inmutables y Audit Trail.",
        "Concurrencia optimista con PostgreSQL (xmin) y optimización de consultas EF Core.",
      ],
      tags: [".NET", "PostgreSQL", "RBAC", "MFA", "AWS", "RabbitMQ", "Redis"],
    },
    {
      level: "Nivel 04",
      role: "SSr Backend Developer (.NET)",
      company: "Frávega Tech",
      dates: "Feb 2022 — Dic 2025",
      context: "Brazo tecnológico de Frávega (~500 personas en tecnología). Equipo de facturación y cobranza, en un ecosistema de ~20 microservicios.",
      points: [
        "Implementé el circuito de Factura A en el flujo de facturación: soporte para clientes B2B y nuevos escenarios impositivos, con trazabilidad y sin romper los flujos existentes.",
        "Desarrollé el pago con múltiples tarjetas vía Mercado Pago en el checkout online: diseño del flujo, validaciones, manejo de errores y resiliencia ante fallas externas. Más flexibilidad para pagar, más ventas que se concretan.",
        "Integré un nuevo financiador y a Electrofueguina, la fábrica del grupo en Tierra del Fuego, como nuevo facturador. Bajo la Ley 19.640, lo facturado desde la isla paga 9,5 puntos menos de impuestos internos y computa el IVA como crédito fiscal presunto: un ahorro impositivo de dos dígitos por venta. Adapté contratos y eventos con RabbitMQ y escalé sin afectar la operación.",
        "Microservicios de facturación, ventas y comprobantes que procesan 50.000+ transacciones diarias, con picos de 150+ por minuto en el Hot Sale.",
        "Mensajería con RabbitMQ (dead-letter queues e idempotencia), caché con Redis y resiliencia con Polly (retry y circuit breaker).",
        "Docker y Kubernetes sobre AWS (EKS, RDS, S3, CloudWatch), CI/CD en GitLab y observabilidad con Grafana, Prometheus, Datadog y Kibana.",
      ],
      tags: [".NET", "Clean Architecture", "RabbitMQ", "Redis", "Mercado Pago", "Polly", "Kubernetes", "AWS"],
    },
    {
      level: "Nivel 03",
      role: "QA Automation",
      company: "Frávega Tech",
      dates: "Dic 2020 — Ene 2022",
      points: [
        "Automatización de pruebas web en Java con TestNG y AssertJ, y de APIs con Postman.",
        "Suites integradas a los pipelines de CI/CD.",
      ],
      tags: ["Java", "Selenium", "Cypress", "Jenkins"],
    },
    {
      level: "Nivel 02",
      role: "QA Automation",
      company: "Ministerio de Hacienda",
      dates: "May 2019 — Nov 2020",
      points: [
        "Pruebas end-to-end con Cypress y Selenium integradas en Jenkins.",
        "Mantenimiento y mejora del framework interno de testing.",
      ],
      tags: ["Cypress", "Selenium", "Jenkins"],
    },
    {
      level: "Nivel 01",
      role: "QA Manual",
      company: "Ministerio de Hacienda",
      dates: "Oct 2017 — Abr 2019",
      points: ["Casos de prueba funcionales y no funcionales, gestión en TestLink y reporte de métricas."],
      tags: ["TestLink", "SQL"],
    },
  ],

  achievements: [
    { icon: "🔁", title: "Cambio de clase", text: "de QA Manual a Backend Developer" },
    { icon: "🔥", title: "Modo Hot Sale", text: "50.000+ transacciones diarias, picos de 150+ por minuto" },
    { icon: "🧾", title: "Factura A", text: "facturación para clientes B2B" },
    { icon: "💳", title: "Combo de tarjetas", text: "pagar con varias tarjetas vía Mercado Pago" },
    { icon: "🏭", title: "Ruta fueguina", text: "facturar desde Tierra del Fuego: ahorro impositivo de dos dígitos por venta" },
    { icon: "🔐", title: "Firma electrónica", text: "motor para registros clínicos" },
    { icon: "🧪", title: "+3.000 tests", text: "en mis proyectos personales" },
    { icon: "🤖", title: "Domador de IA", text: "3 apps hechas con agentes y Gemini" },
    { icon: "🤝", title: "Primer cliente", text: "landing en producción para DM Flex" },
    { icon: "🎓", title: "70% de la carrera", text: "Lic. en Sistemas · UNAHUR" },
  ],

  contact: [
    { label: "✉ Email", href: "mailto:nicolasmcoluccio@gmail.com" },
    { label: "☎ WhatsApp", href: "https://wa.me/34684909619?text=" + encodeURIComponent("¡Hola Nicolás! Vi tu portfolio y quería hablar con vos.") },
    { label: "in LinkedIn", href: "https://www.linkedin.com/in/coluccio-nicolas" },
    { label: "⌥ GitHub", href: "https://github.com/nicolasmcoluccio" },
  ],
};
