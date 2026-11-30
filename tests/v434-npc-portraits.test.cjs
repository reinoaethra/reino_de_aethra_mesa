const fs=require('fs');const path=require('path');const assert=require('assert');
const root=path.resolve(__dirname,'..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const expected={maera:'npc-maera.webp',vaelis:'npc-vaelis.webp',asha:'npc-asha.webp',brann:'npc-brann.webp'};
for(const [id,file] of Object.entries(expected)){
  const re=new RegExp(`\\{id:'${id}'[^\\n]*portrait:'${file.replace('.','\\.')}[^\\n]*`);
  assert(re.test(app),`${id} must have its own portrait in STORY_NPCS`);
  const full=path.join(root,'assets','portraits',file);
  assert(fs.existsSync(full),`${file} must exist`);
  assert(fs.statSync(full).size>20000,`${file} must not be an empty placeholder`);
}
for(const id of ['ilyra','tovin','cael']) assert(app.includes(`id:'${id}'`) && app.includes(`portrait:'npc-${id==='cael'?'cael':id}.webp'`),`${id} existing portrait reference must remain`);
assert(html.includes('v4.3.4')&&html.includes('app.js?v=4.3.4')&&html.includes('styles.css?v=4.3.4'));
assert(app.includes('function npcPortrait(n)')&&app.includes('portraitImage(n.portrait,n.name)'));
console.log('v4.3.4 NPC portraits: four new assets, seven NPC portrait references, shared rendering and cache version PASS');
