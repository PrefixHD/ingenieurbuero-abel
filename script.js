document.documentElement.classList.add('js');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.site-header a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
const mobileMenu = window.matchMedia('(max-width:720px)');
mobileMenu.addEventListener('change', () => {
  const focusWasInMenu = navigation.contains(document.activeElement);
  closeMenu();
  if (focusWasInMenu && mobileMenu.matches) menuToggle.focus();
});

const image = (file, caption, alt) => ({
  file,
  src: `assets/${file}.webp`,
  compactSrc: `assets/responsive/${file}-800.webp`,
  thumbnailSrc: `assets/responsive/${file}-180.webp`,
  caption,
  alt
});
const galleries = {
  wohnhaus: {title:'Mehrfamilienhaus', images:[
    image('wohnensemble-ansicht-01','Luftansicht / Dach und Garten','Luftansicht eines weißen Mehrfamilienhauses mit begrüntem Flachdach'),
    image('wohnensemble-ansicht-02','Fertigstellung / Vorplatz','Mehrfamilienhaus mit Balkonen und großem Vorplatz aus der Luft'),
    image('wohnensemble-bau-mitte','Rohbau','Mehrgeschossiger Ziegelrohbau mit Gerüst und Kran aus der Luft'),
    image('wohnensemble-bau-anfang','Baubeginn','Bauarbeiten an der Bewehrung einer Geschossdecke aus der Luft'),
    image('wohnensemble-ansicht-03','Luftansicht / Balkone','Luftansicht eines Mehrfamilienhauses mit Balkonen und umliegenden Gärten'),
    image('wohnhaus-visualisierung-01','Visualisierung / Eingangsseite','3D-Visualisierung eines weißen Wohnhauses mit Eingang und Stellplätzen'),
    image('wohnhaus-visualisierung-02','Visualisierung / Gartenseite','3D-Visualisierung eines weißen Wohnhauses mit Balkonen und Garten')
  ]},
  doppelhaus: {title:'Doppelhaus', images:[
    image('doppelhaus-visualisierung-01','Visualisierung / Straßenansicht','Weißes Doppelhaus mit dunklem Satteldach in einer 3D-Straßenansicht'),
    image('doppelhaus-visualisierung-02','Visualisierung / Gartenansicht','Doppelhaus mit Terrassen und Garten in einer 3D-Visualisierung')
  ]},
  staffelgeschoss: {title:'Wohnen mit Staffelgeschoss', images:[
    image('staffelgeschoss-visualisierung-01','Visualisierung / Ansicht 01','Wohngebäude mit zurückgesetztem Obergeschoss und Balkonen'),
    image('staffelgeschoss-visualisierung-02','Visualisierung / Ansicht 02','Alternative Visualisierung des Wohngebäudes mit Staffelgeschoss'),
    image('staffelgeschoss-visualisierung-03','Visualisierung / Ansicht 03','Wohngebäude mit Staffelgeschoss aus der Perspektive der Zufahrt')
  ]},
  studien: {title:'Architekturstudien', images:[
    image('modell-fassade','Architekturmodell / Fassade','Architekturmodell mit vertikaler Fassadenstruktur vor schwarzem Hintergrund'),
    image('modell-innenraum','Architekturmodell / Innenraum','Architekturmodell mit Innenräumen, Stützen und Treppen'),
    image('skizze-arkade','Zeichnung / Arkade','Bleistiftskizze eines überdachten Arkadengangs mit Glasfassade'),
    image('skizze-stadtraum','Zeichnung / Stadtraum','Bleistiftskizze eines mehrgeschossigen Gebäudes an einer Straße')
  ]}
};

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('.project-card').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter);
  });
  const count = document.querySelectorAll('.project-card:not([hidden])').length;
  document.querySelector('#filter-status').textContent = `${button.textContent}: ${count} ${count === 1 ? 'Projekt' : 'Projekte'} angezeigt.`;
}));

const gallery = document.querySelector('#gallery');
const galleryStage = gallery.querySelector('.gallery-stage');
const galleryImage = gallery.querySelector('#gallery-image');
const galleryCompactImage = gallery.querySelector('#gallery-compact-image');
const galleryError = gallery.querySelector('#gallery-error');
const galleryTitle = gallery.querySelector('#gallery-title');
const galleryCaption = gallery.querySelector('#gallery-caption');
const galleryImageLabel = gallery.querySelector('#gallery-image-label');
const galleryCount = gallery.querySelector('#gallery-count');
const galleryThumbnails = gallery.querySelector('#gallery-thumbnails');
let currentGallery;
let currentIndex = 0;

