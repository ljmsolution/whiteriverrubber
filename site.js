{const m=document.getElementById('menu'),n=document.getElementById('nav'),dds=[...document.querySelectorAll('.dd')];
m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)};
const shut=x=>dds.forEach(d=>{if(d!==x){d.classList.remove('open');d.firstElementChild.setAttribute('aria-expanded',false)}});
dds.forEach(d=>{const b=d.firstElementChild;b.onclick=()=>{shut(d);b.setAttribute('aria-expanded',d.classList.toggle('open'))};
d.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{shut();n.classList.remove('open');m.setAttribute('aria-expanded',false);document.activeElement.blur()}))});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
// PRICES AND SIZES: change them here. Order: price, size line, quote form item
const SOLID={'4x8/12':['$58','48 x 96 in, about 85 lb',1],'4x8/34':['$70','48 x 96 in, about 105 lb',2],'4x6/12':['$46','48 x 72 in, about 65 lb',3],'4x6/34':['$54','48 x 72 in',4],'cut/12':['$1.80','Any size up to 48 x 96 in',7],'cut/34':['$2.20','Any size up to 48 x 96 in',7]};
const HONEY={'4x8':['$72','48 x 96 in, 3/4 in thick, about 100 lb',5],'4x6':['$56','48 x 72 in, 3/4 in thick, about 75 lb',6]};
// Stall kits: width, depth, pieces [x, y, w, h] in feet, weight in 3/4 in, weight in 1/2 in, words, quote form item, price in 3/4 in, price in 1/2 in, price in 1 in, weight in 1 in
const KITS={'12x12':[12,12,[[0,0,8,4],[8,0,4,8],[4,8,8,4],[0,4,4,8],[4,4,4,4]],470,380,'4 full 4x8 mats and one 4x4 center',9,'$339','$299','$399',630],
'14x14':[14,14,[[0,0,8,4],[10,0,4,8],[6,10,8,4],[0,6,4,8],[0,4,8,2],[8,0,2,8],[6,8,8,2],[4,6,2,8],[6,6,2,2]],640,520,'4 full 4x8 mats, four 2x8 strips and one 2x2 center',10,'$449','$399','$539',860],
'14x16':[16,14,[[0,0,8,4],[8,0,8,4],[0,4,8,4],[8,4,8,4],[0,8,8,4],[8,8,8,4],[0,12,8,2],[8,12,8,2]],735,595,'6 full 4x8 mats and two 2x8 strips',11,'$499','$439','$589',980]};
// Filler strips, set of 4, by thickness: price, weight
const STRIP={34:[20,18],12:[20,14],1:[25,23]};
const T={12:'1/2 in',34:'3/4 in',1:'1 in'};
document.querySelectorAll('.prod[data-kind]').forEach(c=>{const k=c.dataset.kind,s=[...c.querySelectorAll('select')],out=c.querySelector('.out'),go=c.querySelector('.btn');
const show=()=>{const v=s.map(x=>x.value);let r,item,det='';
if(k==='solid'){r=SOLID[v[0]+'/'+v[1]];item=r[2];det=T[v[1]]+', '+v[2].toLowerCase();c.querySelector('img').src=(v[2]==='Coarse'?'stall-floor':'stall-smooth')+'.jpg';
out.innerHTML='<strong>'+r[0]+' <small>'+(v[0]==='cut'?'per sq ft':'per mat')+'</small></strong><span>'+r[1]+'</span>'}
else if(k==='honeycomb'){r=HONEY[v[0]];item=r[2];out.innerHTML='<strong>'+r[0]+' <small>per mat</small></strong><span>'+r[1]+'</span>'}
else if(k==='bumper'){item=15;const z=v[0]==='other'?'':v[0].replace('x',' x ')+' in face, 4.5 in projection';det=(z||'Dock bumper, another size')+', sample request';out.innerHTML='<strong>Priced by quote</strong><span>'+(z?z+'. Now taking sample requests.':'Send us the face size, projection and bolt spacing.')+'</span>'}
else{const g=c.querySelector('.plan');r=KITS[v[0]];const fs=v[3]==='strips',kp={34:r&&r[7],12:r&&r[8],1:r&&r[9]}[v[1]],kw={34:r&&r[3],12:r&&r[4],1:r&&r[10]}[v[1]],st=STRIP[v[1]];s[3].options[1].text='Add 4 filler strips, 2 x 96 in, +$'+st[0];det=T[v[1]]+', '+v[2].toLowerCase()+(fs?', with 4 filler strips':'');
if(r){item=r[6];const z=12;if(g){g.setAttribute('viewBox','-2 -2 '+(r[0]*z+4)+' '+(r[1]*z+4));g.setAttribute('aria-label',v[0]+' stall layout: '+r[5]);
g.innerHTML=r[2].map(p=>{const f=p[2]*p[3]===32;return '<rect x="'+p[0]*z+'" y="'+p[1]*z+'" width="'+p[2]*z+'" height="'+p[3]*z+'"'+(f?'':' class="c"')+'/><text x="'+(p[0]+p[2]/2)*z+'" y="'+(p[1]+p[3]/2)*z+'">'+Math.min(p[2],p[3])+'x'+Math.max(p[2],p[3])+'</text>'}).join('')}
out.innerHTML='<strong>$'+(+kp.slice(1)+(fs?st[0]:0))+' <small>per kit</small></strong><span>'+r[2].length+' pieces'+(fs?' plus 4 filler strips':'')+', about '+(kw+(fs?st[1]:0))+' lb</span>'+(g?'<span>'+r[5]+'</span>':'')}
else{item=12;if(g){g.setAttribute('viewBox','-2 -2 172 172');g.setAttribute('aria-label','Send us your stall size');g.innerHTML='<rect x="0" y="0" width="168" height="168" style="fill:none;stroke:#1A4B9C;stroke-dasharray:7 6"/><text class="q" x="84" y="74">Your stall,</text><text class="q" x="84" y="96">wall to wall</text>'}out.innerHTML='<strong>Priced by quote</strong><span>Send us the inside measurements and we will lay it out.</span>'}}
go.href='quote.html#m'+item+(det?'/'+encodeURIComponent(det):'')};
s.forEach(x=>x.addEventListener('change',show));c.set=v=>{v.forEach((x,i)=>{if(s[i]&&[...s[i].options].some(o=>o.value===x))s[i].value=x});show()};show()});
// mats.html#kits/14x16/34 opens that product with those choices
const jump=()=>{const h=location.hash.slice(1).split('/'),c=document.getElementById(h[0]);if(c&&c.set){c.set(h.slice(1));c.scrollIntoView()}};
if(document.querySelector('.rows')){jump();addEventListener('hashchange',jump);addEventListener('load',jump)}
// quote.html#m2/3%2F4%20in picks the product and fills in the details
const p=document.getElementById('product');
if(p){const pick=()=>{const k=/^#m(\d+)(?:\/(.*))?$/.exec(location.hash);if(!k)return;const o=[...p.options].find(o=>o.dataset.m===k[1]);if(o)o.selected=true;if(k[2])document.getElementById('q-details').value=decodeURIComponent(k[2])};pick();addEventListener('hashchange',pick)}
const f=document.getElementById('qf');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const b=[...new FormData(f)].filter(x=>x[1].trim()).map(x=>(x[0]==='email'?'Email':x[0])+': '+x[1].trim()).join('\r\n');
location.href='mailto:info@whiteriverrubber.com?subject='+encodeURIComponent('White River Rubber quote request')+'&body='+encodeURIComponent(b);document.getElementById('qf-done').hidden=false});}
