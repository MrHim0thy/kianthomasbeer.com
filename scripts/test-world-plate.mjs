import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
function moduleAt(file){const exports={};let source=fs.readFileSync(file,'utf8').replaceAll('import.meta.env.BASE_URL',"'/'");vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports});return exports;}
const {parseCatalog,filterDishes,culinaryStats}=moduleAt('src/data/world-plate/catalog.ts');
const data=parseCatalog(JSON.parse(fs.readFileSync('public/data/world-plate/catalog.json'))),map=JSON.parse(fs.readFileSync('public/data/world-plate/map.json'));
const stats=culinaryStats(data);assert.equal(stats.posts,47);assert.equal(stats.photos,94);assert.equal(stats.countries,25);assert.equal(stats.episodes,13);assert.equal(stats.regions,5);assert.equal(stats.recipes,42);
assert.equal(data.posts.some(p=>p.caption.startsWith('🌍 NEW SERIES ALERT')),false);
for(const c of data.countries){assert.ok(map.shapes.some(s=>s.code===c.code&&s.path.startsWith('M')),c.name+' has a country polygon');assert.ok(filterDishes(data,c.code).every(p=>p.countryCodes.includes(c.code)));}
for(const p of data.posts){assert.ok(p.caption.length>100);assert.ok(!p.instagramUrl,'No fabricated post permalinks');for(const photo of p.photos){assert.ok(fs.existsSync('public'+photo.src));assert.ok(fs.existsSync('public'+photo.thumbnail));}if(p.ingredients)assert.ok(p.caption.includes(p.ingredients));if(p.instructions)assert.ok(p.caption.includes(p.instructions));}
assert.equal(filterDishes(data,'all','Europe').every(p=>p.countryCodes.some(code=>data.countries.some(c=>c.code===code&&c.region==='Europe'))),true);
assert.equal(filterDishes(data,'unmapped').length,13);assert.equal(filterDishes(data,'ZZ').length,0);assert.equal(filterDishes(data).length,47);
assert.ok(data.posts.find(p=>p.title==='Korean Spicy Chicken with Sichuan Green Beans').countryCodes.includes('CN'));assert.equal(data.posts.find(p=>p.title==='Laksa Fish Bowl').countryCodes.length,0);
assert.throws(()=>parseCatalog({...data,posts:[data.posts[0],data.posts[0]]}));assert.throws(()=>parseCatalog({...data,posts:[{...data.posts[0],countryCodes:['ZZ']}]}));assert.throws(()=>parseCatalog({...data,posts:[{...data.posts[0],instagramUrl:'javascript:alert(1)'}]}));
const projects=moduleAt('src/content/projects.ts');assert.ok(projects.publishedProjects.some(p=>p.slug==='world-plate-chronicles'));assert.ok(!projects.featuredProjects.some(p=>p.slug==='world-plate-chronicles'),'Homepage selected work unchanged');
assert.ok(!/Device ID|source_bundle_identifier|messages\/inbox/.test(JSON.stringify(data)));
console.log('PASS: verified collection counts, 25 mapped countries, filters, fusion handling, source recipe excerpts, 94 image pairs, safe links, missing/invalid data and Projects-only placement.');
