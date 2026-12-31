/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* Sincronario de 13 lunas (Dreamspell, J. Argüelles). No es la cuenta tradicional maya.
   Referencia: 26-07-1987 = Kin 34. El 29 de febrero no se cuenta. */
const PORTALS=[1,20,22,39,43,50,51,58,64,69,72,77,85,88,93,96,106,107,108,109,110,111,112,113,114,115,146,147,148,149,150,151,152,153,154,155,165,168,173,176,184,189,192,197,203,210,211,218,222,239,241,260];
function kinOf(y,m,d){
  if(m===1&&d===29)return null;
  const day=Date.UTC(y,m,d)/864e5;
  const leaps=x=>{const Y=new Date(x*864e5).getUTCFullYear(),past=Date.UTC(Y,1,29),n=v=>Math.floor(v/4)-Math.floor(v/100)+Math.floor(v/400);
    return n(Y-1)+(new Date(past).getUTCMonth()===1&&x*864e5>=past?1:0)};
  const ref=Date.UTC(1987,6,26)/864e5,n=(day-leaps(day))-(ref-leaps(ref));
  return(((33+n)%260)+260)%260+1;
}
/* 13 lunas de 28 días desde el 26 de julio (propuesta de J. Argüelles, no maya) */
function thirteenMoons(y,m,d){
  if(m===1&&d===29)return null;
  const today=Date.UTC(y,m,d),start=today>=Date.UTC(y,6,26)?y:y-1;
  let n=(today-Date.UTC(start,6,26))/864e5;
  const leap=Date.UTC(start+1,1,29);
  if(new Date(leap).getUTCMonth()===1&&today>leap)n--;
  return n===364?{out:true}:{moon:Math.floor(n/28)+1,day:n%28+1};
}
if(typeof module!=='undefined')module.exports={kinOf,thirteenMoons,PORTALS};
if(typeof document!=='undefined')(function(){
const C={es:{calendar:'Sincronario',game:'Juego',
intro:'El sincronario de 13 lunas de 28 días y su Tzolkin de 260 kines, según la propuesta de José Argüelles (Dreamspell). Es una versión moderna, distinta de la cuenta que conservan las comunidades mayas. Toca una casilla para ver su kin.',
seals:'Dragón|Viento|Noche|Semilla|Serpiente|Enlazador de Mundos|Mano|Estrella|Luna|Perro|Mono|Humano|Caminante del Cielo|Mago|Águila|Guerrero|Tierra|Espejo|Tormenta|Sol',tones:'Magnético|Lunar|Eléctrico|Autoexistente|Entonado|Rítmico|Resonante|Galáctico|Solar|Planetario|Espectral|Cristal|Cósmico',colors:'Rojo|Blanco|Azul|Amarillo',tone:'Tono',seal:'Sello',portal:'Portal de activación galáctica',today:'Hoy',
real:'Luna real: día',moons:'13 lunas (moderna)',moon:'Luna',day:'día',out:'Día fuera del tiempo',none:'29 de febrero: no se cuenta',q:'¿Ahora mismo es de día o de noche en',yes:'De día',no:'De noche',ok:'¡Acertaste!',ko:'Fallaste.',score:'Aciertos',there:'Allí son las'},
fr:{calendar:'Synchronaire',game:'Jeu',
intro:'Le synchronaire de 13 lunes de 28 jours et son Tzolkin de 260 kins, selon la proposition de José Argüelles (Dreamspell). C’est une version moderne, distincte du compte conservé par les communautés mayas. Touchez une case pour voir son kin.',
seals:'Dragon|Vent|Nuit|Graine|Serpent|Enlaceur des Mondes|Main|Étoile|Lune|Chien|Singe|Humain|Marcheur du Ciel|Magicien|Aigle|Guerrier|Terre|Miroir|Tempête|Soleil',tones:'Magnétique|Lunaire|Électrique|Auto-existant|Harmonique|Rythmique|Résonant|Galactique|Solaire|Planétaire|Spectral|Cristal|Cosmique',colors:'rouge|blanc|bleu|jaune',tone:'Ton',seal:'Sceau',portal:'Portail d’activation galactique',today:'Aujourd’hui',
real:'Lune réelle : jour',moons:'13 lunes (moderne)',moon:'Lune',day:'jour',out:'Jour hors du temps',none:'29 février : non compté',q:'En ce moment, fait-il jour ou nuit à',yes:'Jour',no:'Nuit',ok:'Bravo !',ko:'Raté.',score:'Réussites',there:'Il y est'},
en:{calendar:'Synchronometer',game:'Game',
intro:'The 13 Moon, 28-day synchronometer and its 260-kin Tzolkin, as proposed by José Argüelles (Dreamspell). It is a modern version, distinct from the count kept by Maya communities. Tap a cell to see its kin.',
seals:'Dragon|Wind|Night|Seed|Serpent|Worldbridger|Hand|Star|Moon|Dog|Monkey|Human|Skywalker|Wizard|Eagle|Warrior|Earth|Mirror|Storm|Sun',tones:'Magnetic|Lunar|Electric|Self-Existing|Overtone|Rhythmic|Resonant|Galactic|Solar|Planetary|Spectral|Crystal|Cosmic',colors:'Red|White|Blue|Yellow',tone:'Tone',seal:'Seal',portal:'Galactic activation portal',today:'Today',
real:'Real Moon: day',moons:'13 moons (modern)',moon:'Moon',day:'day',out:'Day out of time',none:'29 February: not counted',q:'Right now, is it day or night in',yes:'Day',no:'Night',ok:'Correct!',ko:'Wrong.',score:'Score',there:'Local time there:'}};
Object.assign(PL.es,{calendar:C.es.calendar,game:C.es.game});Object.assign(PL.fr,{calendar:C.fr.calendar,game:C.fr.game});Object.assign(PL.en,{calendar:C.en.calendar,game:C.en.game});
document.querySelector('.cols').insertAdjacentHTML('beforeend','<section class="wide" id="s-cal"><h2 id="cal-h"></h2><p id="cal-intro"></p><div id="cal-big"></div><dl id="cal-dl"></dl><p id="cal-pick" aria-live="polite"></p><div class="scroll"><div id="tzolkin"></div></div></section>'+
'<section class="wide" id="s-game"><h2 id="g-h"></h2><p id="g-q"></p><div class="row"><button id="g-day"></button><button id="g-night"></button></div><p id="g-r" aria-live="polite"></p></section>');
let target=0,hits=0,total=0,result='';
let selected=null,key='';
const HUE=['#d9434e','#e8e8e8','#3f7fd6','#f0c23b'];
function name(k){
  const L=C[lang],seal=(k-1)%20,tone=(k-1)%13;
  return'Kin '+k+' · '+L.seals.split('|')[seal]+' '+L.tones.split('|')[tone]+' '+L.colors.split('|')[seal%4]+' · '+L.tone+' '+(tone+1)+', '+L.seal+' '+(seal+1)+(PORTALS.includes(k)?' · '+L.portal:'');
}
/* Matriz 20 sellos × 13 columnas: los kines se leen de arriba abajo */
function matrix(today){
  const id=[lang,today,selected].join();if(id===key)return;key=id;
  const seals=C[lang].seals.split('|');
  let html=seals.map((n,i)=>'<span style="grid-column:1;grid-row:'+(i+1)+';border-left:6px solid '+HUE[i%4]+'">'+n+'</span>').join('');
  for(let k=1;k<=260;k++){
    const cls=(PORTALS.includes(k)?'portal ':'')+(k===today?'today ':'')+(k===selected?'picked':'');
    html+='<button data-kin="'+k+'" class="'+cls+'" title="'+name(k)+'" style="grid-column:'+(Math.floor((k-1)/20)+2)+';grid-row:'+((k-1)%20+1)+'">'+((k-1)%13+1)+'</button>';
  }
  $('tzolkin').innerHTML=html;
}
const next=()=>{target=Math.floor(Math.random()*CITIES.length)};
function paint(){
  const L=C[lang],d=new Date(t),ymd=[d.getFullYear(),d.getMonth(),d.getDate()],K=kinOf(...ymd),T=thirteenMoons(...ymd);
  const age=(((t-Date.UTC(2000,0,6,18,14))/864e5%29.530589)+29.530589)%29.530589;
  $('cal-h').textContent=L.calendar;$('cal-intro').textContent=L.intro;
  $('cal-big').textContent=K?L.today+': '+name(K):L.none;
  $('cal-dl').innerHTML=[[L.moons,!T?L.none:T.out?L.out:L.moon+' '+T.moon+' ('+L.tones.split('|')[T.moon-1]+'), '+L.day+' '+T.day],[L.real,Math.floor(age)+1+' / 29,5']].map(r=>'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>').join('');
  $('cal-pick').textContent=selected?name(selected):'';
  matrix(K);
  $('g-h').textContent=L.game;$('g-q').textContent=L.q+' '+CITIES[target][0]+'?';$('g-day').textContent=L.yes;$('g-night').textContent=L.no;$('g-r').textContent=result;
}
function answer(isDay){
  const[n,f,l]=CITIES[target],now=Date.now(),S=sun(now),L=C[lang];
  const right=(altaz(f,S.dec,l-S.lon)[0]>-.833)===isDay;total++;if(right)hits++;
  result=(right?L.ok:L.ko)+' '+n+(ZONES[n]?': '+L.there+' '+localTime(now,ZONES[n],lang):'')+'. '+L.score+': '+hits+'/'+total;
  next();paint();
}
$('tzolkin').onclick=e=>{if(e.target.dataset.kin){selected=+e.target.dataset.kin;paint()}};
$('g-day').onclick=()=>answer(true);$('g-night').onclick=()=>answer(false);
const previous=draw;draw=function(){previous();paint()};
next();
})();
