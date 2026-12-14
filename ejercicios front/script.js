const boton = document.getElementById('toggleMenu');
const nav = document.getElementById('navLinks');

if (boton && nav) {
    boton.addEventListener('click', function() {
        const isOpen = nav.classList.toggle('abierto');
        boton.setAttribute('aria-expanded', String(isOpen));
        boton.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            nav.classList.remove('abierto');
            boton.setAttribute('aria-expanded', 'false');
            boton.setAttribute('aria-label', 'Abrir menú');
        });
    });
}


