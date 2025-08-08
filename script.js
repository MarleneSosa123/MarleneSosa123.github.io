// Esperar a que cargue DOM
document.addEventListener('DOMContentLoaded', () => {
    // animación de entrada del container
    const container = document.querySelector('.container');
    if (container) {
        container.style.opacity = 0;
        container.style.transition = 'opacity 600ms ease';
        requestAnimationFrame(() => container.style.opacity = 1);
    }

    // Submenú: mostrar por hover (desktop) y por click (móvil)
    const submenu = document.querySelector('.submenu');
    const submenuToggle = document.querySelector('.submenu-toggle');
    const submenuItems = document.querySelector('.submenu-items');

    if (submenu) {
        // Hover para escritorio
        submenu.addEventListener('mouseenter', () => {
            submenuItems.style.display = 'block';
            submenuItems.style.opacity = 0;
            submenuItems.style.transition = 'opacity 200ms ease';
            requestAnimationFrame(() => submenuItems.style.opacity = 1);
        });
        submenu.addEventListener('mouseleave', () => {
            submenuItems.style.opacity = 0;
            setTimeout(() => { submenuItems.style.display = ''; }, 220);
        });

        // Toggle por click (útil en móviles)
        if (submenuToggle) {
            submenuToggle.addEventListener('click', (ev) => {
                ev.preventDefault();
                // alternar una clase "open" para mantenerlo abierto
                submenuItems.classList.toggle('open');
                // si está abierto, aseguramos display block
                if (submenuItems.classList.contains('open')) submenuItems.style.display = 'block';
                else submenuItems.style.display = '';
            });

            // cerrar si se hace click fuera
            document.addEventListener('click', (e) => {
                if (!submenu.contains(e.target)) {
                    submenuItems.classList.remove('open');
                    submenuItems.style.display = '';
                }
            });
        }
    }

    // Destacar link activo según scroll (IntersectionObserver)
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main .panel, main section');
    if ('IntersectionObserver' in window) {
        const obsOptions = { root: null, rootMargin: ' -20% 0px -40% 0px', threshold: 0 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.id;
                const link = document.querySelector('.site-nav a[href="#' + id + '"]');
                if (link) {
                    if (entry.isIntersecting) {
                        navLinks.forEach(a => a.classList.remove('active'));
                        link.classList.add('active');
                    }
                }
            });
        }, obsOptions);
        sections.forEach(sec => observer.observe(sec));
    }

    // Demo: cambiar apariencia del demo-box
    const demoBox = document.getElementById('demoBox');
    const toggleTheme = document.getElementById('toggleTheme');
    if (toggleTheme && demoBox) {
        toggleTheme.addEventListener('click', () => {
            demoBox.classList.toggle('alt');
        });
    }

    // Panel dinámico (mostrar / ocultar con animación)
    const togglePanel = document.getElementById('togglePanel');
    const dynamicPanel = document.getElementById('dynamicPanel');
    if (togglePanel && dynamicPanel) {
        togglePanel.addEventListener('click', () => {
            dynamicPanel.classList.toggle('open');
        });
    }

    // VALIDACIÓN DEL FORMULARIO (mensajes en linea)
    const form = document.getElementById('miFormulario');
    const formMessage = document.getElementById('formMessage');

    function showFieldError(fieldName, message) {
        const span = document.querySelector('.field-error[data-for="' + fieldName + '"]');
        if (span) span.textContent = message || '';
    }

    function clearFieldErrors() {
        document.querySelectorAll('.field-error').forEach(s => s.textContent = '');
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            clearFieldErrors();
            formMessage.textContent = '';

            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            let ok = true;

            if (nombre.length < 3) {
                showFieldError('nombre', 'El nombre debe tener al menos 3 caracteres.');
                ok = false;
            }
            // simple regex para validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFieldError('email', 'Ingrese un correo válido.');
                ok = false;
            }
            if (mensaje.length > 500) {
                showFieldError('mensaje', 'El mensaje no puede superar 500 caracteres.');
                ok = false;
            }

            if (!ok) {
                formMessage.style.color = '#b00020';
                formMessage.textContent = 'Hay errores en el formulario. Revise los campos indicados.';
                return;
            }

            // Simular "envío" exitoso
            formMessage.style.color = '#075';
            formMessage.textContent = 'Formulario enviado correctamente. (simulado)';
            form.reset();

            // quitar mensaje después de unos segundos
            setTimeout(() => { formMessage.textContent = ''; }, 5000);
        });
    }

    // Suavizado adicional: cerrar submenu al navegar por anclas (útil en móviles)
    document.querySelectorAll('.site-nav a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
            // cerrar submenu si estaba abierto
            if (submenuItems) {
                submenuItems.classList.remove('open');
                submenuItems.style.display = '';
            }
        });
    });
});

