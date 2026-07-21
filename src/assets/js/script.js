const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealElements.forEach((el) => revealObserver.observe(el));
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll(".section-nav");
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => link.classList.remove("active"));
        const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  },
  {
    rootMargin: "-10% 0px -70% 0px",
    threshold: 0
  }
);
sections.forEach((section) => navObserver.observe(section));
const formContato = document.getElementById("form-contato");
if (formContato) {
  formContato.addEventListener("submit", (event) => {
    event.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    if (!nome || !email || !mensagem) {
      alert("Por favor, preencha todos os campos.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Insira um e-mail válido.");
      return;
    }
    const submitBtn = formContato.querySelector(".btn-submit");
    const originalText = submitBtn.innerText;
    submitBtn.innerText = "Enviando...";
    submitBtn.disabled = true;
    setTimeout(() => {
      alert("Mensagem enviada com sucesso! Entrarei em contato em breve.");
      formContato.reset();
      submitBtn.innerText = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.padding = "0.2rem 0";
    header.style.boxShadow = "0 10px 30px -10px rgba(0,0,0,0.5)";
  } else {
    header.style.padding = "0";
    header.style.boxShadow = "none";
  }
});

// Menu mobile (hambúrguer)
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-links");
if (navToggle && navMenu) {
  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.innerHTML = '<i data-lucide="menu"></i>';
    lucide.createIcons();
  };
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    lucide.createIcons();
  });
  // Fecha o menu ao clicar em um link
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}