function renderImage(index) {
  const selected = currentGallery.images[index];
  const activeThumbnail = galleryThumbnails.querySelector('[aria-current]');
  activeThumbnail?.removeAttribute('aria-current');
  galleryThumbnails.children[index].setAttribute('aria-current', 'true');
  currentIndex = index;

  galleryCaption.textContent = selected.caption;
  galleryImageLabel.textContent = selected.caption;
  galleryCount.textContent = `Bild ${index + 1} von ${currentGallery.images.length}`;
  galleryError.hidden = true;
  galleryImage.hidden = false;
  galleryImage.alt = selected.alt;
  galleryCompactImage.srcset = selected.compactSrc;
  galleryImage.src = selected.src;
}

function stepImage(direction) {
  const count = currentGallery.images.length;
  renderImage((currentIndex + direction + count) % count);
}

document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  currentGallery = galleries[button.dataset.gallery];
  galleryTitle.textContent = currentGallery.title;
  const thumbnails = currentGallery.images.map((entry, index) => {
    const thumbnail = document.createElement('button');
    thumbnail.type = 'button';
    thumbnail.className = 'gallery-thumb';
    thumbnail.setAttribute('aria-label', `Bild ${index + 1}: ${entry.caption}`);

    const preview = new Image(180, 120);
    preview.alt = '';
    preview.src = entry.thumbnailSrc;
    thumbnail.append(preview);
    thumbnail.addEventListener('click', () => renderImage(index));
    return thumbnail;
  });
  galleryThumbnails.replaceChildren(...thumbnails);
  renderImage(Number(button.dataset.index));
  gallery.showModal();
  document.body.classList.add('modal-open');
}));

galleryImage.addEventListener('error', () => {
  galleryImage.hidden = true;
  galleryError.hidden = false;
});
document.querySelector('#gallery-prev').addEventListener('click', () => stepImage(-1));
document.querySelector('#gallery-next').addEventListener('click', () => stepImage(1));
gallery.addEventListener('keydown', event => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  event.preventDefault();
  stepImage(event.key === 'ArrowRight' ? 1 : -1);
});

function enableSwipe(surface, step) {
  let swipeStart;
  surface.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    swipeStart = event.isPrimary ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
  });
  surface.addEventListener('pointercancel', () => { swipeStart = null; });
  surface.addEventListener('pointerup', event => {
    if (swipeStart?.id !== event.pointerId) return;
    const horizontal = event.clientX - swipeStart.x;
    const vertical = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(horizontal) >= 40 && Math.abs(horizontal) > 1.5 * Math.abs(vertical)) {
      step(horizontal < 0 ? 1 : -1);
    }
  });
}
enableSwipe(galleryStage, stepImage);

