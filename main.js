// Marca que hay JS (activa las animaciones de entrada)
document.documentElement.classList.add("js");

// ---------- Idioma (ES / EN) ----------
const LANG_KEY = "lang";

function getSavedLang() {
  try {
    return localStorage.getItem(LANG_KEY);
  } catch {
    return null;
  }
}

function setLang(lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

const browserLang = (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
setLang(getSavedLang() || browserLang);

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".lang-btn").addEventListener("click", () => {
    setLang(document.documentElement.dataset.lang === "es" ? "en" : "es");
  });

  // ---------- Menú móvil ----------
  const menuBtn = document.querySelector(".menu-btn");
  const links = document.getElementById("nav-links");

  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );

  // ---------- Animación al hacer scroll ----------
  const sections = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    sections.forEach((s) => io.observe(s));
  } else {
    sections.forEach((s) => s.classList.add("visible"));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
});
