// =====================================================================
// AMARENA SORVETES PASSOS — Interatividade leve da Vitrine Compacta
// =====================================================================

(function () {
  const config = window.AMARENA_CONFIG || {};
  const categories = window.AMARENA_CATEGORIES || [];

  let activeCategoryId = categories[0] ? categories[0].id : "sorvetes";

  // 1. Selo dinâmico de horário (horário oficial de Brasília / Passos-MG)
  function updateOpenStatus() {
    const pill = document.getElementById("status-pill");
    const text = document.getElementById("status-text");
    const mPill = document.getElementById("header-status-mobile");
    const mText = document.getElementById("header-status-mobile-text");

    const now = new Date();
    const brHour = Number(
      new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        hour12: false
      }).format(now)
    );

    const openH = config.openHour ?? 12;
    const closeH = config.closeHour ?? 22;

    if (brHour >= openH && brHour < closeH) {
      if (pill && text) {
        pill.classList.remove("is-closed");
        text.textContent = `Aberto agora · Loja até ${closeH}h · Delivery até ${config.deliveryCloseHour ?? 21}h`;
      }
      if (mPill && mText) {
        mPill.classList.remove("is-closed");
        mText.textContent = `Aberto · até ${closeH}h`;
      }
    } else {
      if (pill && text) {
        pill.classList.add("is-closed");
        text.textContent = `Abrimos hoje às ${openH}h · Passos / MG`;
      }
      if (mPill && mText) {
        mPill.classList.add("is-closed");
        mText.textContent = `Abre às ${openH}h`;
      }
    }
  }

  // 2. Renderizar os 6 cartões visuais de categoria
  function renderCategoryShowcase() {
    const container = document.getElementById("category-showcase");
    if (!container) return;

    container.innerHTML = categories
      .map((cat) => {
        const active = cat.id === activeCategoryId;
        return `
          <button
            type="button"
            class="cat-card ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active ? "true" : "false"}"
            data-cat="${cat.id}"
          >
            <img src="${cat.cover}" alt="${cat.label}" loading="lazy">
            <span class="cat-active-dot">Vendo</span>
            <span class="cat-card-text">
              <span class="cat-card-title">${cat.shortLabel}</span>
              <span class="cat-card-sub">${cat.eyebrow}</span>
            </span>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".cat-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectCategory(btn.dataset.cat, true);
      });
    });
  }

  function getActionLink(cat, item) {
    if (cat && cat.ctaType === "whatsapp") {
      const label = item ? item.name : cat.label;
      const prefix = cat.id === "tortas"
        ? `Olá! Gostaria de encomendar a ${label} que vi no site da Amarena.`
        : `Olá! Vi ${label} no site da Amarena e gostaria de saber mais.`;
      return {
        href: `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(prefix)}`,
        isExternal: true,
        btnText: cat.cardCtaLabel || "Chamar no WhatsApp"
      };
    }
    const hash = (cat && cat.appHash) ? cat.appHash : "";
    return {
      href: `${config.appUrl}${hash}`,
      isExternal: false,
      btnText: (cat && cat.cardCtaLabel) || "Pedir agora"
    };
  }

  function applyLinkAttrs(el, action) {
    if (!el || !action) return;
    el.href = action.href;
    if (action.isExternal) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }
  }

  // 3. Renderizar apenas os itens da categoria selecionada (zero rolagem infinita)
  function selectCategory(catId, scrollToPanel = false) {
    const cat = categories.find((c) => c.id === catId) || categories[0];
    if (!cat) return;

    activeCategoryId = cat.id;

    // Atualiza estado ativo nos cartões
    document.querySelectorAll(".cat-card").forEach((btn) => {
      const isAct = btn.dataset.cat === activeCategoryId;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });

    const eyebrow = document.getElementById("panel-eyebrow");
    const title = document.getElementById("panel-title");
    const summary = document.getElementById("panel-summary");
    const cta = document.getElementById("panel-cta");
    const grid = document.getElementById("panel-items");
    const extrasWrap = document.getElementById("panel-extras-wrap");
    const extras = document.getElementById("panel-extras");

    if (eyebrow) eyebrow.textContent = cat.eyebrow;
    if (title) title.textContent = cat.label;
    if (summary) summary.textContent = cat.summary;

    if (cta) {
      cta.textContent = cat.ctaLabel;
      applyLinkAttrs(cta, getActionLink(cat, null));
    }

    if (grid) {
      grid.innerHTML = cat.items
        .map((item, idx) => {
          const action = getActionLink(cat, item);
          const extAttrs = action.isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
          return `
          <article class="item-card" style="--i:${idx}" data-item-index="${idx}" tabindex="0" role="button" aria-label="Ampliar foto de ${item.name}">
            <div class="item-media ${item.studio ? "is-studio" : ""}">
              <img src="${item.image}" alt="${item.name}" loading="lazy">
              <span class="item-tag">${item.tag}</span>
              <span class="item-zoom-badge" aria-hidden="true">⤢</span>
            </div>
            <div class="item-body">
              <h4>${item.name}</h4>
              <p>${item.desc}</p>
              <a class="item-order-btn ${action.isExternal ? "is-wa" : ""}" href="${action.href}" ${extAttrs}>
                ${action.btnText} <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        `;
        })
        .join("");

      grid.querySelectorAll(".item-order-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => e.stopPropagation());
      });

      grid.querySelectorAll(".item-card").forEach((card) => {
        const openItem = () => {
          const item = cat.items[Number(card.dataset.itemIndex)];
          if (item) openLightbox(item, cat);
        };
        card.addEventListener("click", openItem);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openItem();
          }
        });
      });

      renderCarouselDots(cat.items.length);
    }

    if (extras && extrasWrap) {
      if (cat.extraFlavors && cat.extraFlavors.length) {
        extrasWrap.hidden = false;
        extras.innerHTML = cat.extraFlavors
          .map((f) => `<span class="extra-chip">${f}</span>`)
          .join("");
      } else {
        extrasWrap.hidden = true;
      }
    }

    if (scrollToPanel && window.innerWidth <= 760) {
      const panel = document.getElementById("sabores");
      if (panel) {
        panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
    if (grid) {
      grid.scrollLeft = 0;
    }
  }

  // 4. Botões que pulam direto para uma categoria específica (ex.: Zero Lactose)
  function bindJumpButtons() {
    document.querySelectorAll("[data-jump-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetCat = btn.getAttribute("data-jump-category");
        selectCategory(targetCat, false);
        const panel = document.getElementById("sabores");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // 5. Menu mobile
  function bindMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 6. Bolinhas do carrossel horizontal no celular
  function renderCarouselDots(count) {
    const dotsWrap = document.getElementById("carousel-dots");
    const grid = document.getElementById("panel-items");
    if (!dotsWrap || !grid) return;

    if (count <= 1) {
      dotsWrap.innerHTML = "";
      return;
    }

    dotsWrap.innerHTML = Array.from({ length: count })
      .map((_, i) => `<span class="carousel-dot ${i === 0 ? "is-active" : ""}"></span>`)
      .join("");

    const dots = dotsWrap.querySelectorAll(".carousel-dot");
    const updateActiveDot = () => {
      const card = grid.querySelector(".item-card");
      if (!card) return;
      const step = card.offsetWidth + 12;
      const idx = Math.min(count - 1, Math.max(0, Math.round(grid.scrollLeft / step)));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };

    grid.onscroll = updateActiveDot;
  }

  // 7. Lightbox elegante ao tocar em qualquer foto
  function openLightbox(item, cat) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const tag = document.getElementById("lightbox-tag");
    const title = document.getElementById("lightbox-title");
    const desc = document.getElementById("lightbox-desc");
    const cta = document.getElementById("lightbox-cta");
    if (!lb || !img || !title || !desc || !cta) return;

    img.src = item.image;
    img.alt = item.name;
    if (img.parentElement) {
      img.parentElement.classList.toggle("is-studio", Boolean(item.studio));
    }
    if (tag) tag.textContent = item.tag || cat.shortLabel;
    title.textContent = item.name;
    desc.textContent = item.desc;

    const action = getActionLink(cat, item);
    if (cat && cat.ctaType === "whatsapp") {
      cta.textContent = cat.id === "tortas" ? "Encomendar no WhatsApp" : "Perguntar no WhatsApp";
    } else {
      cta.textContent = "Pedir no App Agora";
    }
    applyLinkAttrs(cta, action);

    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  function bindLightbox() {
    const closeBtn = document.getElementById("lightbox-close");
    const backdrop = document.getElementById("lightbox-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (backdrop) backdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Fotos do mosaico no topo também pulam para a categoria correspondente ao tocar!
    const mosaicMap = ["sorvetes", "acai", "milkshakes"];
    document.querySelectorAll(".hero-mosaic .mosaic-card").forEach((card, idx) => {
      card.style.cursor = "pointer";
      card.addEventListener("click", () => {
        const target = mosaicMap[idx] || "sorvetes";
        selectCategory(target, false);
        const vit = document.getElementById("vitrine");
        if (vit) vit.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // 8. Barra de progresso + sombra do header + entrada suave ao rolar (Scroll Reveal)
  function bindScrollEffects() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");

    const onScroll = () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("is-scrolled", y > 16);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
        progress.style.width = `${pct}%`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const targets = document.querySelectorAll(
      ".section-head, .catalog-panel, .special-card, .visit-card, .reviews-strip"
    );

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      targets.forEach((el) => {
        el.classList.add("reveal");
        io.observe(el);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateOpenStatus();
    renderCategoryShowcase();
    selectCategory(activeCategoryId, false);
    bindJumpButtons();
    bindMobileMenu();
    bindLightbox();
    bindScrollEffects();
  });
})();
