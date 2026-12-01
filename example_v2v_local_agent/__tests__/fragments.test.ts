import { fixMisheardCommand, isNoiseFragment, isTooShortForDecline } from '../src/aichat/fragments';

test('noise fragments from the 2026-11-10 phone session', () => {
  for (const t of ['The.', 'But.', 'Boy.', 'Alma Alma.', 'é...', 'então', 'Um.', 'hmm', '']) expect(isNoiseFragment(t)).toBe(true);
});
test('short real requests are not noise', () => {
  for (const t of ['Really fast.', 'stop', 'sim', 'yes', 'fecha tudo', 'volume up', 'bom dia', 'abre o vidro', 'vinte e dois', '22', 'Can you open the windows?'])
    expect(isNoiseFragment(t)).toBe(false);
});
test('a declined request of two words or fewer is treated as unclear', () => {
  expect(isTooShortForDecline('Alma Alma.')).toBe(true);
  expect(isTooShortForDecline('abre o capô')).toBe(false);
  expect(isTooShortForDecline('open the hood')).toBe(false);
});

import { isBareDone } from '../src/aichat/fragments';
test('a bare Done is recognized, a real confirmation is not', () => {
  for (const t of ['Done.', 'done', 'Pronto.', 'Feito!', 'Ok, feito.', 'All set.']) expect(isBareDone(t)).toBe(true);
  for (const t of ['I set the fan to level 4.', 'Done: fan speed 4.', 'Pronto, abri o vidro.']) expect(isBareDone(t)).toBe(false);
});

// 2026-12-01 S20: "Set the temperature to 23 degrees" was heard as "Said the temperature to 23 degrees" and ignored as reported speech.
test('a sentence that starts with "said" is the command "set" (en only); reported speech stays as heard', () => {
  expect(fixMisheardCommand('Said the temperature to 23 degrees.', 'en')).toBe('Set the temperature to 23 degrees.');
  expect(fixMisheardCommand('said the fan to 3', 'en')).toBe('Set the fan to 3');
  expect(fixMisheardCommand('Okay. Said it to 21.', 'en')).toBe('Okay. Set it to 21.');
  expect(fixMisheardCommand('He said the temperature was 23.', 'en')).toBe('He said the temperature was 23.');
  expect(fixMisheardCommand('She said it was cold yesterday.', 'en')).toBe('She said it was cold yesterday.');
  expect(fixMisheardCommand('Said hello to him.', 'en')).toBe('Said hello to him.');
  expect(fixMisheardCommand('Said the temperature to 23 degrees.', 'pt-BR')).toBe('Said the temperature to 23 degrees.');
});
