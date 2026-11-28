const filterButtons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.art-card');
const count = document.querySelector('#piece-count');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    let visible = 0;
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });
    count.textContent = String(visible).padStart(2, '0');
  });
});

const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');
menuButton.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
});
document.querySelectorAll('.mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const modal = document.querySelector('.art-modal');
const modalArt = document.querySelector('.modal-art');
const modalTitle = document.querySelector('#modal-title');
const modalYear = document.querySelector('#modal-year');
const modalType = document.querySelector('#modal-type');

document.querySelectorAll('.art-button').forEach((button) => {
  button.addEventListener('click', () => {
    const art = button.querySelector('.art-image');
    modalArt.className = `modal-art ${[...art.classList].find((name) => name.startsWith('image-'))}`;
    modalTitle.textContent = button.dataset.title;
    modalYear.textContent = button.dataset.year;
    modalType.textContent = button.dataset.type;
    modal.showModal();
  });
});
document.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});
