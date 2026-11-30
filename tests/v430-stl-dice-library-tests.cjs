const fs = require('fs');
const path = require('path');
const assert = require('assert');
const base = path.resolve(__dirname, '..');
const modulePath = path.join(base, 'assets/js/aethra-dice-3d.js');
const appPath = path.join(base, 'app.js');
const htmlPath = path.join(base, 'index.html');
const previewPath = path.join(base, 'preview-dados-3d.html');
const moduleText = fs.readFileSync(modulePath, 'utf8');
const app = fs.readFileSync(appPath, 'utf8');
const html = fs.readFileSync(htmlPath, 'utf8');
const preview = fs.readFileSync(previewPath, 'utf8');

function readBinaryStl(file) {
  const buffer = fs.readFileSync(file);
  assert(buffer.length >= 84, `${path.basename(file)} has an STL header`);
  const count = buffer.readUInt32LE(80);
  assert(count > 0, `${path.basename(file)} has triangles`);
  assert.strictEqual(buffer.length, 84 + count * 50, `${path.basename(file)} is a complete binary STL`);
  return { buffer, count };
}
const d10 = readBinaryStl(path.join(base, 'assets/dice/d10_pentagonal_bipyramid.stl'));
const d20 = readBinaryStl(path.join(base, 'assets/dice/d20_ixalan.stl'));
assert.strictEqual(d10.count, 10, 'D10 supplied model contains ten triangular faces');
assert.strictEqual(d20.count, 6750, 'Ixalan D20 supplied mesh retains its detailed triangles');

const meta = JSON.parse(fs.readFileSync(path.join(base, 'assets/dice/d20_ixalan_faces.json'), 'utf8'));
assert.strictEqual(meta.faces.length, 20, 'D20 face metadata contains twenty numbered faces');
assert.strictEqual(meta.supportVertices.length, 12, 'D20 collider uses the twelve support vertices of the base polyhedron');
for (const face of meta.faces) {
  assert.strictEqual(face.points.length, 3, 'every D20 face has three corners');
  assert(face.normal.length === 3 && face.center.length === 3, 'every D20 face stores normal and center');
  assert(face.points.flat().every(Number.isFinite), 'face coordinates are finite');
}

assert(moduleText.includes("10: '../dice/d10_pentagonal_bipyramid.stl'"), 'D10 loads the supplied local STL');
assert(moduleText.includes("20: '../dice/d20_ixalan.stl'"), 'D20 loads the supplied local STL');
assert(moduleText.includes("../dice/d20_ixalan_faces.json"), 'D20 uses precomputed face support metadata');
assert(moduleText.includes('createFaceBadge'), 'imported face labels are rendered as visible plaques');
assert(moduleText.includes('colliderVertices'), 'physics uses a compact base collider rather than the detailed D20 engraving mesh');
assert(moduleText.includes('buildGeneratedDieMesh'), 'missing STL models retain generated geometry fallback');
assert(moduleText.includes('DICE_THEMES') && moduleText.includes('obsidian') && moduleText.includes('glacial'), 'four local dice themes exist');
assert(moduleText.includes("export const version='4.3.0'"), '3D module version is 4.3.0');
assert(app.includes("import('./assets/js/aethra-dice-3d.js?v=4.3.0')"), 'application lazy-loads the 4.3.0 module');
assert(app.includes('aethra.dice.theme.v1') && app.includes('aethra-dice-theme'), 'player can choose and persist a local dice theme');
assert(app.includes('theme:aethraDiceTheme()'), 'D20 and universal rolls pass selected theme');
assert(html.includes('v4.3.0') && html.includes('app.js?v=4.3.0') && html.includes('styles.css?v=4.3.0'), 'HTML and cache keys identify 4.3.0');
assert(preview.includes("value=\"ixalan\"") && preview.includes("value=\"obsidian\""), 'preview page offers dice themes');
assert(preview.includes('styles.css?v=4.3.0') && preview.includes('D10 · bipirâmide pentagonal'), 'preview uses the current stylesheet and accurately names the supplied D10 model');
assert(preview.includes("import('./assets/js/aethra-dice-3d.js?v=4.3.0')"), 'preview uses the same 4.3.0 engine');
console.log('v4.3.0 STL dice library: D10/D20 local meshes, face overlays, compact colliders, theme selection and fallback geometry PASS');
