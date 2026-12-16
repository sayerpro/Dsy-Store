/* ============================================================
   Dsy ONLINE STORE — Lógica de contacto y catálogos de mugs y termos
   ============================================================ */

const WHATSAPP_NUMBER = "573232653744";
const CONTACT_EMAIL = "dsyregalos@gmail.com";

const TAZAS_PERSONALIZADAS = [
  {
    name: "Mug Borde & Oreja Dorada (11 oz)",
    category: "seleccion-colombia",
    tag: "Cerámica • Oro",
    image: "images/mugs/seleccion-colombia/mug-seleccion-colombia-01.jpeg",
    description: "Cerámica de alta calidad con borde y asa dorada. Personalizable con escudo, nombre o frase.",
  },
  {
    name: "Mug Personalizada Magica",
    category: "magico-personalizado",
    tag: "A medida",
    image: "images/mugs/magico-personalizado/mug-magico-personalizado-01.jpeg",
    description: "Ideal para regalos especiales, cumpleaños o detalles diarios con un toque oculto.",
  },
  {
    name: "Mug Edición Mascotas",
    category: "mascotas",
    tag: "Mascotas • Exclusiva",
    image: "images/mugs/mascotas/mug-mascotas-01.jpeg",
    description: "Diseñada para celebrar la vida de tus mascotas, diseño exclusivo.",
  },
  {
    name: "Mug Ceramica con Color",
    category: "personalizados",
    tag: "Color • Exclusiva",
    image: "images/mugs/personalizados/mug-personalizado-01.jpeg",
    description: "Agrega tu frase favorita o mensaje corto en acabado nítido y duradero.",
  },
  {
    name: "Mug Ceramica Rosa",
    category: "personalizados",
    tag: "Rosa",
    image: "images/mugs/personalizados/mug-personalizado-02.jpeg",
    description: "Personalización completa con colores vivos y excelente acabado.",
  },
  {
    name: "Mug Grinch Navideño",
    category: "grinch-navideno",
    tag: "Navidad • Exclusiva",
    image: "images/mugs/grinch-navideno/mug-grinch-navideno-01.jpeg",
    description:
      "☕ ¡LA NAVIDAD SE DISFRUTA MEJOR EN UN MUG ESPECIAL! 🎄✨ 🎁 Sorprende con un detalle lleno de magia y espíritu navideño.",
  },
  {
    name: "Mug Edición Navideña",
    category: "edicion-navidad",
    tag: "Navidad • Exclusiva",
    image: "images/mugs/edicion-navidad/mug-edicion-navidad-01.jpeg",
    description: "❤️ Mugs edición Navidad, perfectos para regalar o consentirte. 🎄✨ ¡Pide el tuyo y celebra esta época con mucho estilo!",
  },
  {
    name: "Mug Edición Navideña",
    category: "edicion-navidad",
    tag: "Navidad • Exclusiva",
    image: "images/mugs/edicion-navidad/mug-edicion-navidad-02.jpeg",
    description:
      "🎄☕ ¡La magia de la Navidad llega en cada sorbo! 🎅✨ Personaliza tu mug con un diseño único y especial para esta temporada.",
  },
  {
    name: "Mug Princesa Merry Christmas",
    category: "edicion-navidad",
    tag: "Navidad • Personalizado",
    image: "images/mugs/edicion-navidad/mug-edicion-navidad-03.jpeg",
    description:
      "Mug navideño con diseño de princesas, gatito azul y colores festivos. Personalízalo con el nombre de tu princesa para crear un detalle único y especial.",
  },
  {
    name: "Mug Grinch Navideño",
    category: "grinch-navideno",
    tag: "Navidad • Exclusiva",
    image: "images/mugs/grinch-navideno/mug-grinch-navideno-02.jpeg",
    description: "Diseño especial inspirado en el Grinch para regalos y celebraciones navideñas.",
  },
  {
    name: "Mug Grinch Navideño",
    category: "grinch-navideno",
    tag: "Navidad • Exclusiva",
    image: "images/mugs/grinch-navideno/mug-grinch-navideno-03.jpeg",
    description: "Diseño navideño exclusivo del Grinch, personalizado con los detalles que prefieras.",
  },
  {
    name: "Mug Grinch Navideño",
    category: "grinch-navideno",
    tag: "Navidad • Exclusiva",
    image: "images/mugs/grinch-navideno/mug-grinch-navideno-04.jpeg",
    description: "Mug temático navideño del Grinch con acabados llenos de color y personalidad.",
  },
];

