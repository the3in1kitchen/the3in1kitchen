// Structural validation only; culinary, nutrition, rights and safety reviews remain editorial tasks.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ACTIVE_LOCALES = ['tr', 'en'];
const CATEGORIES = new Set(['breakfast', 'main', 'dessert', 'snack', 'drink']);
const isText = value => typeof value === 'string' && value.trim().length > 0;
const slug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const nonemptyList = (values, min) => Array.isArray(values) && values.length >= min && values.every(isText);
function loadCatalog(dir = __dirname) {
  const ctx = vm.createContext({});
  for (const f of ['recipes.js', 'catalog.js', 'articles.js']) {
    vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
  }
  return vm.runInContext('({RECIPES,INGREDIENTS,ARTICLES})', ctx);
}
function audit({ RECIPES: recipes, INGREDIENTS: ingredients, ARTICLES: articles }) {
  const errors = [];
  const check = (condition, message) => { if (!condition) errors.push(message); };
  const recipeIds = new Set();
  const articleIds = new Set();
  const ingredientsIds = new Set(Object.keys(ingredients));
  for (const [id, names] of Object.entries(ingredients)) {
    check(/^[a-z0-9_]+$/.test(id), `Ingredient ${id}: invalid ID`);
    check(nonemptyList(names, ACTIVE_LOCALES.length), `Ingredient ${id}: missing localized names`);
  }
  for (const r of recipes) {
    const prefix = `Recipe ${r.id}`;
    check(slug(r.id) && !recipeIds.has(r.id), `${prefix}: invalid or duplicate ID`);
    recipeIds.add(r.id);
    check(CATEGORIES.has(r.cat), `${prefix}: unknown category`);
    if(r.servings!==undefined)check(Number.isInteger(r.servings)&&r.servings>=1&&r.servings<=20, prefix+': invalid explicit portion count');
    check(Number.isSafeInteger(r.min) && r.min > 0, `${prefix}: invalid duration`);
    check(Array.isArray(r.items) && r.items.length === 3 &&
      new Set(r.items).size === 3 && r.items.every(id => ingredientsIds.has(id)),
      `${prefix}: exactly three distinct known ingredient IDs required`);
    for (const locale of ACTIVE_LOCALES) {
      check(isText(r.title?.[locale]), `${prefix}: missing ${locale} title`);
      check(nonemptyList(r.qty?.[locale], 3) && r.qty[locale].length === 3,
        `${prefix}: exactly three nonempty ${locale} quantities required`);
      check(nonemptyList(r.steps?.[locale], 3), `${prefix}: at least three nonempty ${locale} steps required`);
    }
  }
  for (const a of articles) {
    const prefix = `Article ${a.id}`;
    check(slug(a.id) && !articleIds.has(a.id), `${prefix}: invalid or duplicate ID`);
    articleIds.add(a.id);
    for (const field of ['title', 'category', 'desc']) check(isText(a[field]), `${prefix}: missing ${field}`);
    check(nonemptyList(a.body, 3), `${prefix}: at least three nonempty paragraphs required`);
    if (a.recipe) check(recipeIds.has(a.recipe), `${prefix}: unknown linked recipe`);
    if (a.image != null) check(Number.isSafeInteger(a.image) && a.image >= 1 && a.image <= 12, `${prefix}: invalid current image index`);
    if (a.sources !== undefined) {
      check(Array.isArray(a.sources) && a.sources.every(s =>
        Array.isArray(s) && s.length === 2 && isText(s[0]) &&
        typeof s[1] === 'string' && /^https:\/\//.test(s[1])),
      `${prefix}: malformed source link`);
    }
  }
  // Duplicate ingredient combinations are not inherently invalid (different techniques may be legitimate).
  const combinations = new Map();
  for (const r of recipes) {
    if (!Array.isArray(r.items)) continue;
    const key = [...r.items].sort().join('|');
    combinations.set(key, [...(combinations.get(key) || []), r.id]);
  }
  const reviewCombinations = [...combinations.values()].filter(ids => ids.length > 1);
  const summary = {
    recipeCount: recipes.length,
    articleCount: articles.length,
    ingredientCount: ingredientsIds.size,
    recipeLocales: [...ACTIVE_LOCALES],
    articleLocales: ['tr'],
    recipeLanguageVersions: recipes.length * ACTIVE_LOCALES.length,
    articleLanguageVersions: articles.length,
    articlesWithSourceLinks: articles.filter(a => Array.isArray(a.sources) && a.sources.length).length,
    duplicateCombinationGroupsForReview: reviewCombinations,
    structuralValidationOnly: true
  };
  return { ok: errors.length === 0, errors, summary };
}
function assertCatalog(data) {
  const result = audit(data);
  if (!result.ok) throw new Error('Content validation failed:\n' + result.errors.join('\n'));
  return result.summary;
}
if (require.main === module) {
  const result = audit(loadCatalog());
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) process.exitCode = 1;
}
module.exports = { loadCatalog, audit, assertCatalog };
