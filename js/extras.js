/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
const XK=['orbit','onote','cmp','sky','tours','t1','t2','t3','t4','e1','e2','e3','e4','cls','full','q1','a1','q2','a2','q3','a3','show','geo','share','copied','go','city','soft','lights'];
const X={es:'Por qué hay estaciones|El eje apunta siempre en la misma dirección mientras la Tierra orbita. No es la distancia: en enero estamos más cerca del Sol. Esquema sin escala.|Comparar ciudades: horas de luz en el año|Camino del Sol en el cielo (altura y acimut)|Recorridos guiados|Sol de medianoche|Noche polar|Equinoccio en Quito|Verano en Mieres|En Tromsø, en junio, el Sol no se pone.|En Tromsø, en diciembre, el Sol no sale.|En el ecuador el día dura unas 12 horas; el Sol sale casi justo por el este.|En el solsticio de junio Mieres ronda las 15 horas de luz.|Modo aula: predice antes de mirar|Pantalla completa|¿Qué ciudad tiene más luz en junio: Mieres o Quito?|Mieres, porque está más al norte.|¿Cuándo está la Tierra más cerca del Sol?|A primeros de enero.|¿Hacia dónde sale el Sol en Mieres en junio?|Hacia el nordeste.|Ver respuesta|Usar mi ubicación|Copiar enlace|Enlace copiado|Ir|Ciudad|Crepúsculo suave|Ciudades de noche',
fr:'Pourquoi des saisons|L’axe garde la même direction pendant que la Terre tourne autour du Soleil. Ce n’est pas la distance : en janvier nous sommes plus près du Soleil. Schéma sans échelle.|Comparer des villes : heures de jour sur l’année|Course du Soleil (hauteur et azimut)|Parcours guidés|Soleil de minuit|Nuit polaire|Équinoxe à Quito|Été à Mieres|À Tromsø, en juin, le Soleil ne se couche pas.|À Tromsø, en décembre, le Soleil ne se lève pas.|À l’équateur le jour dure environ 12 heures ; le Soleil se lève presque plein est.|Au solstice de juin, Mieres a environ 15 heures de jour.|Mode classe : prédisez avant de regarder|Plein écran|Quelle ville a le plus de jour en juin : Mieres ou Quito ?|Mieres, car elle est plus au nord.|Quand la Terre est-elle au plus près du Soleil ?|Début janvier.|Où se lève le Soleil à Mieres en juin ?|Au nord-est.|Voir la réponse|Ma position|Copier le lien|Lien copié|Aller|Ville|Crépuscule doux|Villes la nuit',
en:'Why there are seasons|The axis keeps pointing the same way as Earth orbits. It is not distance: in January we are closer to the Sun. Not to scale.|Compare cities: daylight hours over the year|Sun path in the sky (elevation and azimuth)|Guided tours|Midnight sun|Polar night|Equinox in Quito|Summer in Mieres|In Tromsø in June the Sun does not set.|In Tromsø in December the Sun does not rise.|At the equator the day lasts about 12 hours; the Sun rises almost due east.|At the June solstice Mieres has about 15 hours of daylight.|Classroom mode: predict before you look|Full screen|Which city has more daylight in June: Mieres or Quito?|Mieres, because it is farther north.|When is Earth closest to the Sun?|In early January.|Where does the Sun rise in Mieres in June?|In the northeast.|Show answer|Use my location|Copy link|Link copied|Go|City|Soft twilight|City lights'};
const xt=k=>X[lang].split('|')[XK.indexOf(k)];
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},load=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const opts=CITIES.map((c,i)=>[c[0],i]).sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([n,i])=>'<option value="'+i+'">'+n+'</option>').join('');
const cvs=id=>'<canvas id="'+id+'" width="600" height="300" style="width:100%"></canvas>';
document.querySelector('.cols').insertAdjacentHTML('beforebegin','<div class="row"><label><span data-x="city"></span> <select id="city">'+opts+'</select></label><input id="la" type="number" min="-90" max="90" step="0.01" aria-label="lat" placeholder="lat"><input id="lo" type="number" min="-180" max="180" step="0.01" aria-label="lon" placeholder="lon"><button id="go" data-x="go"></button><button id="geo" data-x="geo"></button><button id="share" data-x="share"></button><label><input type="checkbox" id="soft" checked> <span data-x="soft"></span></label><label><input type="checkbox" id="lights" checked> <span data-x="lights"></span></label></div>');
document.querySelector('main').insertAdjacentHTML('beforeend','<div class="cols"><section><h2 data-x="orbit"></h2>'+cvs('orb')+'<p data-x="onote"></p></section><section><h2 data-x="sky"></h2>'+cvs('sk')+'</section>'
+'<section><h2 data-x="cmp"></h2><div class="row">'+[0,1,2].map(i=>'<select class="cc">'+opts+'</select>').join('')+'</div>'+cvs('cp')+'</section>'
+'<section><h2 data-x="tours"></h2><div class="row">'+[1,2,3,4].map(i=>'<button data-tour="'+i+'" data-x="t'+i+'"></button>').join('')+'</div><p id="tx"></p><h2 data-x="cls"></h2><button id="full" data-x="full"></button>'
+[1,2,3].map(i=>'<p data-x="q'+i+'"></p><details><summary data-x="show"></summary><p data-x="a'+i+'"></p></details>').join('')+'</section></div>');
const idx=n=>CITIES.findIndex(c=>c[0]===n);
document.querySelectorAll('.cc').forEach((s,i)=>{s.value=idx(['Mieres','Quito','Tromsø'][i]);s.onchange=()=>draw()});
const star=['Mieres','Madrid','Quito','Tromsø','Tokyo','Sydney','New York','Cairo'];
let tour=0;
function ctx(id){const h=$(id).getContext('2d'),s=getComputedStyle(document.documentElement);h.clearRect(0,0,600,300);h.font='13px sans-serif';h.lineWidth=1;h.fillStyle=h.strokeStyle=s.getPropertyValue('--mut');return[h,s.getPropertyValue('--sun')]}
function dot(h,x,y,r,col){h.beginPath();h.arc(x,y,r,0,7);h.fillStyle=col;h.fill()}
function line(h,pts,col,w){h.beginPath();pts.forEach((p,i)=>h[i?'lineTo':'moveTo'](p[0],p[1]));h.strokeStyle=col;h.lineWidth=w;h.stroke()}
function extras(){const S=sun(t),y=new Date(t).getUTCFullYear();
for(const[n,f,l]of CITIES){const p=fwd(f,l);if(!p)continue;const big=star.includes(n);
if($('lights').checked&&altaz(f,S.dec,l-S.lon)[0]<-6)dot(c,p[0],p[1],1.8,'#ffe08a');
if(big){dot(c,p[0],p[1],2.5,'#fff');c.font='11px sans-serif';c.fillText(n,p[0]+4,p[1]+(n==='Madrid'?11:-3))}}
let[h,col]=ctx('orb');h.beginPath();h.ellipse(300,150,230,85,0,0,7);h.stroke();dot(h,300,150,26,'#ffc857');
const a=(S.ecl+90)*Math.PI/180,ex=300+230*Math.cos(a),ey=150-85*Math.sin(a),to=Math.atan2(150-ey,300-ex);
dot(h,ex,ey,24,'#17324f');h.beginPath();h.arc(ex,ey,24,to-Math.PI/2,to+Math.PI/2);h.fillStyle='#4aa3df';h.fill();
line(h,[[ex-14,ey+32],[ex+14,ey-32]],col,3);h.fillStyle=col;h.fillText('N',ex+18,ey-32);
[[35,'jun'],[540,'dec']].forEach(([x,k])=>h.fillText(tx(k),x>300?430:10,x>300?270:30));
[h,col]=ctx('sk');for(let v=0;v<=90;v+=30){line(h,[[40,260-v*2.7],[580,260-v*2.7]],'#8884',1);h.fillText(v+'°',8,264-v*2.7)}
['N','E','S','W','N'].forEach((s,i)=>h.fillText(lang!='en'&&s=='W'?'O':s,36+i*135,282));
for(let H=-180;H<180;H+=3){const[el,az]=altaz(lat,S.dec,H);if(el>=0)dot(h,40+az*1.5,260-el*2.7,2,col)}
const[el,az]=altaz(lat,S.dec,lon-S.lon);if(el>=0)dot(h,40+az*1.5,260-el*2.7,8,col);
[h]=ctx('cp');for(let v=0;v<=24;v+=6){line(h,[[40,270-v*10],[580,270-v*10]],'#8884',1);h.fillText(v+' h',8,274-v*10)}
const decs=[];for(let d=0;d<365;d+=3)decs.push(sun(Date.UTC(y,0,1,12)+d*864e5).dec);
document.querySelectorAll('.cc').forEach((s,i)=>{const[n,f]=CITIES[s.value],k=['#ffc857','#3ec98a','#5ab0ff'][i];
line(h,decs.map((d,j)=>[40+j*3*540/365,270-daylen(f,d)*10]),k,3);h.fillStyle=k;h.fillText(n,60+i*170,18)});
for(let m=0;m<12;m+=1){h.fillStyle=col;h.fillText(m+1,45+m*45,292)}
document.querySelectorAll('[data-x]').forEach(e=>e.textContent=xt(e.dataset.x));$('tx').textContent=tour?xt('e'+tour):'';
save('lang',lang);save('theme',document.documentElement.dataset.theme)}
const base=draw;draw=function(){base();extras()};
function goto(f,l){lat=Math.max(-90,Math.min(90,f));lon=wrap(l);cLon=lon;draw()}
$('city').onchange=e=>{const c=CITIES[e.target.value];goto(c[1],c[2])};
$('go').onclick=()=>{if($('la').value!==''&&$('lo').value!=='')goto(+$('la').value,+$('lo').value)};
$('geo').onclick=()=>navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>goto(p.coords.latitude,p.coords.longitude));
$('share').onclick=()=>{location.hash='t='+new Date(t).toISOString()+'&lat='+lat.toFixed(2)+'&lon='+lon.toFixed(2);navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>$('share').textContent=xt('copied'))};
document.querySelectorAll('[data-tour]').forEach(b=>b.onclick=()=>{tour=+b.dataset.tour;playing=0;const[n,ev]=[['Tromsø',90],['Tromsø',270],['Quito',0],['Mieres',90]][tour-1],C=CITIES[idx(n)];set(event(ev,new Date(t).getUTCFullYear()));goto(C[1],C[2]);labels()});
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
$('soft').onchange=$('lights').onchange=()=>draw();
if(X[load('lang')]){lang=load('lang');$('lang').value=lang}if(load('theme'))document.documentElement.dataset.theme=load('theme');
const qs=new URLSearchParams(location.hash.slice(1));
if(qs.has('t')&&Date.parse(qs.get('t'))){t=Date.parse(qs.get('t'));live=0;lat=+qs.get('lat')||0;lon=+qs.get('lon')||0}
$('city').value=idx('Mieres');labels();
