const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const dice = fs.readFileSync(path.join(root, 'assets/js/aethra-dice-3d.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
const preview = fs.readFileSync(path.join(root, 'preview-dados-3d.html'), 'utf8');
const tests = [];
function test(name, condition) { tests.push({name, ok: !!condition}); }

test('D20 mantém título neutro durante a rolagem', /title:'O dado está rolando\.\.\.'/u.test(app));
test('Resultado do D20 é entregue somente no bloco final', app.includes('resultHtml:`<div class=\"v426-final-die\"><span>${outcome}</span><strong>${value}</strong>') && !app.includes('title:`Resultado do D20: ${value}`'));
test('Módulo revela o resultado somente depois da simulação', dice.indexOf('await runPhysicsRoll') < dice.indexOf('final.hidden=false') && dice.indexOf('await runKinematicFallback') < dice.indexOf('final.hidden=false'));
test('Módulo tem prévia visual 3D reutilizável', /export async function renderThemePreview/u.test(dice) && /buildDieMesh\(20/u.test(dice));
test('Configurações têm seção Efeito Sonoro', /data-section="sound"/u.test(app) && /Efeito Sonoro/u.test(app));
test('Configurações têm seção Dados', /data-section="dice"/u.test(app) && /data-dice-preview/u.test(app));
test('Configurações têm seção Conexão', /data-section="connection"/u.test(app) && /id="settings-form"/u.test(app));
test('Aviso técnico antigo removido', !app.includes('Nunca coloque a Secret/service_role key neste site') && !app.includes('Importante:</strong> use a URL do projeto'));
test('Conexão mantém ação de modo local', /data-action="disconnect-backend"/u.test(app));
test('Tema visual pode ser selecionado', /data-action="select-dice-theme"/u.test(app) && /saveAethraDiceTheme\(theme\)/u.test(app));
test('Prévia de dados usa módulo v4.3.2', /aethra-dice-3d\.js\?v=4\.3\.2/u.test(preview));
test('Página principal carrega app e estilos v4.3.2', /app\.js\?v=4\.3\.2/u.test(html) && /styles\.css\?v=4\.3\.2/u.test(html));
test('Estilos responsivos das configurações existem', /\.settings-layout/u.test(css) && /@media\(max-width:680px\)/u.test(css));
test('Prévia WebGL é liberada ao fechar configurações', /function closeModal\(\)\{disposeSettingsDicePreviews\(\)/u.test(app));
for (const row of tests) console.log(`${row.ok ? 'PASS' : 'FAIL'} ${row.name}`);
const failed = tests.filter(x => !x.ok);
console.log(`\n${tests.length - failed.length}/${tests.length} testes aprovados`);
if (failed.length) process.exit(1);
