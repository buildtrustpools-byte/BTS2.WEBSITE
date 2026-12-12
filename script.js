const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const langSwitch = document.getElementById('langSwitch');
let currentLang = 'en';

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

langSwitch.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'km' : 'en';
  document.documentElement.lang = currentLang === 'km' ? 'km' : 'en';
  document.body.classList.toggle('khmer', currentLang === 'km');
  document.querySelectorAll('[data-en][data-km]').forEach(el => {
    el.innerHTML = el.dataset[currentLang];
  });
  langSwitch.textContent = currentLang === 'en' ? 'ខ្មែរ' : 'English';
});

document.getElementById('year').textContent = new Date().getFullYear();
