// script.js

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");
    const totalSections = sections.length;
    let currentSection = 0;

    // --- Ocultar la barra de scroll ---
    document.body.style.overflow = "hidden";

    // --- Función para ir a la sección actual sin agregar espacio ---
    function goToSection(index) {
        if (index < 0) index = 0;
        if (index >= totalSections) index = totalSections - 1;
        currentSection = index;

        const target = sections[index];
        const top = window.scrollY + target.getBoundingClientRect().top;

        window.scrollTo({ top: top, behavior: "smooth" });

        // Animación de entrada de la sección
        const animElems = target.querySelectorAll(
            ".scroll-anim, .hero-content, .content-box, h1, h2, h3, p"
        );
        animElems.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(60px) scale(0.95)";
            requestAnimationFrame(() => {
                el.style.transition =
                    "all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
                el.style.opacity = "1";
                el.style.transform = "translateY(0px) scale(1)";
            });
        });
    }

    // --- Scroll del ratón ---
    window.addEventListener(
        "wheel",
        e => {
            e.preventDefault();
            if (e.deltaY > 0) goToSection(currentSection + 1);
            if (e.deltaY < 0) goToSection(currentSection - 1);
        },
        { passive: false }
    );

    // --- Flechas arriba / abajo ---
    window.addEventListener("keydown", e => {
        if (e.key === "ArrowDown") goToSection(currentSection + 1);
        if (e.key === "ArrowUp") goToSection(currentSection - 1);
    });

    // --- Animaciones de scroll + parallax ---
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        sections.forEach(sec => {
            const animElems = sec.querySelectorAll(
                ".scroll-anim, .hero-content, .content-box, h1, h2, h3, p"
            );
            const rect = sec.getBoundingClientRect();

            animElems.forEach(el => {
                if (rect.top < window.innerHeight * 0.85) {
                    el.style.transition =
                        "all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
                    el.style.opacity = "1";
                    el.style.transform = "translateY(0px) rotateX(0deg)";
                } else {
                    el.style.opacity = "0";
                    el.style.transform = "translateY(60px) rotateX(10deg)";
                }
            });

            const bg = sec.querySelector(".bg-layer");
            if (bg) {
                bg.style.transform = `translateY(${scrollTop * 0.2}px) scale(1.2)`;
            }
        });

        // Actualizar sección actual
        sections.forEach((sec, i) => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                currentSection = i;
            }
        });
    });

    // --- Inicializar animaciones ---
    sections.forEach(sec => {
        const animElems = sec.querySelectorAll(
            ".scroll-anim, .hero-content, .content-box, h1, h2, h3, p"
        );
        animElems.forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(60px) rotateX(10deg)";
        });
    });

    // Ir a la primera sección al cargar
    goToSection(0);
});