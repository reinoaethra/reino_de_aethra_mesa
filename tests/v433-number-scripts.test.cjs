const fs = require('fs');
const path = require('path');
const assert = require('assert');
const root = path.resolve(__dirname, '..');
const mapping = JSON.parse(fs.readFileSync(path.join(root, 'assets/dice/aethra-number-scripts.json'), 'utf8'));
const scripts = fs.readFileSync(path.join(root, 'assets/js/aethra-number-scripts.js'), 'utf8');
const dice = fs.readFileSync(path.join(root, 'assets/js/aethra-dice-3d.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const preview = fs.readFileSync(path.join(root, 'preview-dados-3d.html'), 'utf8');

for (const system of ['runes', 'elvish']) {
  assert.strictEqual(mapping[system].length, 20, `${system}: deve conter 20 glifos`);
  assert.deepStrictEqual(mapping[system].map(x => x.value), Array.from({ length: 20 }, (_, i) => i + 1));
  assert.strictEqual(new Set(mapping[system].map(x => x.path)).size, 20, `${system}: todos os caminhos devem ser únicos`);
  assert.strictEqual(new Set(mapping[system].map(x => x.name)).size, 20, `${system}: todos os nomes devem ser únicos`);
  for (const item of mapping[system]) assert.ok(item.path.startsWith('M') && item.path.length > 8, `${system} ${item.value}: caminho vetorial inválido`);
}
assert.ok(scripts.includes('AETHRA_RUNE_PATHS') && scripts.includes('AETHRA_ELVISH_PATHS'));
assert.ok(scripts.includes('drawAethraNumeral'));
assert.ok(dice.includes("script: 'runes'") && dice.includes("script: 'elvish'"));
assert.ok(dice.includes("drawAethraNumeral(ctx, value, theme.script") && dice.includes('drawAethraNumeral(ctx,value,theme.script'));
assert.ok(dice.includes("export const version='4.3.3'"));
assert.ok(app.includes("['runes','Runas de Aethra") && app.includes("['elvish','Numerais Élficos"));
assert.ok(app.includes("aethra-dice-3d.js?v=4.3.3"));
assert.ok(index.includes('v4.3.3') && index.includes('v=4.3.3'));
assert.ok(preview.includes('value="runes"') && preview.includes('value="elvish"'));
assert.ok(fs.existsSync(path.join(root, 'books/Livro_dos_Dados_Reino_de_Aethra_v1.0_v4.3.3.pdf')));
assert.ok(fs.existsSync(path.join(root, 'books/Livro_dos_Dados_Reino_de_Aethra_v1.0_v4.3.3_EDITAVEL.docx')));
console.log('v4.3.3 number scripts: 20 runas + 20 numerais élficos, themes, preview, cache and book files: OK');
