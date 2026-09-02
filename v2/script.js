// Année dynamique
document.getElementById('year2') && (document.getElementById('year2').textContent = new Date().getFullYear());

// Menu mobile
const burger = document.getElementById('burger');
const nav = document.getElementById('mainNav');
if(burger && nav){
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

// Sélecteur de service (boutons)
const serviceSelect = document.getElementById('serviceSelect');
if(serviceSelect){
  const opts = serviceSelect.querySelectorAll('.service-opt');
  opts.forEach(opt => {
    opt.addEventListener('click', () => {
      opts.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });
}

// Formulaire de contact (démo - pas de backend)
const form2 = document.getElementById('contactForm2');
if(form2){
  form2.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Merci ! Votre demande a été enregistrée. Notre équipe La Propriété vous contactera sous peu au 514-562-5734 ou par courriel.');
    form2.reset();
    document.querySelectorAll('.service-opt.active').forEach(o => o.classList.remove('active'));
  });
}
