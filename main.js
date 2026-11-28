const projectsGrid = document.getElementById("projects-grid");
const cardTemplate = document.getElementById("project-card-template");
const emptyState = document.getElementById("projects-empty");

function renderProjects(list) {
  projectsGrid.replaceChildren();
  emptyState.hidden = list.length > 0;

  list.forEach((project) => {
    const clone = cardTemplate.content.cloneNode(true);

    const img = clone.querySelector(".project-img");
    if (project.image) {
      img.src = project.image;
      img.alt = project.title;
    } else {
      img.remove();
    }

    clone.querySelector(".project-title").textContent = project.title;
    clone.querySelector(".project-desc").textContent = project.description;

    const tagsBox = clone.querySelector(".project-tags");
    project.tags.forEach((tagText) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tagText;
      tagsBox.appendChild(span);
    });

    const demoLink = clone.querySelector(".demo-link");
    const codeLink = clone.querySelector(".code-link");

    if (project.demo) { demoLink.href = project.demo; } else { demoLink.remove(); }
    if (project.code) { codeLink.href = project.code; } else { codeLink.remove(); }

    projectsGrid.appendChild(clone);
  });
}

renderProjects(projects);

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.dataset.category;

    filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");

    const filtered = category === "all"
      ? projects
      : projects.filter((p) => p.category === category);

    renderProjects(filtered);
  });
});

const themeBtn = document.getElementById("theme-toggle");
const root = document.documentElement;

function updateThemeButton() {
  const isDark = root.getAttribute("data-theme") === "dark";
  themeBtn.textContent = isDark ? "الوضع الفاتح ☀️" : "الوضع الداكن 🌙";
}

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  updateThemeButton();
});

updateThemeButton();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const copyBtn = document.getElementById("copy-email");

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyBtn.textContent = "تم النسخ ✅";
  } catch (e) {
    copyBtn.textContent = "تعذر النسخ";
  }
  setTimeout(() => { copyBtn.textContent = "نسخ البريد 📋"; }, 2000);
});