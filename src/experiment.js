import { CONFIG } from './config.js';
import { STIMULI } from './stimuli.js';
import { mulberry32, shuffle } from './prng.js';

const SEQUENCES = [
  [{ set:'A', language:'es' }, { set:'B', language:'en' }],
  [{ set:'B', language:'en' }, { set:'A', language:'es' }],
  [{ set:'A', language:'en' }, { set:'B', language:'es' }],
  [{ set:'B', language:'es' }, { set:'A', language:'en' }],
];

function constrainedShuffle(items, random) {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const result = shuffle(items, random);
    const valid = result.every((item, index) => index < 2 || item.category !== result[index - 1].category || item.category !== result[index - 2].category);
    if (valid) return result;
  }
  return shuffle(items, random);
}

export function generatePlan(seed) {
  const group = seed % 4;
  const random = mulberry32(seed);
  const blocks = SEQUENCES[group].map((assignment, blockIndex) => {
    const items = STIMULI.filter((item) => item.set === assignment.set).map((item) => ({
      stimulus_id:item.id, set:item.set, category:item.category, valence_band:item.valence_band,
      stimulus_language:assignment.language, stimulus_text:item[assignment.language],
      expected_valence:item.expected_valence, expected_arousal:item.expected_arousal,
      word_count:assignment.language === 'es' ? item.word_count_es : item.word_count_en,
      translation_status:item.translation_status,
    }));
    return constrainedShuffle(items, random).map((item, index) => ({
      ...item, block:blockIndex + 1, trial_in_block:index + 1,
      trial_id:`b${blockIndex + 1}_${item.stimulus_id}_${assignment.language}`,
      comprehension_probe:random() < CONFIG.comprehensionProbeRate,
    }));
  });
  return { counterbalance_group:group + 1, sequence:SEQUENCES[group], blocks };
}

export function validatePlan(plan) {
  const rows = plan.blocks.flat();
  const uniqueIds = new Set(rows.map((row) => row.stimulus_id));
  const perBlock = plan.blocks.map((block) => Object.fromEntries(CONFIG.categories.map((category) => [category, block.filter((row) => row.category === category).length])));
  const languages = plan.blocks.map((block) => block[0].stimulus_language);
  const sets = plan.blocks.map((block) => block[0].set);
  return {
    valid: rows.length === 24 && uniqueIds.size === 24 && languages[0] !== languages[1] && sets[0] !== sets[1] && perBlock.every((counts) => Object.values(counts).every((count) => count === 4)),
    trial_count:rows.length, unique_count:uniqueIds.size, languages, sets, perBlock,
  };
}
