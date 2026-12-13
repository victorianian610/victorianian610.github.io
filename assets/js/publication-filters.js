(() => {
  const browser = document.getElementById('publication-browser');
  if (!browser) return;
  const controls = browser.querySelector('.publication-filters');
  const buttons = Array.from(controls.querySelectorAll('[data-filter]'));
  const cards = Array.from(browser.querySelectorAll('.publication-card'));
  const count = browser.querySelector('.publication-count');
  const matches = (card, filter) => filter === 'all' || card.dataset.category === filter;
  function select(filter) {
    let visible = 0;
    cards.forEach(card => { card.hidden = !matches(card, filter); if (!card.hidden) visible++; });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    count.textContent = `${visible} ${visible === 1 ? 'entry' : 'entries'}`;
  }
  buttons.forEach(button => {
    const filter = button.dataset.filter;
    button.querySelector('[data-count]').textContent = cards.filter(card => matches(card, filter)).length;
    button.addEventListener('click', () => select(filter));
  });
  controls.hidden = false;
  select('all');
})();
