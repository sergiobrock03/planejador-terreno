const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const whole=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8').split('<script>')[1].split('</script>')[0];
function fn(n){let i=whole.indexOf('function '+n+'('),a=whole.indexOf('{',i),level=0;for(let j=a;j<whole.length;j++){if(whole[j]==='{')level++;if(whole[j]==='}'&&!--level)return whole.slice(i,j+1)}throw Error(n)}
// Exact existing geometry, opening and clipping helpers; isolated UI stubs.
const existing=whole.slice(whole.indexOf('const EPS=1e-7'),whole.indexOf('function valid(p)'))+'\n'+['insidePoint','cuts','splitEdge','openingArray','openingValid'].map(fn).join('\n');
const dom=new Map();function $(id){if(!dom.has(id))dom.set(id,{setAttribute(){},focus(){},scrollIntoView(){},value:'',checked:false,innerHTML:'',textContent:''});return dom.get(id)}
const context=vm.createContext({console,assert,$,window:{addEventListener(){}},svg:{contains(){return true}},mobileQuery:{matches:false}});
const setup=`
let W=27.22,H=25,L=11.55,k=(H-L)/W,solar={north:310,reference:'true'},land={latitude:-27.8},rooms=[],uiModule='wind',uiLayers=new Set(['wind']),uiPan=false;
const rad=Math.PI/180,sx=x=>W-x,sy=y=>H-y,fmt=n=>String(Math.round(n*100)/100),esc=s=>String(s).replaceAll('<','&lt;'),openingNames={window:'Janela'},history=[];
function draw(){return '<base/>'}function render(){return draw()}function uiGo(k){uiModule=k}function restore(s){solar=JSON.parse(s)}function remember(){history.push(JSON.stringify(solar))}function uiLayerCSS(){}
`;
const added=whole.slice(whole.indexOf('// V5.8 — exploratory'));
vm.runInContext(setup+existing+'\n'+added+'\n'+`
assert.equal(windLabel(45),'NE');assert.equal(windLabel(247.5),'OSO');let ne=windFrom(45);assert(ne[0]>0&&ne[1]>.99);let ene=windFrom(67.5);assert(ene[0]<0&&ene[1]>.95);
let w=windNormalize({source:[5,10],az:45});assert.equal(windSpeed(w),1.8);assert(Math.abs(windSpeed({...w,season:'spring'})-1.9666666666666668)<1e-9);
let c=windCorridor(w);assert(c.tip[0]<5&&c.tip[1]<10);assert.equal(windCorridor({...w,profile:'manual',speed:0}),null);
assert.equal(windNormalize({az:720,source:[Infinity,1]}).az,0);assert.equal(windNormalize({source:[Infinity,1]}).source,null);
solar.north=0;rooms=[{id:1,n:'A',x:1,y:1,w:2,h:2},{id:2,n:'B',x:3,y:1,w:2,h:2}];let f=windFaces({...w,az:0});assert(Math.abs(f.filter(a=>a.type==='up').reduce((s,a)=>s+a.length,0)-4)<1e-6);assert(Math.abs(f.reduce((s,a)=>s+a.length,0)-12)<1e-6);
rooms[1].y=2;f=windFaces({...w,az:0});assert(Math.abs(f.reduce((s,a)=>s+a.length,0)-14)<1e-6);
rooms=[{id:1,n:'A',x:4,y:4,w:2,h:2,openings:[{type:'window',edge:2,offset:.5,width:1,height:1,sill:1}]}];c=windCorridor({...w,az:0,length:10});assert.equal(windHits(c).length,1);
let g=JSON.stringify(rooms);windUpdate({source:[5,10],az:0});assert.equal(JSON.stringify(rooms),g);assert.equal(windState().source[0],5);assert(draw(true).includes('Fumaça'));assert($('windSmokeReport').textContent.includes('1 esquadria'));
uiLayers.delete('wind');assert(!draw(true).includes('Fumaça'));assert(draw().includes('Fumaça'));uiLayers.add('wind');uiGo('rooms');assert(!draw().includes('Fumaça'));windUpdate({keep:true});assert(draw().includes('Fumaça'));
restore(history[0]);assert.equal(windState().source,null);assert.equal(JSON.stringify(rooms),g);
console.log('PASS: cardinal directions, north 310°, seasons, calm, normalization, full and partial shared walls, smoke intersection, layer/export, geometry unchanged, undo state and UI refresh.');
`,context);
