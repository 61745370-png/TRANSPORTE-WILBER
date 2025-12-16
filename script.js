document.addEventListener("DOMContentLoaded", () => {
  // 1. Obtener referencias a elementos clave (ahora con los IDs correctos)
  const formulario = document.getElementById("contacto-form"); 
  const heroBtn = document.getElementById("hero-btn");
  const enviarBtn = document.getElementById("enviar-btn");
  const estadoEnvio = document.getElementById("estado-envio"); 
  const navLinks = document.querySelectorAll('.main-nav a');

  // 2. Navegación Suave (para enlaces del menú)
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Actualiza clase 'active' en el menú
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // 3. Scroll suave para botón principal ("hero")
  if (heroBtn) {
    heroBtn.addEventListener('click', () => {
      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // **INICIO DE CÓDIGO CLAVE: Manejo del Formulario**
  if (enviarBtn && estadoEnvio && formulario) {
    enviarBtn.addEventListener('click', e => {
      e.preventDefault();

      // Validación de campos usando los IDs 'nombre' y 'mensaje' del HTML
      const nombre = document.getElementById('nombre').value.trim();
      const mensaje = document.getElementById('mensaje').value.trim();

      if (!nombre || !mensaje) {
        estadoEnvio.style.color = 'red';
        estadoEnvio.textContent = "⚠️ Error: Por favor, completa tu Nombre y Mensaje.";
        return; 
      }

      // 1. Iniciar Simulación: Botón a "Enviando..." y deshabilitado
      enviarBtn.disabled = true;
      enviarBtn.textContent = "Enviando...";
      estadoEnvio.textContent = ""; // Limpia mensajes previos

      // 2. Espera simulada (2 segundos)
      setTimeout(() => {
        
        // 3. Mostrar el mensaje de ÉXITO
        estadoEnvio.style.color = 'green';
        estadoEnvio.textContent = "✅ Solicitud de cotización enviada con éxito. Nos pondremos en contacto contigo pronto.";
        
        // 4. Restablecer el formulario y el botón
        enviarBtn.disabled = false;
        enviarBtn.textContent = "Enviar Solicitud";
        formulario.reset();
        
      }, 2000); 
    });
  }
  // **FIN DE CÓDIGO CLAVE**

  // 4. Detección de Scroll para Menú Activo
  window.addEventListener('scroll', () => {
    let fromTop = window.scrollY + 100;

    navLinks.forEach(link => {
      const section = document.querySelector(link.hash);
      
      if (section) {
        if (
          section.offsetTop <= fromTop &&
          section.offsetTop + section.offsetHeight > fromTop
        ) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });
});