/* ==========================================================================
   JavaScript: Lógica Interactiva - Fundo del Horno
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MENÚ MÓVIL RESPONSIVE ---
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    }


    // --- 2. EL MARIDADOR INTERACTIVO DE CARNES ---
    const corteButtons = document.querySelectorAll('.corte-btn');
    const resultCard = document.getElementById('maridaje-result');
    const corteNombre = document.getElementById('corte-nombre');
    const piscoSugerido = document.getElementById('pisco-sugerido');
    const asadoConsejo = document.getElementById('asado-consejo');
    const coctelDesc = document.getElementById('coctel-desc');
    const corteIcono = document.getElementById('corte-icono');

    // Base de datos de maridajes y tips
    const maridajesData = {
        'lomo-vetado': {
            nombre: 'Lomo Vetado Premium',
            pisco: 'Fundo del Horno 35°',
            icono: 'fa-solid fa-meat',
            consejo: 'El lomo vetado necesita fuego fuerte pero constante. Séllalo por ambos lados para mantener su gran jugosidad interior. La grasa infiltrada del lomo requiere la frescura y sutil acidez del Pisco 35° en una versión cítrica para limpiar y refrescar el paladar en cada bocado.',
            coctel: '<strong>"Chileno del Fuego":</strong> Pisco 35°, jugo de limón de pica fresco, sirope de jengibre y un top de agua tónica para dar burbujas refrescantes. Decorado con una rodaja de limón sopleteada.'
        },
        'cordero': {
            nombre: 'Cordero al Palo de Fundo',
            pisco: 'Fundo del Horno Legado 40°',
            icono: 'fa-solid fa-drumstick-bite',
            consejo: 'El cordero al palo se cocina lentamente (3 a 4 horas) regado con salmuera. El humo de la leña y la grasa crujiente maridan a la perfección con nuestro Pisco 40° Legado servido puro o en las rocas. Las notas ahumadas del destilado potencian el sabor salvaje de la carne.',
            coctel: '<strong>"Legado en las Rocas":</strong> 2.5 oz de Fundo del Horno Legado 40° servido sobre una gran roca de hielo cristalino, decorado con una ramita de romero fresco ligeramente quemada en las brasas.'
        },
        'costillar': {
            nombre: 'Costillar de Cerdo aliñado',
            pisco: 'Fundo del Horno 35°',
            icono: 'fa-solid fa-bacon',
            consejo: 'Un buen costillar chileno lleva pasta de ají color, ajo y orégano. Cocínalo a fuego medio para lograr una corteza crujiente. El balance frutal y el perfil ahumado suave del Pisco 35° corta la dulzura y la grasa del cerdo de manera sublime.',
            coctel: '<strong>"Pisco Sour del Fundo":</strong> Pisco 35°, jugo de limón sutil, jarabe de goma casero y una gota de amargo de angostura, batido vigorosamente para una espuma consistente.'
        },
        'plateada': {
            nombre: 'Plateada al Horno de Barro',
            pisco: 'Fundo del Horno Legado 40°',
            icono: 'fa-solid fa-fire-burner',
            consejo: 'La plateada al horno requiere paciencia para lograr esa textura tierna que se deshace. El sabor concentrado y jugoso de esta preparación se complementa perfectamente con el carácter robusto y con cuerpo del Pisco 40° Legado, realzando los sabores del caldo.',
            coctel: '<strong>"Horno Sour Exclusivo":</strong> Pisco 40° Legado, pulpa de maracuyá madura, jarabe de romero ahumado y clara de huevo clarificada. Un cóctel denso y de gran personalidad.'
        }
    };

    if (corteButtons.length > 0 && resultCard) {
        corteButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remover clase activa de todos
                corteButtons.forEach(btn => btn.classList.remove('active'));
                
                // Agregar clase activa al actual
                button.classList.add('active');

                const corteKey = button.getAttribute('data-corte');
                const info = maridajesData[corteKey];

                if (info) {
                    // Animación de fade-out sutil antes de cambiar contenido
                    resultCard.style.opacity = '0.3';
                    resultCard.style.transform = 'translateY(10px)';

                    setTimeout(() => {
                        // Cambiar textos
                        corteNombre.textContent = info.nombre;
                        piscoSugerido.textContent = info.pisco;
                        asadoConsejo.textContent = info.consejo;
                        coctelDesc.innerHTML = info.coctel;
                        
                        // Cambiar icono
                        corteIcono.className = `${info.icono} big-icon`;

                        // Animación de fade-in
                        resultCard.style.opacity = '1';
                        resultCard.style.transform = 'translateY(0)';
                    }, 250);
                }
            });
        });
        
        // Estilos iniciales para transiciones en la tarjeta de resultado
        resultCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    }


    // --- 3. ENVÍO FORMULARIO DEL CLUB DE ASADORES ---
    const signupForm = document.getElementById('club-signup-form');
    const formContainer = document.getElementById('form-container');
    const successMsg = document.getElementById('success-msg');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnIcon = document.getElementById('btn-icon');

    if (signupForm && successMsg) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Deshabilitar botón y simular envío premium (loading)
            submitBtn.disabled = true;
            btnText.textContent = 'Procesando Invitación...';
            btnIcon.className = 'fa-solid fa-circle-notch fa-spin';

            setTimeout(() => {
                // Ocultar formulario de manera fluida
                signupForm.classList.add('d-none');
                
                // Si el contenedor tiene textos previos, los ocultamos
                const titleForm = formContainer.querySelector('h3');
                const descForm = formContainer.querySelector('p');
                if (titleForm) titleForm.classList.add('d-none');
                if (descForm) descForm.classList.add('d-none');

                // Mostrar mensaje de éxito
                successMsg.classList.remove('d-none');
            }, 1800);
        });
    }

});
