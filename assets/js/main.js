const projects = [
  {
    title: "Nebula Bloom",
    type: "Ilustração",
    description: "Ilustração digital com paleta neon e texturas de grão suave.",
    cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    links: [{ label: "Ver no Behance", url: "https://behance.net" }],
  },
  {
    title: "Chromatic Shift",
    type: "Motion",
    description: "Curta de motion design com tipografia cinética e glitch controlado.",
    cover: "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=80",
    links: [{ label: "Ver no Vimeo", url: "https://vimeo.com" }],
  },
  {
    title: "Dust & Light",
    type: "Concept",
    description: "Concept art para ambiente sci-fi com volumetria e névoa.",
    cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    links: [{ label: "ArtStation", url: "https://artstation.com" }],
  },
  {
    title: "Echo Node",
    type: "3D",
    description: "Modelação 3D de personagem com shaders emissivos e rig leve.",
    cover: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=800&q=80",
    links: [{ label: "Ver em 3D", url: "https://sketchfab.com" }],
  },
];

const grid = document.getElementById("projectsGrid");
const modal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalLinks = document.getElementById("modalLinks");
const yearEl = document.getElementById("year");
const navToggle = document.querySelector(".nav__toggle");
const navList = document.querySelector(".nav__list");
const chips = document.querySelectorAll(".chip");

const renderProjects = (filter = "all") => {
  grid.innerHTML = "";
  projects
    .filter((project) => filter === "all" || project.type === filter)
    .forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Abrir projeto ${project.title}`);
      card.innerHTML = `
        <div class="card__image">
          <img src="${project.cover}" alt="Capa do projeto ${project.title}">
        </div>
        <div class="card__body">
          <div class="card__meta">${project.type}</div>
          <h3 class="card__title">${project.title}</h3>
          <p class="card__desc">${project.description}</p>
        </div>
      `;
      card.addEventListener("click", () => openModal(project));
      card.addEventListener("keypress", (e) => {
        if (e.key === "Enter" || e.key === " ") openModal(project);
      });
      grid.appendChild(card);
      // Staggered fade-in
      setTimeout(() => card.classList.add("is-visible"), 50 * index);
    });
};

const openModal = (project) => {
  modalImage.src = project.cover;
  modalImage.alt = `Imagem do projeto ${project.title}`;
  modalType.textContent = project.type;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalLinks.innerHTML = "";
  project.links?.forEach((link) => {
    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noreferrer";
    a.textContent = link.label;
    modalLinks.appendChild(a);
  });
  modal.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  modal.hidden = true;
  document.body.style.overflow = "";
};

modal?.addEventListener("click", (e) => {
  if (e.target.hasAttribute("data-close-modal")) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

const smoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        navList?.classList.remove("is-open");
        navToggle?.setAttribute("aria-expanded", "false");
      }
    });
  });
};

const initNav = () => {
  navToggle?.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
};

const initFilters = () => {
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const filter = chip.dataset.filter || "all";
      renderProjects(filter);
    });
  });
};

const initCopyEmail = () => {
  const btn = document.getElementById("copyEmail");
  const emailValue = document.getElementById("emailValue")?.textContent || "";
  const feedback = document.querySelector(".copy-feedback");
  btn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailValue);
      if (feedback) feedback.textContent = "Email copiado!";
    } catch (err) {
      if (feedback) feedback.textContent = "Não foi possível copiar, tente manualmente.";
    }
    setTimeout(() => {
      if (feedback) feedback.textContent = "";
    }, 2000);
  });
};

const setYear = () => {
  if (yearEl) yearEl.textContent = new Date().getFullYear();
};

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  smoothScroll();
  initNav();
  initFilters();
  initCopyEmail();
  setYear();
});