const TERMOS_PERSONALIZADOS = [
  {
    name: "¡Termo Edición Mascotas!",
    category: "mascotas",
    tag: "Termos • Mascotas",
    image: "images/termos/mascotas/termo-mascotas-01.jpeg",
    description:
      "¡El detalle perfecto para quienes aman a sus peluditos! Termo personalizable con imagen, nombre o frase especial para tu mascota.",
  },
  {
    name: "Termo Sport",
    category: "deportes",
    tag: "Termos • Deportivos",
    image: "images/termos/deportes/termo-deportes-01.jpeg",
    description:
      "¡Personaliza cada momento con tu bebida favorita! Termo con diseño exclusivo y personalizado, elaborado en aluminio, ideal para conservar tus bebidas frías o calientes hasta por 4 horas. Detalle perfecto para regalar o acompañarte en cada momento del día.",
  },
  {
    name: "Termo Colegial",
    category: "colegio",
    tag: "Termos • Escolar",
    image: "images/termos/colegio/termo-colegio-01.jpeg",
    description:
      "La hidratación también va llena de diversión! Acompaña cada aventura escolar con un termo personalizado con su nombre y personaje favorito. Un diseño único y especial para llevar todos los días a clases.",
  },
  {
    name: "Termo Bicolor",
    category: "bicolor-personalizado",
    tag: "Termos • Bicolor",
    image: "images/termos/bicolor-personalizado/termo-bicolor-personalizado-01.jpeg",
    description:
      "¡Dos colores, un estilo único! Dale un toque especial a cada sorbo con nuestro termo bicolor personalizado. Agrega tu nombre, una frase, logo o diseño favorito y crea un accesorio que refleje tu personalidad. Estilos y colores sujetos a disponibilidad.",
  },
];

const refreshIcons = () => {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
};

const showToast = (message) => {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.innerHTML = `<i data-lucide="check-circle-2" class="icon-sm gold-text"></i><span>${message}</span>`;

  container.appendChild(toast);
  refreshIcons();

  setTimeout(() => {
    toast.remove();
  }, 3000);
};

window.copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    showToast("Correo copiado al portapapeles.");
  } catch {
    showToast(`Correo: ${CONTACT_EMAIL}`);
  }
};

const setMenuState = (open) => {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");

  mobileMenu?.classList.toggle("hidden", !open);
  iconOpen?.classList.toggle("hidden", open);
  iconClose?.classList.toggle("hidden", !open);
  menuBtn?.setAttribute("aria-expanded", String(open));
};

const setActiveNav = (sectionId) => {
  document.querySelectorAll(".menu-item, .mobile-menu-item").forEach((link) => {
    link.classList.toggle("active", link.dataset.section === sectionId);
  });
};

