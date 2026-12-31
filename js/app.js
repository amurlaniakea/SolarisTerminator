/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
const K=['title','theme','now','hour','day','mar','jun','sep','dec','place','hint','chart','h1','p1','h2','p2','h3','p3','h4','play','pause','globe','flat','pos','solar','zone','len','rise','elev','state','d','c','n','a','night','pd','pn','sub','eot'];
const T={es:'El día, la noche y el terminador|Tema claro/oscuro|Ahora|Hora (UTC)|Día del año|Equinoccio de marzo|Solsticio de junio|Equinoccio de septiembre|Solsticio de diciembre|Tu punto en la Tierra|Toca el mapa para elegir un lugar.|Horas de luz según la latitud|El terminador|Es la frontera entre día y noche. El eje terrestre está inclinado unos 23,44°, así que la línea se inclina según la época: en los equinoccios pasa casi por los polos y en los solsticios se aleja de ellos al máximo.|Husos horarios|La Tierra gira 15° por hora. El huso nominal sale de la longitud; el huso legal lo decide cada país y puede diferir, además del horario de verano.|Crepúsculos|Civil: Sol entre el horizonte y −6°. Náutico: de −6° a −12°. Astronómico: de −12° a −18°. Por debajo es noche cerrada.|Fuentes|Reproducir|Pausa|Ver globo|Ver mapa|Posición|Hora solar|Huso nominal|Duración del día|Salida y puesta (UTC)|Altura del Sol|Ahora es|de día|crepúsculo civil|crepúsculo náutico|crepúsculo astronómico|noche|Sol de medianoche|Noche polar|Punto subsolar|Ecuación del tiempo',
fr:'Le jour, la nuit et le terminateur|Thème clair/sombre|Maintenant|Heure (UTC)|Jour de l’année|Équinoxe de mars|Solstice de juin|Équinoxe de septembre|Solstice de décembre|Votre point sur la Terre|Touchez la carte pour choisir un lieu.|Durée du jour selon la latitude|Le terminateur|C’est la limite entre le jour et la nuit. L’axe terrestre est incliné d’environ 23,44° : la ligne change donc d’inclinaison avec les saisons, passe près des pôles aux équinoxes et s’en écarte le plus aux solstices.|Fuseaux horaires|La Terre tourne de 15° par heure. Le fuseau nominal vient de la longitude ; l’heure légale dépend de chaque pays et peut différer, avec aussi l’heure d’été.|Crépuscules|Civil : Soleil entre l’horizon et −6°. Nautique : de −6° à −12°. Astronomique : de −12° à −18°. En dessous, c’est la nuit noire.|Sources|Lecture|Pause|Voir le globe|Voir la carte|Position|Heure solaire|Fuseau nominal|Durée du jour|Lever et coucher (UTC)|Hauteur du Soleil|Maintenant|jour|crépuscule civil|crépuscule nautique|crépuscule astronomique|nuit|Soleil de minuit|Nuit polaire|Point subsolaire|Équation du temps',
en:'Day, night and the terminator|Light/dark theme|Now|Time (UTC)|Day of year|March equinox|June solstice|September equinox|December solstice|Your point on Earth|Tap the map to pick a place.|Daylight hours by latitude|The terminator|It is the boundary between day and night. Earth’s axis is tilted about 23.44°, so the line tilts with the seasons: it runs near the poles at the equinoxes and farthest from them at the solstices.|Time zones|Earth turns 15° per hour. The nominal zone follows longitude; legal time is set by each country and may differ, including daylight saving.|Twilight|Civil: Sun between the horizon and −6°. Nautical: −6° to −12°. Astronomical: −12° to −18°. Below that it is full night.|Sources|Play|Pause|Show globe|Show map|Position|Solar time|Nominal zone|Day length|Sunrise and sunset (UTC)|Sun elevation|It is now|daytime|civil twilight|nautical twilight|astronomical twilight|night|Midnight sun|Polar night|Subsolar point|Equation of time'};
const $=i=>document.getElementById(i);
let lang='es',t=Date.now(),live=1,playing=0,globe=0,lat=43.25,lon=-5.77,cLon=0,cLat=25;
const tx=k=>T[lang].split('|')[K.indexOf(k)];
/* textura de tierra equirrectangular */
const tex=document.createElement('canvas');tex.width=720;tex.height=360;const q=tex.getContext('2d');
q.fillStyle='#1d5f8f';q.fillRect(0,0,720,360);q.fillStyle='#6f9e62';q.beginPath();
for(const r of LAND){r.forEach((p,i)=>q[i?'lineTo':'moveTo']((p[0]+180)*2,(90-p[1])*2));q.closePath()}q.fill('evenodd');q.strokeStyle='#d9efc0';q.lineWidth=.6;q.stroke();
q.strokeStyle='#ffffff30';for(let x=0;x<=720;x+=30){q.beginPath();q.moveTo(x,0);q.lineTo(x,360);q.stroke()}for(let y=0;y<=360;y+=60){q.beginPath();q.moveTo(0,y);q.lineTo(720,y);q.stroke()}
const TX=q.getImageData(0,0,720,360).data;
const cv=$('map'),c=cv.getContext('2d');
function inv(x,y){if(!globe)return[90-y/cv.height*180,x/cv.width*360-180];
const r=cv.width/2,X=(x-r)/r,Y=(r-y)/r,z2=1-X*X-Y*Y;if(z2<0)return null;const z=Math.sqrt(z2),s=Math.sin(cLat*R),k=Math.cos(cLat*R);
return[Math.asin(Y*k+z*s)/R,wrap(cLon+Math.atan2(X,z*k-Y*s)/R)]}
function fwd(f,l){const d=(l-cLon)*R;f*=R;const s=Math.sin(cLat*R),k=Math.cos(cLat*R);
if(!globe)return[(l+180)/360*cv.width,(90-f/R)/180*cv.height];
if(s*Math.sin(f)+k*Math.cos(f)*Math.cos(d)<0)return null;const r=cv.width/2;return[r+r*Math.cos(f)*Math.sin(d),r-r*(k*Math.sin(f)-s*Math.cos(f)*Math.cos(d))]}
function draw(){const S=sun(t),W=globe?520:720,H=globe?520:360;if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
const im=c.createImageData(W,H),sd=Math.sin(S.dec*R),cd=Math.cos(S.dec*R);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=inv(x+.5,y+.5);if(!p)continue;const [f,l]=p;
const e=Math.asin(Math.sin(f*R)*sd+Math.cos(f*R)*cd*Math.cos((l-S.lon)*R))/R;
const k=$('soft')&&$('soft').checked?Math.max(.42,Math.min(1,1+(e+.833)/23)):e>-.833?1:e>-6?.7:e>-12?.52:e>-18?.38:.26,i=(Math.min(359,(90-f)*2|0)*720+Math.min(719,(l+180)*2|0))*4,o=(y*W+x)*4,glow=e<=-.833&&e>-6?45:0;
im.data[o]=TX[i]*k+glow;im.data[o+1]=TX[i+1]*k+glow*.4;im.data[o+2]=TX[i+2]*k+(1-k)*18;im.data[o+3]=255}
c.putImageData(im,0,0);
for(const[f,l,col,rad]of[[S.dec,S.lon,'#ffc857',10],[lat,lon,'#fff',5]]){const p=fwd(f,l);if(!p)continue;c.beginPath();c.arc(p[0],p[1],rad,0,7);c.fillStyle=col;c.fill();c.strokeStyle='#000';c.stroke()}
info(S);chart(S);
const d=new Date(t);$('clock').textContent=d.toLocaleString(lang,{timeZone:'UTC',dateStyle:'long',timeStyle:'short'})+' UTC';
$('hr').value=d.getUTCHours()*60+d.getUTCMinutes();$('dy').value=Math.floor((t-Date.UTC(d.getUTCFullYear(),0,1))/864e5);$('date').value=d.toISOString().slice(0,10)}
const hm=h=>{const m=Math.round(((h%24)+24)%24*60)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function info(S){const d=new Date(t),u=d.getUTCHours()+d.getUTCMinutes()/60,len=daylen(lat,S.dec),noon=12-lon/15-S.eot/60,z=Math.round(lon/15);
const e=Math.asin(Math.sin(lat*R)*Math.sin(S.dec*R)+Math.cos(lat*R)*Math.cos(S.dec*R)*Math.cos((lon-S.lon)*R))/R;
const st=e>-.833?'d':e>-6?'c':e>-12?'n':e>-18?'a':'night';
const rows=[['pos',lat.toFixed(2)+'°, '+lon.toFixed(2)+'°'],['state',tx(st)],['elev',e.toFixed(1)+'°'],['solar',hm(u+lon/15+S.eot/60)],['zone','UTC'+(z<0?'':'+')+z],['len',len==24?tx('pd'):len==0?tx('pn'):hm(len)+' h'],['rise',len>0&&len<24?hm(noon-len/2)+' / '+hm(noon+len/2):'–'],['sub',S.dec.toFixed(2)+'°, '+S.lon.toFixed(1)+'°'],['eot',S.eot.toFixed(1)+' min']];
$('info').innerHTML=rows.map(r=>'<dt>'+tx(r[0])+'</dt><dd>'+r[1]+'</dd>').join('')}
function chart(S){const h=$('ch').getContext('2d'),col=getComputedStyle(document.documentElement);h.clearRect(0,0,600,320);
const X=f=>40+(f+90)/180*540,Y=v=>290-v/24*270;h.font='13px sans-serif';h.strokeStyle=col.getPropertyValue('--line');h.fillStyle=col.getPropertyValue('--mut');
for(let v=0;v<=24;v+=6){h.beginPath();h.moveTo(40,Y(v));h.lineTo(580,Y(v));h.stroke();h.fillText(v+' h',5,Y(v)+4)}for(let f=-90;f<=90;f+=30)h.fillText(f+'°',X(f)-10,310);
h.strokeStyle=col.getPropertyValue('--sun');h.lineWidth=3;h.beginPath();for(let f=-89.9;f<=90;f+=.5)h.lineTo(X(f),Y(daylen(f,S.dec)));h.stroke();h.lineWidth=1;h.beginPath();h.arc(X(lat),Y(daylen(lat,S.dec)),6,0,7);h.fill()}
function labels(){document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(e=>e.textContent=tx(e.dataset.i));$('play').textContent=tx(playing?'pause':'play');$('view').textContent=tx(globe?'flat':'globe');draw()}
const set=x=>{t=Math.max(Date.UTC(1950,0,1),Math.min(Date.UTC(2050,11,31),x));live=0;draw()};
$('lang').onchange=e=>{lang=e.target.value;labels()};$('theme').onclick=()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme=='dark'?'light':'dark';draw()};
$('view').onclick=()=>{globe^=1;cLon=lon;cv.className=globe?'g':'';labels()};$('now').onclick=()=>{t=Date.now();live=1;playing=0;labels()};$('play').onclick=()=>{playing^=1;live=0;labels()};
$('hr').oninput=e=>set(Math.floor(t/864e5)*864e5+e.target.value*6e4);
$('dy').oninput=e=>set(Date.UTC(new Date(t).getUTCFullYear(),0,1)+e.target.value*864e5+(t%864e5+864e5)%864e5);
$('date').onchange=e=>{if(e.target.value)set(Date.parse(e.target.value)+(t%864e5+864e5)%864e5)};
document.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{playing=0;set(event(+b.dataset.ev,new Date(t).getUTCFullYear()));labels()});
let drag;const at=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*cv.width/b.width,(e.clientY-b.top)*cv.height/b.height]};
cv.onpointerdown=e=>{drag={p:at(e),lo:cLon,la:cLat,m:0};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag||!globe)return;const p=at(e),dx=p[0]-drag.p[0],dy=p[1]-drag.p[1];if(Math.abs(dx)+Math.abs(dy)>5)drag.m=1;cLon=wrap(drag.lo-dx*.35);cLat=Math.max(-85,Math.min(85,drag.la+dy*.35));draw()};
cv.onpointerup=e=>{if(drag&&!drag.m){const p=inv(...at(e));if(p){[lat,lon]=p;draw()}}drag=null};
let last=Date.now();setInterval(()=>{const n=Date.now(),dt=n-last;last=n;if(playing)set(t+dt*$('spd').value);else if(live&&n%30000<200){t=n;draw()}},150);
labels();