// The timeline runs from the earliest phase to the finished building.
const heroButton = document.querySelector('.hero-photo');
const heroImage = heroButton.querySelector('img');
const phase = document.querySelector('#phase');
const stops = [...document.querySelectorAll('.phase-slider span')];
function makePhaseLayer(name, className) {
  const layer = document.createElement('img');
  layer.className = `phase-layer ${className}`;
  layer.alt = '';
  layer.setAttribute('aria-hidden', 'true');
  layer.sizes = heroImage.sizes;
  layer.srcset = `assets/responsive/${name}-960.webp 960w, assets/responsive/${name}-1600.webp 1600w, assets/${name}.webp 2400w`;
  layer.src = `assets/responsive/${name}-1600.webp`;
  layer.style.opacity = '0';
  heroButton.append(layer);
  return layer;
}
const middleLayer = makePhaseLayer('wohnensemble-bau-mitte', 'phase-middle');
const earlyLayer = makePhaseLayer('wohnensemble-bau-anfang', 'phase-early');
let phaseAnimation;
function setPosition(position) {
  position = Math.max(0, Math.min(2, position));
  phase.value = position;
  phase.parentElement.style.setProperty('--phase-position', position / 2);
  middleLayer.style.opacity = String(Math.max(0, Math.min(1, 2 - position)));
  earlyLayer.style.opacity = String(Math.max(0, Math.min(1, 1 - position)));
  const stop = stops[Math.round(position)];
  phase.setAttribute('aria-valuetext', stop.textContent);
  stops.forEach(item => item.classList.toggle('selected', item === stop));
  heroButton.dataset.index = stop.dataset.index;
  heroButton.setAttribute('aria-label', `Mehrfamilienhaus – ${stop.textContent} in der Galerie öffnen`);
  document.querySelector('#view-title').textContent = stop.textContent;
}
function moveToPhase(target) {
  cancelAnimationFrame(phaseAnimation);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setPosition(target); return; }
  const start = phase.valueAsNumber;
  let started;
  function frame(time) {
    started ??= time;
    const progress = Math.min(1, (time - started) / 400);
    setPosition(start + (target - start) * progress);
    if (progress < 1) phaseAnimation = requestAnimationFrame(frame);
  }
  phaseAnimation = requestAnimationFrame(frame);
}
function changeView(direction) {
  moveToPhase((Math.round(phase.valueAsNumber) + direction + stops.length) % stops.length);
}
let dragStart = null;
phase.addEventListener('pointerdown', () => {
  cancelAnimationFrame(phaseAnimation);
  dragStart = phase.valueAsNumber;
});
phase.addEventListener('input', () => { cancelAnimationFrame(phaseAnimation); setPosition(phase.valueAsNumber); });
phase.addEventListener('change', () => {
  const end = phase.valueAsNumber;
  const start = dragStart ?? end;
  const distance = end - start;
  const origin = Math.round(start);
  const target = Math.abs(distance) < 0.1
    ? origin
    : distance > 0 ? Math.ceil(end) : Math.floor(end);
  dragStart = null;
  moveToPhase(Math.max(0, Math.min(2, target)));
});
phase.addEventListener('pointercancel', () => { dragStart = null; });
phase.addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowDown','ArrowRight','ArrowUp','Home','End'].includes(event.key)) return;
  event.preventDefault();
  const position = Math.round(phase.valueAsNumber);
  moveToPhase(event.key === 'Home' ? 0 : event.key === 'End' ? 2 : Math.max(0, Math.min(2, position + (['ArrowLeft','ArrowDown'].includes(event.key) ? -1 : 1))));
});
document.querySelector('#view-prev').addEventListener('click', () => changeView(-1));
document.querySelector('#view-next').addEventListener('click', () => changeView(1));
enableSwipe(heroButton, changeView);

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
});
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const text = ['Projekt- oder Terminanfrage — Ingenieurbüro Abel','',`Name: ${data.get('name')}`,`Unternehmen: ${data.get('company')}`,`E-Mail: ${data.get('email')}`,`Telefon: ${data.get('phone')}`,`Vorhaben: ${data.get('project')}`,`Terminvorschlag: ${data.get('date') || 'Noch offen'}`,'','Beschreibung / Terminvorschläge:',data.get('message'),'','Die Anfrage wurde lokal vorbereitet und noch nicht versendet.','Kontakt: Ingenieurbuero_Abel@t-online.de | 06235 / 920165'].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + text], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a'); link.href = url; link.download = 'Projektanfrage-Abel.txt';
  document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
  form.querySelector('.form-status').textContent = 'Die Textdatei wurde zum Download bereitgestellt. Senden Sie „Projektanfrage-Abel.txt“ bitte per E-Mail an Ingenieurbuero_Abel@t-online.de. Ihre Anfrage wurde noch nicht versendet.';
});

const navLinks = [...document.querySelectorAll('nav a, .nav-contact')];
const sections = [...document.querySelectorAll('section[id]')];
const header = document.querySelector('.site-header');
let activeSection;
function updateNavigation() {
  const edge = header.offsetHeight + 40;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const section = atBottom ? sections.at(-1) : sections.findLast(item => item.getBoundingClientRect().top <= edge);
  if (section === activeSection) return;
  activeSection = section;
  navLinks.forEach(link => {
    if (link.hash === '#' + section?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, {passive: true});
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);

document.querySelector('#contact-form').addEventListener('input', event => {
  event.currentTarget.querySelector('.form-status').textContent = '';
});
