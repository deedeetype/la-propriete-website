// Année dynamique
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

// Menu mobile
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if(burger && nav){
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// Header shadow on scroll
const header = document.querySelector('.header');
if(header){
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(11,31,58,0.08)' : 'none';
  });
}

// Formulaire de contact (démo - pas de backend)
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Merci ! Votre demande a été enregistrée. Notre équipe La Propriété vous contactera sous peu au 514-562-5734 ou par courriel.');
    form.reset();
  });
}
