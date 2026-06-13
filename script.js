// ===== MENU HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLiens  = document.getElementById('nav-liens');

hamburger.addEventListener('click', function() {
  navLiens.classList.toggle('ouvert');
});

document.querySelectorAll('.nav-liens a').forEach(function(lien) {
  lien.addEventListener('click', function() {
    navLiens.classList.remove('ouvert');
  });
});

// ===== BARRES DE COMPETENCES =====
// Animer les barres quand elles sont visibles a l'ecran
const barres = document.querySelectorAll('.barre-fill');

const observateur = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      const barre = entry.target;
      const largeur = barre.getAttribute('data-width');
      barre.style.width = largeur + '%';
    }
  });
}, { threshold: 0.5 });

barres.forEach(function(barre) {
  observateur.observe(barre);
});

// ===== VALIDATION FORMULAIRE =====
const form = document.getElementById('contact-form');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const nom     = document.getElementById('nom').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  effacerErreurs();
  let valide = true;

  if (nom === '') {
    afficherErreur('nom', 'Le nom est obligatoire');
    valide = false;
  }
  if (email === '') {
    afficherErreur('email', 'L email est obligatoire');
    valide = false;
  } else if (!email.includes('@')) {
    afficherErreur('email', 'Email invalide');
    valide = false;
  }
  if (message.length < 10) {
    afficherErreur('message', 'Message trop court (min. 10 caracteres)');
    valide = false;
  }

  if (valide) {
    const btn = document.getElementById('btn-envoyer');
    btn.textContent = 'Message envoye !';
    btn.style.background = '#27ae60';
    form.reset();
    setTimeout(() => {
      btn.textContent = 'Envoyer le message';
      btn.style.background = '';
    }, 3000);
  }
});

function afficherErreur(id, message) {
  const champ  = document.getElementById(id);
  const erreur = document.createElement('p');
  erreur.textContent = message;
  erreur.className   = 'erreur';
  champ.parentNode.appendChild(erreur);
  champ.style.borderColor = 'red';
}

function effacerErreurs() {
  document.querySelectorAll('.erreur').forEach(e => e.remove());
  document.querySelectorAll('input, textarea').forEach(c => c.style.borderColor = '');
}

// ===== ANNEE AUTOMATIQUE AU FOOTER =====
const annee = new Date().getFullYear();
document.querySelector('.footer-bas p').textContent =
  'c ' + annee + ' NDZIE BIOLO CHRISTIAN BRICE — Tous droits reserves';

