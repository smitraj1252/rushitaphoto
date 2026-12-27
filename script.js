const preloader = document.getElementById('preloader');
window.addEventListener('load', () => setTimeout(() => preloader.classList.add('done'), 350));

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

// Portfolio category filters
const filters = document.querySelectorAll('.filter');
const galleryItems = [...document.querySelectorAll('.gallery-item')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  galleryItems.forEach(item => {
    item.classList.toggle('hidden', category !== 'all' && item.dataset.category !== category);
  });
}));

// Accessible portfolio lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
let currentImage = 0;
function showImage(index) {
  const visible = galleryItems.filter(item => !item.classList.contains('hidden'));
  currentImage = (index + visible.length) % visible.length;
  const item = visible[currentImage];
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector('img').alt;
}
function openLightbox(item) {
  const visible = galleryItems.filter(el => !el.classList.contains('hidden'));
  showImage(visible.indexOf(item));
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('lightboxClose').focus();
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
galleryItems.forEach(item => item.addEventListener('click', () => openLightbox(item)));
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => showImage(currentImage - 1));
document.getElementById('lightboxNext').addEventListener('click', () => showImage(currentImage + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showImage(currentImage - 1);
  if (event.key === 'ArrowRight') showImage(currentImage + 1);
});

// Subtle reveal-on-scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));