import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Ejecuta el formulario real con datos sintéticos, sin abrir ni alterar IndexedDB.
const source = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const profileSource = source.split('\n').find(line => line.startsWith('function profile()'));
function setup(years) {
  const form = {}, error = {}, app = {}, saved = [];
  const values = { participant_id: 'TEST7', age: '25', age_first_exposure: '8', age_frequent_use: '12', immersion_years: years, english_use_percent: '50', english_comprehension: '7' };
  const context = {
    app, session: null, plan: null, CONFIG: { version: '0.1.1-piloto' },
    page: value => value, range: () => '', bindRanges() {}, wireHome() {}, instructions() {},
    integerSeed: () => 1,
    generatePlan: () => ({ counterbalance_group: 1, sequence: [] }),
    validatePlan: () => ({ valid: true }),
    put: async (store, row) => saved.push({ store, row }),
    document: { querySelector: selector => selector === '#profileForm' ? form : error },
    FormData: class {
      [Symbol.iterator]() { return Object.entries(values)[Symbol.iterator](); }
      getAll() { return []; }
    },
  };
  vm.runInNewContext(`${profileSource}\nprofile();`, context);
  return { form, error, app, saved };
}

test('el perfil muestra años y permite fracciones', async () => {
  const { form, app, saved } = setup('0.5');
  assert.match(app.innerHTML, /Años de inmersión en contexto anglófono/);
  assert.match(app.innerHTML, /name="immersion_years"[^>]*step="any"/);
  await form.onsubmit({ preventDefault() {}, currentTarget: form });
  assert.equal(saved.length, 2);
  for (const { row } of saved) {
    assert.equal(row.immersion_years, 0.5);
    assert.equal(Object.hasOwn(row, 'immersion_months'), false);
  }
});

test('rechaza inmersión negativa, no numérica o mayor que la edad', async () => {
  for (const value of ['-1', 'abc', '26']) {
    const { form, error, saved } = setup(value);
    await form.onsubmit({ preventDefault() {}, currentTarget: form });
    assert.equal(saved.length, 0);
    assert.match(error.innerHTML, /en años/);
  }
});
