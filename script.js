
"use strict";

document.documentElement.classList.add("js-enabled");

// ==========================================
// DEVFORGE RELEASE CONFIGURATION
// ==========================================

const RELEASE = {
    version: "0.9.14",

    downloadURL:
        "https://github.com/isikeren318-tech/DevForge/releases/download/v0.9.14/DevForge-0.9.14-Windows-x64.zip",

    fileName: "DevForge-0.9.14-Windows-x64.zip"
};

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==========================================
// SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }
    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


// ==========================================
// STAGGER ANIMATIONS
// ==========================================

document.querySelectorAll(
    ".feature-grid, .studio-grid"
).forEach(grid => {

    Array.from(grid.children).forEach((card, index) => {

        card.style.setProperty(
            "--delay",
            `${(index % 3) * 100}ms`
        );

    });

});


// ==========================================
// MOUSE BACKGROUND GLOW
// ==========================================

const mouseGlow = document.getElementById("mouseGlow");

if (
    mouseGlow &&
    !reducedMotion &&
    window.matchMedia("(pointer: fine)").matches
) {

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;

    let currentX = targetX;
    let currentY = targetY;

    let animationFrame = null;

    function animateGlow() {

        currentX += (targetX - currentX) * 0.12;
        currentY += (targetY - currentY) * 0.12;

        mouseGlow.style.left = `${currentX}px`;
        mouseGlow.style.top = `${currentY}px`;

        if (
            Math.abs(targetX - currentX) > 0.5 ||
            Math.abs(targetY - currentY) > 0.5
        ) {

            animationFrame = requestAnimationFrame(
                animateGlow
            );

        } else {

            animationFrame = null;

        }

    }

    window.addEventListener("pointermove", event => {

        targetX = event.clientX;
        targetY = event.clientY;

        if (animationFrame === null) {

            animationFrame = requestAnimationFrame(
                animateGlow
            );

        }

    }, { passive: true });

}


// ==========================================
// FEATURE CARD LIGHT EFFECT
// ==========================================

document.querySelectorAll(".feature-card").forEach(card => {

    card.addEventListener("pointermove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);

    });

});


// ==========================================
// SCROLL PROGRESS
// ==========================================

const scrollProgress = document.getElementById(
    "scrollProgress"
);

const header = document.querySelector(".header");

let scrollScheduled = false;

function updateScroll() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percentage = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    scrollProgress.style.width =
        `${Math.min(100, Math.max(0, percentage))}%`;

    header.classList.toggle(
        "scrolled",
        scrollTop > 20
    );

    updateActiveNavigation();

    scrollScheduled = false;

}

window.addEventListener("scroll", () => {

    if (!scrollScheduled) {

        scrollScheduled = true;

        requestAnimationFrame(updateScroll);

    }

}, { passive: true });

window.addEventListener("resize", updateScroll);


// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

const sections = Array.from(navigationLinks)
    .map(link => {

        return document.querySelector(
            link.getAttribute("href")
        );

    })
    .filter(Boolean);

function updateActiveNavigation() {

    let activeSection = "";

    sections.forEach(section => {

        const rect = section.getBoundingClientRect();

        if (rect.top <= 160 && rect.bottom > 160) {

            activeSection = section.id;

        }

    });

    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") ===
                `#${activeSection}`
        );

    });

}

updateScroll();


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.getElementById("menuButton");

const navLinks = document.getElementById("navLinks");

function closeMenu() {

    navLinks.classList.remove("open");

    menuButton.textContent = "☰";

    menuButton.setAttribute(
        "aria-expanded",
        "false"
    );

}

menuButton.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuButton.textContent = isOpen ? "×" : "☰";

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

navigationLinks.forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMenu();

    }

});

document.addEventListener("click", event => {

    if (
        !navLinks.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {

        closeMenu();

    }

});


// ==========================================
// SCREENSHOT FALLBACK
// ==========================================

const screenshot = document.getElementById(
    "appScreenshot"
);

const previewFallback = document.getElementById(
    "previewFallback"
);

function showPreviewFallback() {

    screenshot.hidden = true;

    previewFallback.hidden = false;

}

screenshot.addEventListener(
    "error",
    showPreviewFallback
);

if (
    screenshot.complete &&
    screenshot.naturalWidth === 0
) {

    showPreviewFallback();

}


// ==========================================
// TOAST NOTIFICATIONS
// ==========================================

const toast = document.getElementById("toast");

const toastMessage = document.getElementById(
    "toastMessage"
);

const closeToast = document.getElementById(
    "closeToast"
);

let toastTimeout = null;

function showToast(message) {

    clearTimeout(toastTimeout);

    toastMessage.textContent = message;

    toast.classList.add("show");

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 5000);

}

closeToast.addEventListener("click", () => {

    clearTimeout(toastTimeout);

    toast.classList.remove("show");

});


// ==========================================
// DEVFORGE DOWNLOAD SYSTEM
// ==========================================

let downloadLocked = false;

function downloadDevForge(event) {

    if (event) {

        event.preventDefault();

    }

    if (downloadLocked) {

        return;

    }

    if (!RELEASE.downloadURL.trim()) {

        showToast(
            "DevForge indirme paketi henüz yayınlanmadı."
        );

        return;

    }

    downloadLocked = true;

    const link = document.createElement("a");

    link.href = RELEASE.downloadURL;

    link.download = RELEASE.fileName;

    link.rel = "noopener noreferrer";

    document.body.appendChild(link);

    showToast(
        `DevForge ${RELEASE.version} indirme isteği gönderildi.`
    );

    link.click();

    link.remove();

    setTimeout(() => {

        downloadLocked = false;

    }, 2000);

}


// ==========================================
// CONNECT ALL DOWNLOAD BUTTONS
// ==========================================

const downloadButtons = document.querySelectorAll(
    "#downloadButton, .hero-actions .primary-button, .nav-download"
);

downloadButtons.forEach(button => {

    button.addEventListener(
        "click",
        downloadDevForge
    );

});


// ==========================================
// IMAGE DRAG PREVENTION
// ==========================================

document.querySelectorAll("img").forEach(image => {

    image.draggable = false;

    image.addEventListener("dragstart", event => {

        event.preventDefault();

    });

});


// ==========================================
// TEXT SELECTION PREVENTION
// ==========================================

document.addEventListener("selectstart", event => {

    event.preventDefault();

});


// ==========================================
// FOOTER YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================================
// READY
// ==========================================

console.log(
    `%c DevForge ${RELEASE.version} `,
    "background:#9872f5;color:#100b1a;" +
    "font-size:18px;font-weight:bold;padding:8px;"
);

console.log(
    "DevForge resmi web sitesi hazır."
);

console.log(
    "Release:",
    RELEASE.version
);

console.log(
    "Download:",
    RELEASE.downloadURL
);
