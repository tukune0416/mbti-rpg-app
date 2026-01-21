
import { questions } from './src/lib/mbtiCalculator';

console.log('--- VERIFICATION REPORT ---');

let mbtiCount = 0;
let bonusCount = 0;
const errors: string[] = [];

questions.forEach(q => {
  const isBonus = [8, 9, 14, 15, 16].includes(q.id);

  // Check options
  q.options.forEach(opt => {
    if (isBonus) {
      if (opt.effect.type !== 'STAT') {
        errors.push(`Q${q.id} (Bonus) Option ${opt.label} has wrong type: ${opt.effect.type}`);
      } else {
        // Check stat count
        const statKeys = Object.keys(opt.effect.stats || {});
        // Exception check for Q16 C
        if (q.id === 16 && opt.label === 'C' && statKeys.length === 1) {
          errors.push(`Q${q.id} (Bonus) Option ${opt.label} has only 1 stat: ${statKeys.join(',')}. Expected 2.`);
        } else if (q.id === 16 && opt.label === 'C' && statKeys.length === 2) {
          console.log(`Q${q.id} (Bonus) Option ${opt.label} has 2 stats: ${statKeys.join(',')}. (FIXED)`);
        } else if (statKeys.length !== 2) {
          errors.push(`Q${q.id} (Bonus) Option ${opt.label} has ${statKeys.length} stats: ${JSON.stringify(opt.effect.stats)}`);
        }
      }
    } else {
      if (opt.effect.type !== 'MBTI') {
        errors.push(`Q${q.id} (MBTI) Option ${opt.label} has wrong type: ${opt.effect.type}`);
      }
    }
  });

  if (isBonus) bonusCount++;
  else mbtiCount++;
});

console.log(`MBTI Questions: ${mbtiCount} (Expected 11)`);
console.log(`Bonus Questions: ${bonusCount} (Expected 5)`);
if (errors.length > 0) {
  console.log('ERRORS FOUND:');
  errors.forEach(e => console.log('- ' + e));
} else {
  console.log('ALL CHECKS PASSED');
}
