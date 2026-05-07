/**
 * ============================================================================
 * ARCHIVO: config.js
 * RUTA:    frontend/templates/base-servicios-profesionales/abogado/config.js
 * VERSIÓN: 2.0.0 (PLANTILLA BASE)
 * ============================================================================
 * 
 * PROPÓSITO:
 *   Plantilla de configuración para ⚖️ Abogado / Bufete.
 *   Los valores {{ENTRE_LLAVES}} son placeholders que serán reemplazados
 *   por el panel administrativo al crear un cliente específico.
 * 
 * ============================================================================
 * INSTRUCCIONES:
 *   NO MODIFICAR ESTE ARCHIVO DIRECTAMENTE.
 *   Las personalizaciones por cliente se hacen desde el panel administrativo.
 * ============================================================================
 */

window.CONFIG = {
  // ====================================================
  // 🏢 DATOS DEL PROFESIONAL / EMPRESA
  // ====================================================
  profesional: {
    nombre: "TEMIS AD VACATUS",
    slug: "temis-ad-vacatus",
    tipo: "abogado",
    tipo_nombre: "⚖️ Abogado / Bufete",
    slogan: "",
    descripcion: "Laura L. Acosta G., abogada y magíster en Derechos Humanos y Sistemas de Protección, brinda asesoría jurídica integral en Bogotá D.C., ofreciendo un acompañamiento cercano, profesional y estratégico en diversas áreas del derecho; su enfoque se basa en entender cada caso de manera personalizada, garantizando claridad, compromiso y soluciones efectivas a través de consultoría, asesoría y gestión de trámites legales, siempre con atención responsable y mediante cita previa, orientada a proteger los derechos e intereses de cada cliente con seriedad, ética y vocación de servicio.",
    telefono: "3227183654",
    whatsapp: "3227183654",
    email: "solucionestemislegal@gmail.com",
    direccion: "",
    horario: "",
    
    // Datos específicos según tipo
    especialidad: "Abogado / Bufete",
    numero_colegiatura: "",
    años_experiencia: 5,
    tarifa_hora: 80000,
    consulta_gratis: true,
    
    redes: {
      facebook: "",
      instagram: "",
      linkedin: "",
      tiktok: ""
    }
  },

  // ====================================================
  // 🎨 CONFIGURACIÓN VISUAL
  // ====================================================
  colores: {
    primary: "#0b4edb",
    secondary: "#0837a8",
    accent: "#2ecc71",
    text: "#333333",
    textLight: "#666666",
    background: "#f5f7fb",
    headerBg: "#ffffff",
    footerBg: "#05052d"
  },

  // ====================================================
  // 🎞️ SLIDER DE SERVICIOS DESTACADOS
  // ====================================================
  sliderServicios: {
    autoplay: true,
    intervalo: 5000,
    velocidad: 600,
    botonTexto: "📋 Ver todos los servicios",
    botonLink: "servicios.html",
    
    items: [
      {
        id: "servicio-001",
        titulo: "Servicios profesionales",
        descripcion: "Laura L. Acosta G., abogada y magíster en Derechos Humanos y Sistemas de Protección, brinda asesoría jurídica integral en Bogotá D.C., ofreciendo un acompañamiento cercano, profesional y estratégico en diversas áreas del derecho; su enfoque se basa en entender cada caso de manera personalizada, garantizando claridad, compromiso y soluciones efectivas a través de consultoría, asesoría y gestión de trámites legales, siempre con atención responsable y mediante cita previa, orientada a proteger los derechos e intereses de cada cliente con seriedad, ética y vocación de servicio.",
        imagen: "images/slider/servicio-1.jpg",
        color: "#f59e0b",
        link: "/servicios.html"
      },
      {
        id: "servicio-002",
        titulo: "{{SLIDER_TITULO_2}}",
        descripcion: "{{SLIDER_DESC_2}}",
        imagen: "images/slider/servicio-2.jpg",
        color: "#10b981",
        link: "/servicios.html"
      },
      {
        id: "servicio-003",
        titulo: "{{SLIDER_TITULO_3}}",
        descripcion: "{{SLIDER_DESC_3}}",
        imagen: "images/slider/servicio-3.jpg",
        color: "#3b82f6",
        link: "/servicios.html"
      }
    ]
  },

  // ====================================================
  // 📋 SERVICIOS (se cargarán desde JSON separado)
  // ====================================================
  servicios: {
    titulo: "Nuestros Servicios",
    subtitulo: "{{SERVICIOS_SUBTITULO}}",
    itemsPorPagina: 9,
    endpoint: "/api/public/services?tipo=temis-ad-vacatus"
  },

  // ====================================================
  // 📱 WHATSAPP - CONFIGURACIÓN GLOBAL
  // ====================================================
  whatsapp: {
    numero: "3227183654",
    mensajePorDefecto: "Hola, me gustaría recibir información sobre sus servicios",
    tooltip: "¿Necesitas ayuda?",
    posicion: "right",
    mostrarEnServicios: true,
    mostrarFlotante: true
  },

  // ====================================================
  // 📝 TEXTOS GENERALES
  // ====================================================
  textos: {
    whatsappMensaje: "Hola, me interesa conocer más sobre sus servicios",
    whatsappCitaMensaje: "Hola, quiero agendar una cita",
    buscarPlaceholder: "Buscar servicios...",
    derechosReservados: "© {year} Todos los derechos reservados - TEMIS AD VACATUS",
    volverInicio: "Volver al inicio",
    verMas: "Ver más",
    verServicios: "📋 Ver todos los servicios",
    agendarCita: "📅 Agendar cita",
    consultarWhatsapp: "Consultar por WhatsApp",
    cargando: "Cargando...",
    sinResultados: "No se encontraron servicios"
  },

  // ====================================================
  // ⚡ CONFIGURACIÓN DE CACHÉ
  // ====================================================
  cache: {
    servicios: 300000,
    bonos: 300000
  }
};