// Seleciona botão e menu (com checagem)
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    menu.classList.toggle("ativo");
  });
}

// Dark Mode Toggle (delegation)
document.addEventListener("click", function(e) {
  if (e.target && e.target.id === "darkModeToggle") {
    document.body.classList.toggle("dark-mode");
    e.target.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  }
});

// Carrega preferência ao abrir o site
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  const darkToggle = document.getElementById("darkModeToggle");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (darkToggle) darkToggle.textContent = "☀️";
  }
});

// Carrossel de projetos (mais robusto)
document.addEventListener('DOMContentLoaded', function() {
  const track = document.querySelector('.carousel-track');
  const nextButton = document.querySelector('.next');
  const prevButton = document.querySelector('.prev');

  if (!track || !nextButton || !prevButton) return; // nada a fazer se faltar algo

  const slides = Array.from(track.children);
  if (slides.length === 0) return;

  // Função para calcular posições e largura real do slide
  let slideWidth = 0;
  const setPositions = () => {
    // pegar margem direita do primeiro slide (se existir)
    const slideStyle = window.getComputedStyle(slides[0]);
    const marginRight = parseFloat(slideStyle.marginRight) || 0;
    // largura total = largura do elemento + margem direito
    slideWidth = slides[0].getBoundingClientRect().width + marginRight;

    slides.forEach((slide, index) => {
      slide.style.left = (slideWidth * index) + 'px';
    });
  };

  setPositions();
  // recalcula quando a janela for redimensionada (responsivo)
  window.addEventListener('resize', setPositions);

  let currentIndex = 0;

  const updateTrack = () => {
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    // desabilitar botões quando chegar nas extremidades
    prevButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === slides.length - 1;
  };

  nextButton.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) {
      currentIndex++;
      updateTrack();
    }
  });

  prevButton.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateTrack();
    }
  });

  // inicializar estado dos botões
  updateTrack();
});
