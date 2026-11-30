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
const stls = {
  6: readBinaryStl(path.join(base, 'assets/dice/d6_ixalan.stl')),
  10: readBinaryStl(path.join(base, 'assets/dice/d10_pentagonal_bipyramid.stl')),
  12: readBinaryStl(path.join(base, 'assets/dice/d12_dodecahedron.stl')),
  20: readBinaryStl(path.join(base, 'assets/dice/d20_ixalan.stl'))
};
assert.strictEqual(stls[6].count, 1576, 'D6 uses the connected, watertight Ixalan body mesh');
assert.strictEqual(stls[10].count, 10, 'D10 supplied model contains ten triangular faces');
assert.strictEqual(stls[12].count, 36, 'D12 upload named decaedro contains twelve pentagonal faces triangulated into 36 triangles');
assert.strictEqual(stls[20].count, 6750, 'Ixalan D20 supplied mesh retains its detailed triangles');

const expected = {6:{faces:6, vertices:8, corners:4},12:{faces:12,vertices:20,corners:5},20:{faces:20,vertices:12,corners:3}};
for (const [sides, counts] of Object.entries(expected)) {
  const filename = ({6:'d6_ixalan_faces.json',12:'d12_dodecahedron_faces.json',20:'d20_ixalan_faces.json'})[sides];
  const meta = JSON.parse(fs.readFileSync(path.join(base,'assets/dice',filename),'utf8'));
  assert.strictEqual(meta.faces.length, counts.faces, `D${sides} has metadata for every face`);
  assert.strictEqual(meta.supportVertices.length, counts.vertices, `D${sides} collider uses the compact base vertices`);
  for (const face of meta.faces) {
    assert.strictEqual(face.points.length, counts.corners, `D${sides} face has ${counts.corners} corners`);
    assert(face.normal.length===3 && face.center.length===3, `D${sides} face stores normal and center`);
    assert(face.points.flat().every(Number.isFinite), `D${sides} face coordinates are finite`);
    assert(face.normal.every(Number.isFinite), `D${sides} face normal is finite`);
    assert(face.normal.reduce((sum,n,i)=>sum+n*face.center[i],0) > 0.5, `D${sides} face normal points outward`);
  }
  assert(meta.supportVertices.flat().every(Number.isFinite), `D${sides} collider coordinates are finite`);
}

assert(moduleText.includes("6: '../dice/d6_ixalan.stl'"), 'D6 loads the supplied local STL');
assert(moduleText.includes("10: '../dice/d10_pentagonal_bipyramid.stl'"), 'D10 keeps its supplied local STL');
assert(moduleText.includes("12: '../dice/d12_dodecahedron.stl'"), 'D12 loads the supplied dodecahedron STL');
assert(moduleText.includes("20: '../dice/d20_ixalan.stl'"), 'D20 keeps its supplied local STL');
assert(moduleText.includes("6: '../dice/d6_ixalan_faces.json'") && moduleText.includes("12: '../dice/d12_dodecahedron_faces.json'"), 'D6 and D12 use explicit numbered-face metadata');
assert(moduleText.includes('loadStlFaceMetadata(sides)'), 'face metadata loader validates each imported die');
assert(moduleText.includes('createFaceBadge'), 'number plaques are rendered on the actual model faces');
assert(moduleText.includes('colliderVertices'), 'physics uses compact base colliders, not all detailed triangles');
assert(moduleText.includes('buildGeneratedDieMesh'), 'D4 and D8 retain generated-geometry fallback');
assert(moduleText.includes("export const version='4.3.1'"), '3D module version is 4.3.1');
assert(app.includes("import('./assets/js/aethra-dice-3d.js?v=4.3.1')"), 'application lazy-loads the 4.3.1 module');
assert(app.includes('aethra.dice.theme.v1') && app.includes('aethra-dice-theme'), 'players can still choose a local dice theme');
assert(html.includes('v4.3.1') && html.includes('app.js?v=4.3.1') && html.includes('styles.css?v=4.3.1'), 'HTML and cache keys identify 4.3.1');
assert(preview.includes('D6, D10, D12 e D20') && preview.includes('v=4.3.1'), 'preview documents all four imported models and loads the current module');
console.log('v4.3.1 STL dice library: D6 Ixalan + D12 dodecahedron + retained D10/D20 + face metadata + compact colliders PASS');
