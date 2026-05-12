/* ── Navigation ── */
const modulesList = [
  'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8',
  'm9', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15',
  'm16', 'm17', 'm18', 'm19', 'm20', 'm21'
];
let currentModuleIndex = 0;

function show(id, btn) {
  document.querySelectorAll('.module-section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  window.scrollTo(0, 0);
  
  // Update index for presentation mode
  const index = modulesList.indexOf(id);
  if(index !== -1) currentModuleIndex = index;
  
  // Ocultar menú móvil si está abierto
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.remove('show');
}

function toggleMenu() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.toggle('show');
}

/* ── Presentation Mode ── */
function togglePresentationMode() {
  document.body.classList.toggle('presentation-mode');
  // Update current index based on active module
  const activeModule = document.querySelector('.module-section.active');
  if (activeModule) {
    currentModuleIndex = modulesList.indexOf(activeModule.id);
  }
}

function showModuleByIndex(index) {
  if (index < 0 || index >= modulesList.length) return;
  currentModuleIndex = index;
  const targetId = modulesList[index];
  
  // Find the button for this module to make it active in sidebar
  const btn = document.querySelector(`.nav-link[onclick="show('${targetId}',this)"]`);
  if (btn) {
    show(targetId, btn);
  } else {
    // Fallback if button not found
    document.querySelectorAll('.module-section').forEach(s => s.classList.remove('active'));
    document.getElementById(targetId).classList.add('active');
    window.scrollTo(0, 0);
  }
}

function nextModule() {
  showModuleByIndex(currentModuleIndex + 1);
}

function prevModule() {
  showModuleByIndex(currentModuleIndex - 1);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  if (document.body.classList.contains('presentation-mode')) {
    if (e.key === 'ArrowRight' || e.key === ' ') { // e.key === ' ' for Spacebar
      nextModule();
      // Prevent scrolling if space is pressed
      if (e.key === ' ') e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      prevModule();
    } else if (e.key === 'Escape') {
      togglePresentationMode();
    }
  }
});

/* ── Quiz Logic ── */
function checkAnswer(btn, isCorrect) {
  const options = btn.parentElement.querySelectorAll('.quiz-option');
  options.forEach(opt => {
    opt.disabled = true;
    opt.classList.remove('correct', 'incorrect');
  });

  if (isCorrect) {
    btn.classList.add('correct');
    btn.innerHTML = '<i class="fas fa-check-circle"></i> ¡Correcto! ' + btn.innerHTML;
  } else {
    btn.classList.add('incorrect');
    btn.innerHTML = '<i class="fas fa-times-circle"></i> Incorrecto. ' + btn.innerHTML;
    // Highlight correct option automatically
    options.forEach(opt => {
      if (opt.getAttribute('onclick').includes('true')) {
        opt.classList.add('correct');
      }
    });
  }
}

/* ── Cards Data ── */
const names = [
  "EDUARDO ARCEO ALCOCER",
  "LUIS GASPAR BALAM CHUC",
  "BRAYAN GUSTAVO CAAMAL CANUL",
  "CARLOS EDUARDO CAB KAU",
  "RONAN ARTURO CAMARA KU",
  "ANGEL JONATHAN CANUL EK",
  "YANELI GUADALUPE CHAN KAUIL",
  "JESUS LEONARDO CHAN PECH",
  "BRANDON IVAN CHAY NOH",
  "FERNANDO CHUC HAU",
  "RAUL ANTONIO COCOM HEREDIA",
  "LUIS ADOLFO CUPUL UUH",
  "MARVIN BALTAZAR DZIB AGUILAR",
  "JIMENA ESMERALDA DZIB POOT",
  "JOSE ALEXIS ELIODORO POO",
  "CESAR RODRIGO GOMEZ AGUILAR",
  "FERNANDO NICOLAS GOMEZ PERERA",
  "MARCO ANTONIO KINIL KAUIL",
  "LIZ PAOLA KU MORENO",
  "JULIAN ALEJANDRO KUYOC DZUL",
  "JESUS ADRIAN MATOS DZUL",
  "ANGEL GUSTAVO MAYO TUZ",
  "DAVID ALEJANDRO MENDEZ CANO",
  "OSVALDO MONJARAS ALFONSO",
  "JESUS OMAR NOH RAMIREZ",
  "JUAN PABLO OXTE OSORIO",
  "DARWIN ADRIAN PADILLA COANA",
  "JESUS ISAAC PECH DIAZ",
  "LINBERTH RAUL PERERA UC",
  "ANGEL FRANCISCO POOL COCOM",
  "MIGUEL ANGEL PRIETO MOO",
  "GERARDO YAEL PUC CAAMAL",
  "MANUEL JOSE RAMAYO NOH",
  "JOEL ANDREY TUZ YAM"
];

let isShuffling = false;

function shuffleCards() {
  if (isShuffling) return;
  isShuffling = true;
  
  const btn = document.getElementById('shuffleBtn');
  const card = document.getElementById('studentCard');
  const winnerNameEl = document.getElementById('winnerName');
  
  btn.disabled = true;
  card.classList.remove('flip');
  card.classList.add('shuffle');
  
  // Elegir ganador al azar
  const winner = names[Math.floor(Math.random() * names.length)];
  
  // Terminar animación y mostrar carta
  setTimeout(() => {
    card.classList.remove('shuffle');
    winnerNameEl.textContent = winner;
    card.classList.add('flip');
    
    isShuffling = false;
    btn.disabled = false;
  }, 1500);
}

/* ── Overlay controls ── */
function openCards() {
  const card = document.getElementById('studentCard');
  card.classList.remove('flip', 'shuffle');
  document.getElementById('winnerName').textContent = '???';
  document.getElementById('cardsOverlay').classList.add('show');
}

function closeCards() {
  document.getElementById('cardsOverlay').classList.remove('show');
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('cardsOverlay');
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === this) closeCards();
    });
  }

  // Lightbox init
  const galleryImages = document.querySelectorAll('.gallery-img');
  galleryImages.forEach(img => {
    img.addEventListener('click', function () {
      openLightbox(this.src);
    });
  });
});

/* ── Lightbox Logic ── */
function openLightbox(src) {
  const overlay = document.getElementById('lightboxOverlay');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  overlay.classList.add('show');
}

function closeLightbox() {
  document.getElementById('lightboxOverlay').classList.remove('show');
}
