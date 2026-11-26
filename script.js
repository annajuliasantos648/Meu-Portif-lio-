const intro = document.getElementById("intro");
const book = document.getElementById("book");
const openBook = document.getElementById("openBook");
const siteShell = document.getElementById("siteShell");
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

openBook.addEventListener("click", () => {
  book.classList.add("open");
  openBook.disabled = true;
  openBook.textContent = "Revelando a história...";
  window.setTimeout(() => {
    intro.classList.add("hidden");
    siteShell.classList.add("visible");
    document.body.style.overflow = "";
  }, 1250);
});

document.body.style.overflow = "hidden";

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Pequena camada de estrelas decorativas na abertura do livro.
const stars = document.querySelector(".intro-stars");
for (let i = 0; i < 34; i++) {
  const star = document.createElement("span");
  star.textContent = i % 4 === 0 ? "✦" : "·";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  stars.appendChild(star);
}


// Filtros da galeria de paixões.
const filterButtons = document.querySelectorAll(".filter-btn");
const passionCards = document.querySelectorAll(".passion-card");
const passionsGrid = document.getElementById("passionsGrid");
const passionPrev = document.getElementById("passionPrev");
const passionNext = document.getElementById("passionNext");

function updateGalleryControls() {
  const maxScroll = passionsGrid.scrollWidth - passionsGrid.clientWidth;
  passionPrev.disabled = passionsGrid.scrollLeft <= 1;
  passionNext.disabled = maxScroll <= 1 || passionsGrid.scrollLeft >= maxScroll - 1;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    passionCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
    passionsGrid.classList.toggle("single-view", filter !== "all");
    passionsGrid.scrollLeft = 0;
    updateGalleryControls();
  });
});

function moveGallery(direction) {
  const firstVisibleCard = Array.from(passionCards).find((card) => !card.hidden);
  if (!firstVisibleCard) return;
  const gap = parseFloat(getComputedStyle(passionsGrid).columnGap) || 0;
  passionsGrid.scrollBy({
    left: direction * (firstVisibleCard.offsetWidth + gap),
    behavior: "smooth"
  });
}

passionPrev.addEventListener("click", () => moveGallery(-1));
passionNext.addEventListener("click", () => moveGallery(1));
passionsGrid.addEventListener("scroll", updateGalleryControls);
window.addEventListener("resize", updateGalleryControls);
updateGalleryControls();

// Janela de leitura ampliada ao selecionar uma fotografia.
const memoryModal = document.getElementById("memoryModal");
const memoryClose = document.getElementById("memoryClose");
const memoryPrev = document.getElementById("memoryPrev");
const memoryNext = document.getElementById("memoryNext");
const memoryImage = document.getElementById("memoryImage");
const memoryTitle = document.getElementById("memoryTitle");
const memoryDescription = document.getElementById("memoryDescription");
let lastFocusedCard = null;

function openMemory(card, focusClose = true) {
  const image = card.querySelector("img");
  lastFocusedCard = card;
  memoryImage.src = image.src;
  memoryImage.alt = image.alt;
  memoryTitle.textContent = card.dataset.title;
  memoryDescription.textContent = card.dataset.description;
  const visibleCards = Array.from(passionCards).filter((item) => !item.hidden);
  memoryPrev.disabled = visibleCards.length < 2;
  memoryNext.disabled = visibleCards.length < 2;
  memoryModal.classList.add("open");
  memoryModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (focusClose) memoryClose.focus();
}

function closeMemory() {
  memoryModal.classList.remove("open");
  memoryModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedCard) lastFocusedCard.focus();
}

passionCards.forEach((card) => {
  card.addEventListener("click", () => {
    openMemory(card);
  });
});

function moveMemory(direction) {
  const visibleCards = Array.from(passionCards).filter((card) => !card.hidden);
  if (visibleCards.length < 2) return;
  const currentIndex = visibleCards.indexOf(lastFocusedCard);
  const nextIndex = (currentIndex + direction + visibleCards.length) % visibleCards.length;
  openMemory(visibleCards[nextIndex], false);
}

memoryPrev.addEventListener("click", () => moveMemory(-1));
memoryNext.addEventListener("click", () => moveMemory(1));
memoryClose.addEventListener("click", closeMemory);
memoryModal.addEventListener("click", (event) => {
  if (event.target === memoryModal) closeMemory();
});
document.addEventListener("keydown", (event) => {
  if (!memoryModal.classList.contains("open")) return;
  if (event.key === "Escape") closeMemory();
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveMemory(event.key === "ArrowLeft" ? -1 : 1);
  }
});
