/**
 * ============================================================================
 * ARCHIVO: main.js
 * RUTA:    frontend/templates/base-servicios-profesionales/js/main.js
 * VERSIÓN: 2.0.0 (PLANTILLA BASE)
 * ============================================================================
 * 
 * PROPÓSITO:
 *   Orquestador principal para servicios profesionales.
 *   Este archivo es parte de la plantilla base y será copiado
 *   a cada cliente que use este modelo de negocio.
 * 
 * ============================================================================
 * INSTRUCCIONES:
 *   NO MODIFICAR ESTE ARCHIVO DIRECTAMENTE EN LA CARPETA DEL CLIENTE.
 *   Las personalizaciones se hacen desde config.js y servicios.json
 * ============================================================================
 */

const CONFIG = window.CONFIG || {};

// ================= SLIDER DE SERVICIOS =================
function initSliderServicios() {
  const track = document.getElementById('sliderTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (!track || !CONFIG.sliderServicios?.items) return;
  
  let currentIndex = 0;
  const items = CONFIG.sliderServicios.items;
  const intervalo = CONFIG.sliderServicios.intervalo || 5000;
  
  track.innerHTML = items.map((servicio, index) => `
    <div class="slide-servicio" data-index="${index}">
      <div class="servicio-card-slider" style="background: ${servicio.color || '#0b4edb'}">
        <h3>${servicio.titulo}</h3>
        <p>${servicio.descripcion}</p>
        <a href="${servicio.link}" class="btn-servicio">Ver más</a>
      </div>
    </div>
  `).join('');
  
  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }
  
  function nextSlide() {
    currentIndex = (currentIndex + 1) % items.length;
    updateSlider();
  }
  
  function prevSlide() {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateSlider();
  }
  
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  if (CONFIG.sliderServicios.autoplay) {
    setInterval(nextSlide, intervalo);
  }
  
  updateSlider();
}

// ================= CARGAR SERVICIOS =================
async function cargarServicios() {
  const container = document.getElementById('servicios-container') || 
                    document.getElementById('servicios-destacados');
  
  if (!container) return;
  
  try {
    // Intentar cargar desde servicios.json (archivo independiente)
    const response = await fetch('servicios.json');
    const data = await response.json();
    
    if (data.servicios && data.servicios.length > 0) {
      const servicios = container.id === 'servicios-destacados' 
        ? data.servicios.filter(s => s.destacado).slice(0, 3)
        : data.servicios;
      
      container.innerHTML = servicios.map(serv => `
        <div class="servicio-card">
          <h3>${serv.nombre}</h3>
          <p class="servicio-descripcion">${serv.descripcion}</p>
          
          ${serv.incluye ? `
            <div class="servicio-incluye">
              <strong>Incluye:</strong>
              <ul>
                ${serv.incluye.map(item => `<li>${item}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
          
          <div class="servicio-info">
            ${serv.duracion ? `<span class="servicio-duracion">⏱️ ${serv.duracion}</span>` : ''}
            ${serv.precio ? `<span class="servicio-precio">${typeof serv.precio === 'number' ? '$' + serv.precio.toLocaleString() : serv.precio}</span>` : ''}
          </div>
          
          ${serv.periodo ? `<div class="servicio-periodo">📅 ${serv.periodo}</div>` : ''}
          
          <button class="btn-whatsapp-servicio" 
                  data-mensaje="${serv.whatsappMensaje || 'Hola, me interesa este servicio'}">
            <img src="logos/whatsapp.png" alt="WhatsApp">
            Consultar por WhatsApp
          </button>
        </div>
      `).join('');
    }
  } catch (error) {
    console.error('Error cargando servicios:', error);
    container.innerHTML = '<p class="error">Error cargando servicios</p>';
  }
}

// ================= BOTONES WHATSAPP =================
function initWhatsappButtons() {
  const whatsappFloat = document.querySelector('.whatsapp-float');
  if (whatsappFloat && CONFIG.whatsapp?.numero) {
    const numero = CONFIG.whatsapp.numero.replace(/\D/g, '');
    const mensaje = encodeURIComponent(CONFIG.whatsapp.mensajePorDefecto || 'Hola, me gustaría recibir información');
    whatsappFloat.href = `https://wa.me/${numero}?text=${mensaje}`;
  }
  
  document.querySelectorAll('.btn-whatsapp-servicio').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const numero = CONFIG.whatsapp?.numero?.replace(/\D/g, '') || '';
      const mensaje = encodeURIComponent(btn.dataset.mensaje || 'Hola, me interesa este servicio');
      window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
    });
  });
}

// ================= INICIALIZACIÓN =================
document.addEventListener('DOMContentLoaded', () => {
  initSliderServicios();
  cargarServicios();
  initWhatsappButtons();
  
  console.log('✅ Sitio de servicios profesionales inicializado');
});