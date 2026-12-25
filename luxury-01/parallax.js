/* =========================================
EVENT BACKGROUND PARALLAX
========================================= */
(() => {
    const scrollPanel = document.querySelector(".right-side");
    const eventSection = document.querySelector("#event");
    const eventBackground = document.querySelector(
        "#event .event-background"
    );

    if (!scrollPanel || !eventSection || !eventBackground) {
        return;
    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // Pengaturan kekuatan parallax
    const PARALLAX_SPEED = 0.18;
    const MAX_MOVEMENT = 120;

    let animationFrame = null;

    function updateEventParallax() {
        animationFrame = null;

        if (reducedMotion.matches) {
            eventBackground.style.setProperty(
                "--event-parallax-y",
                "0px"
            );
            return;
        }

        const eventRect = eventSection.getBoundingClientRect();

        // Deteksi apakah scroll menggunakan panel kanan
        // atau menggunakan halaman/window.
        const panelIsScrollable =
            scrollPanel.scrollHeight >
            scrollPanel.clientHeight + 1;

        let distance;

        if (panelIsScrollable) {
            const panelRect = scrollPanel.getBoundingClientRect();
            distance = panelRect.top - eventRect.top;
        } else {
            distance = -eventRect.top;
        }

        // Gerakan background lebih lambat dari konten
        const movement = Math.min(
            MAX_MOVEMENT,
            Math.max(0, distance * PARALLAX_SPEED)
        );

        eventBackground.style.setProperty(
            "--event-parallax-y",
            `${movement}px`
        );
    }

    function requestParallaxUpdate() {
        if (animationFrame !== null) return;

        animationFrame = requestAnimationFrame(
            updateEventParallax
        );
    }

    // Scroll panel kanan (desktop)
    scrollPanel.addEventListener(
        "scroll",
        requestParallaxUpdate,
        { passive: true }
    );

    // Scroll halaman (Android / mobile)
    window.addEventListener(
        "scroll",
        requestParallaxUpdate,
        { passive: true }
    );

    // Perubahan ukuran layar
    window.addEventListener(
        "resize",
        requestParallaxUpdate,
        { passive: true }
    );

    if (reducedMotion.addEventListener) {
        reducedMotion.addEventListener(
            "change",
            requestParallaxUpdate
        );
    }

    requestParallaxUpdate();
})();