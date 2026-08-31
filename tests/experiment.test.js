import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePlan, validatePlan } from '../src/experiment.js';

test('la misma semilla reproduce el mismo plan',()=>assert.deepEqual(generatePlan(42),generatePlan(42)));
test('cada participante ve 24 estímulos únicos y dos idiomas',()=>{for(let seed=0;seed<20;seed++){const p=generatePlan(seed),v=validatePlan(p);assert.equal(v.valid,true);assert.equal(v.trial_count,24);assert.equal(v.unique_count,24);assert.notEqual(v.languages[0],v.languages[1]);}});
test('los cuatro grupos implementan ambas traducciones de cada conjunto entre participantes',()=>{const plans=[0,1,2,3].map(generatePlan);assert.deepEqual(plans.map(p=>p.sequence.map(x=>`${x.set}_${x.language}`).join('>')),['A_es>B_en','B_en>A_es','A_en>B_es','B_es>A_en']);});
test('cada bloque contiene cuatro estímulos por categoría',()=>{const v=validatePlan(generatePlan(2026));assert.deepEqual(v.perBlock,[{high:4,low:4,neutral:4},{high:4,low:4,neutral:4}]);});
