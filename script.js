// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Desplazamiento Suave (Smooth Scroll) ---
    const menuLinks = document.querySelectorAll('.navbar a');

    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Evitar el salto brusco por defecto
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Calcular posición descontando el alto del header sticky
                const headerOffset = document.querySelector('.main-header').offsetHeight;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 2. Validación de Formulario de Contacto ---
    const contactForm = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevenir envío tradicional del formulario

        // Captura de valores de los inputs
        const nameValue = document.getElementById('name').value.trim();
        const emailValue = document.getElementById('email').value.trim();
        const messageValue = document.getElementById('message').value.trim();

        // Expresión regular básica para evaluar el correo electrónico
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validaciones condicionales
        if (nameValue === "" || emailValue === "" || messageValue === "") {
            showFeedback("Por favor, completa todos los campos requeridos.", "error");
            return;
        }

        if (!emailPattern.test(emailValue)) {
            showFeedback("Por favor, introduce una dirección de correo válida.", "error");
            return;
        }

        // Si pasa todas las validaciones satisfactoriamente
        showFeedback(`¡Gracias, ${nameValue}! Tu mensaje ha sido enviado con éxito.`, "success");
        contactForm.reset(); // Limpiar el formulario
    });

    // Función auxiliar para mostrar alertas estilizadas dentro de la tarjeta
    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = "form-feedback"; // Resetea clases anteriores
        
        if (type === "success") {
            feedback.classList.add('success');
        } else {
            feedback.classList.add('error');
        }
        
        feedback.classList.remove('hidden');
    }
});// JavaScript Document