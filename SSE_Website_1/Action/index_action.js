const nav = document.querySelector('.nav');
const burger = document.querySelector('.burger');
const links = document.querySelector('.links');

const copyrightYear = document.querySelector('#copyright_year');
copyrightYear.textContent = '2025';
//if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();


window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
});

burger?.addEventListener('click', () => {
  const open = burger.classList.toggle('open');
  links.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
});

links?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

