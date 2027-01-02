'use strict';
// Each archive owns its own browser history entry. Do not persist filters in a URL or account.
window.bindRecipeReturn = function bindRecipeReturn(form, fields, cards, apply) {
  const read = () => fields.map(field => field.value);
  const write = values => fields.forEach((field, i) => {
    field.value = values[i];
    if (field.options && field.selectedIndex < 0) field.selectedIndex = 0;
  });
  const defaults = fields.map(field => field.options ? field.options[0].value : field.defaultValue);
  let applied = defaults;
  form.addEventListener('submit', () => { applied = read(); });
  form.addEventListener('reset', () => { applied = defaults; });

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a.en-recipe-link');
    if (!link || link.target || link.hidden || !cards.includes(link)) return;
    const recipeReturn = {
      path: location.pathname, href: link.getAttribute('href'),
      top: link.getBoundingClientRect().top, applied, draft: read()
    };
    try { history.replaceState({...history.state, recipeReturn}, ''); }
    catch { /* Browsing still works with history access disabled. */ }
  });

  window.addEventListener('pageshow', () => {
    const {recipeReturn: saved, ...rest} = history.state || {};
    if (!saved || saved.path !== location.pathname) return;
    try { history.replaceState(rest, ''); } catch {}
    const valid = values => Array.isArray(values) && values.length === fields.length &&
      values.every(value => typeof value === 'string');
    if (!valid(saved.applied) || !valid(saved.draft)) return;
    // Native form and scroll restoration may finish after pageshow.
    setTimeout(() => {
      write(saved.applied);
      applied = read();
      apply();
      // Editing a select without submitting must not change the result set.
      write(saved.draft);
      for(const field of fields){
        const extra=field.closest?.('.archive-advanced');
        if(extra&&field.value)extra.open=true;
      }
      const card = cards.find(link => link.getAttribute('href') === saved.href && !link.hidden);
      if (!card) return;
      card.focus({preventScroll: true});
      const top = Number.isFinite(saved.top) && saved.top >= 0 && saved.top < innerHeight
        ? saved.top : innerHeight / 3;
      window.scrollBy({top: card.getBoundingClientRect().top - top, behavior: 'instant'});
    }, 0);
  });
};