window.showMainView = (targetSectionId = "inicio") => {
  const mainSections = document.getElementById("main-sections");
  const tazasView = document.getElementById("tazas-view");

  tazasView?.classList.add("hidden");
  mainSections?.classList.remove("hidden");
  setMenuState(false);
  setActiveNav(targetSectionId);

  if (targetSectionId) {
    const el = document.getElementById(targetSectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
};

window.openTazasView = (event) => {
  if (event) event.preventDefault();

  const mainSections = document.getElementById("main-sections");
  const tazasView = document.getElementById("tazas-view");

  mainSections?.classList.add("hidden");
  tazasView?.classList.remove("hidden");
  setMenuState(false);
  setActiveNav("tazas-personalizadas");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.openImageModal = (src, title) => {
  const modal = document.getElementById("image-modal");
  const img = document.getElementById("image-modal-img");
  const caption = document.getElementById("image-modal-caption");
  if (!modal || !img || !caption) return;

  img.src = src;
  img.alt = title;
  caption.textContent = title;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
};

window.closeImageModal = () => {
  const modal = document.getElementById("image-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
};

const renderTazasGrid = () => {
  const collections = [
    { order: 1, category: "edicion-navidad", gridId: "tazas-navidad-grid" },
    { order: 2, category: "grinch-navideno", gridId: "tazas-grinch-grid" },
    { order: 3, category: "personalizados", gridId: "tazas-personalizados-grid" },
    { order: 4, category: "magico-personalizado", gridId: "tazas-magico-grid" },
    { order: 5, category: "mascotas", gridId: "tazas-mascotas-grid" },
    { order: 6, category: "seleccion-colombia", gridId: "tazas-colombia-grid" },
  ];

  collections
    .sort((a, b) => a.order - b.order)
    .forEach(({ category, gridId }) => {
      const grid = document.getElementById(gridId);
      if (!grid) return;

      const sectionHead = grid.previousElementSibling;
      if (sectionHead?.classList.contains("section-head")) {
        grid.parentElement.append(sectionHead, grid);
      }

      grid.innerHTML = TAZAS_PERSONALIZADAS.filter((taza) => taza.category === category)
        .map((taza) => {
          const msg = encodeURIComponent(`¡Hola Dsy ONLINE STORE! Me interesa el mug: ${taza.name}`);
          const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
          const safeTitle = taza.name.replace(/'/g, "\\'");

          return `
          <article class="taza-card">
            <div>
              <div class="taza-img-wrap">
                <img
                  src="${taza.image}"
                  alt="${taza.name}"
                  onclick="openImageModal('${taza.image}', '${safeTitle}')"
                />
              </div>
              <div class="taza-body">
                <span class="taza-tag">${taza.tag}</span>
                <h3>${taza.name}</h3>
                <p>${taza.description}</p>
              </div>
            </div>
            <div class="taza-footer">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm btn-full">
                Consultar por WhatsApp
              </a>
            </div>
          </article>
        `;
        })
        .join("");
    });
};

const renderTermosGrid = () => {
  const collections = [
    { order: 1, category: "mascotas", gridId: "termos-mascotas-grid" },
    { order: 2, category: "deportes", gridId: "termos-deportes-grid" },
    { order: 3, category: "colegio", gridId: "termos-colegio-grid" },
    { order: 4, category: "bicolor-personalizado", gridId: "termos-bicolor-grid" },
  ];

  collections
    .sort((a, b) => a.order - b.order)
    .forEach(({ category, gridId }) => {
      const grid = document.getElementById(gridId);
      if (!grid) return;

      const sectionHead = grid.previousElementSibling;
      if (sectionHead?.classList.contains("section-head")) {
        grid.parentElement.append(sectionHead, grid);
      }

      grid.innerHTML = TERMOS_PERSONALIZADOS.filter((termo) => termo.category === category)
        .map((termo) => {
          const msg = encodeURIComponent(`¡Hola Dsy ONLINE STORE! Me interesa el termo: ${termo.name}`);
          const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
          const safeTitle = termo.name.replace(/'/g, "\\'");

          return `
        <article class="taza-card">
          <div>
            <div class="taza-img-wrap">
              <img
                src="${termo.image}"
                alt="${termo.name}"
                onclick="openImageModal('${termo.image}', '${safeTitle}')"
              />
            </div>
            <div class="taza-body">
              <span class="taza-tag">${termo.tag}</span>
              <h3>${termo.name}</h3>
              <p>${termo.description}</p>
            </div>
          </div>
          <div class="taza-footer">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm btn-full">
              Consultar por WhatsApp
            </a>
          </div>
        </article>
      `;
        })
        .join("");
    });
};

const initMenuAndScroll = () => {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const header = document.getElementById("main-header");

  menuBtn?.addEventListener("click", () => {
    const isHidden = mobileMenu?.classList.contains("hidden");
    setMenuState(Boolean(isHidden));
  });

  const sections = document.querySelectorAll(".scroll-section");
  const observer = new IntersectionObserver(
    (entries) => {
      const tazasVisible = !document.getElementById("tazas-view")?.classList.contains("hidden");
      if (tazasVisible) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );

  sections.forEach((sec) => observer.observe(sec));

  window.addEventListener(
    "scroll",
    () => {
      header?.classList.toggle("header-scrolled", window.scrollY > 10);
    },
    { passive: true },
  );
};

const initContactLinks = () => {
  const defaultMsg = encodeURIComponent("¡Hola Dsy ONLINE STORE! Quiero consultar sobre un detalle o pedido.");
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMsg}`;

  const contactWa = document.getElementById("contact-whatsapp");
  if (contactWa) {
    contactWa.href = waUrl;
  }

  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("sender-name")?.value.trim() || "";
    const occasion = document.getElementById("occasion")?.value || "";
    const message = document.getElementById("sender-message")?.value.trim() || "";

    const text = ["¡Hola Dsy ONLINE STORE! ✨", `Nombre: ${name}`, `Motivo: ${occasion}`, `Mensaje: ${message}`].join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    showToast("Abriendo WhatsApp con tu mensaje...");
    form.reset();
  });
};

const initImageModal = () => {
  const imageModal = document.getElementById("image-modal");
  const imageModalClose = document.getElementById("image-modal-close");

  imageModalClose?.addEventListener("click", window.closeImageModal);
  imageModal?.addEventListener("click", (e) => {
    if (e.target === imageModal) window.closeImageModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") window.closeImageModal();
  });
};

document.addEventListener("DOMContentLoaded", () => {
  renderTazasGrid();
  renderTermosGrid();
  initMenuAndScroll();
  initContactLinks();
  initImageModal();
  refreshIcons();
});
