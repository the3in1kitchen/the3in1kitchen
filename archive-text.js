'use strict';
// Index only the public, localized title and ingredient names. Keep the query on this page.
window.recipeTextFilter = function recipeTextFilter(input, cards) {
  const status = input.form.querySelector('[role=status]');
  status.tabIndex = -1;
  input.form.addEventListener('submit', () => {
    // Keep the result count in view when the virtual keyboard covers the form.
    status.focus({preventScroll:true});
    const box = status.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight - 120) status.scrollIntoView({block:'center'});
  });
  const normalize = value => value.toLowerCase().normalize('NFD')
    .replace(/\p{M}+/gu, '').replace(/ı/g, 'i').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const index = new Map(cards.map(card => [
    card, normalize([...card.querySelectorAll('strong,small')].map(el => el.textContent).join(' '))
  ]));
  return () => {
    const query = normalize(input.value);
    if (!query) return () => !input.value.trim();
    const terms = query.split(' ');
    return card => terms.every(word => index.get(card).includes(word));
  };
};


// Optional archive filters. All metadata is generated from the existing recipe catalog.
window.recipeAdvancedFilter = function recipeAdvancedFilter([category, duration]) {
  const countLabel = category.closest('details').querySelector('[data-active-filters]');
  return () => {
    const active = Number(!!category.value) + Number(!!duration.value);
    countLabel.hidden = !active;
    countLabel.textContent = active ? ' (' + active + ')' : '';
    return card => (!category.value || card.dataset.category === category.value) &&
      (!duration.value || Number(card.dataset.minutes) <= Number(duration.value));
  };
};
