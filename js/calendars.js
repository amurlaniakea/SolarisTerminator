/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* Cuentas de días: Tzolk’in y Haab’ (correlación GMT 584283) y la cuenta moderna de 13 lunas */
const SIGNS=['Imix','Ik’','Ak’bal','K’an','Chikchan','Kimi','Manik’','Lamat','Muluk','Ok','Chuwen','Eb','Ben','Ix','Men','Kib','Kaban','Etz’nab','Kawak','Ajaw'];
const HAAB=['Pop','Wo','Sip','Sotz’','Sek','Xul','Yaxk’in','Mol','Ch’en','Yax','Sak’','Keh','Mak','K’ank’in','Muwan','Pax','K’ayab','Kumk’u','Wayeb'];
function maya(y,m,d){
  const n=Date.UTC(y,m,d)/864e5+2440588-584283,h=(n+348)%365;
  return{tzolkin:((n+3)%13+1)+' '+SIGNS[(n+19)%20],number:(n+3)%13+1,sign:(n+19)%20,haab:(h%20)+' '+HAAB[Math.floor(h/20)],
    long:[Math.floor(n/144000),Math.floor(n/7200)%20,Math.floor(n/360)%20,Math.floor(n/20)%18,n%20].join('.')};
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
if(typeof module!=='undefined')module.exports={maya,thirteenMoons};
if(typeof document!=='undefined')(function(){
const C={es:{calendar:'Calendarios',game:'Juego',
intro:'El Tzolk’in es la cuenta sagrada maya de 260 días: combina 13 números con 20 signos, y todavía la usan comunidades mayas. No es un calendario de 13 lunas de 28 días: esa cuenta la propuso José Argüelles a finales del siglo XX. Y la Luna real tarda unos 29,53 días en repetir sus fases, no 28.',
long:'Cuenta Larga',real:'Luna real: día',moons:'13 lunas (moderna)',moon:'Luna',day:'día',out:'Día fuera del tiempo',none:'29 de febrero: no se cuenta',q:'¿Ahora mismo es de día o de noche en',yes:'De día',no:'De noche',ok:'¡Acertaste!',ko:'Fallaste.',score:'Aciertos',there:'Allí son las'},
fr:{calendar:'Calendriers',game:'Jeu',
intro:'Le Tzolk’in est le compte sacré maya de 260 jours : 13 nombres combinés à 20 signes, encore utilisé par des communautés mayas. Ce n’est pas un calendrier de 13 lunes de 28 jours : ce compte a été proposé par José Argüelles à la fin du XXe siècle. Et la vraie Lune met environ 29,53 jours à répéter ses phases.',
long:'Compte long',real:'Lune réelle : jour',moons:'13 lunes (moderne)',moon:'Lune',day:'jour',out:'Jour hors du temps',none:'29 février : non compté',q:'En ce moment, fait-il jour ou nuit à',yes:'Jour',no:'Nuit',ok:'Bravo !',ko:'Raté.',score:'Réussites',there:'Il y est'},
en:{calendar:'Calendars',game:'Game',
intro:'The Tzolk’in is the sacred Maya count of 260 days: 13 numbers combined with 20 day signs, still kept by Maya communities. It is not a calendar of 13 moons of 28 days: that count was proposed by José Argüelles in the late 20th century. And the real Moon takes about 29.53 days to repeat its phases, not 28.',
long:'Long Count',real:'Real Moon: day',moons:'13 moons (modern)',moon:'Moon',day:'day',out:'Day out of time',none:'29 February: not counted',q:'Right now, is it day or night in',yes:'Day',no:'Night',ok:'Correct!',ko:'Wrong.',score:'Score',there:'Local time there:'}};
Object.assign(PL.es,{calendar:C.es.calendar,game:C.es.game});Object.assign(PL.fr,{calendar:C.fr.calendar,game:C.fr.game});Object.assign(PL.en,{calendar:C.en.calendar,game:C.en.game});
document.querySelector('.cols').insertAdjacentHTML('beforeend','<section class="wide" id="s-cal"><h2 id="cal-h"></h2><p id="cal-intro"></p><div id="cal-big"></div><dl id="cal-dl"></dl><p><a href="https://maya.nmai.si.edu/calendar">Smithsonian NMAI: Maya calendar</a></p></section>'+
'<section class="wide" id="s-game"><h2 id="g-h"></h2><p id="g-q"></p><div class="row"><button id="g-day"></button><button id="g-night"></button></div><p id="g-r" aria-live="polite"></p></section>');
let target=0,hits=0,total=0,result='';
const next=()=>{target=Math.floor(Math.random()*CITIES.length)};
function paint(){
  const L=C[lang],d=new Date(t),M=maya(d.getFullYear(),d.getMonth(),d.getDate()),T=thirteenMoons(d.getFullYear(),d.getMonth(),d.getDate());
  const age=(((t-Date.UTC(2000,0,6,18,14))/864e5%29.530589)+29.530589)%29.530589;
  $('cal-h').textContent=L.calendar;$('cal-intro').textContent=L.intro;$('cal-big').textContent=M.tzolkin;
  $('cal-dl').innerHTML=[['Haab’',M.haab],[L.long,M.long],[L.real,Math.floor(age)+1+' / 29,5'],[L.moons,!T?L.none:T.out?L.out:L.moon+' '+T.moon+', '+L.day+' '+T.day]].map(r=>'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>').join('');
  $('g-h').textContent=L.game;$('g-q').textContent=L.q+' '+CITIES[target][0]+'?';$('g-day').textContent=L.yes;$('g-night').textContent=L.no;$('g-r').textContent=result;
}
function answer(isDay){
  const[n,f,l]=CITIES[target],now=Date.now(),S=sun(now),L=C[lang];
  const right=(altaz(f,S.dec,l-S.lon)[0]>-.833)===isDay;total++;if(right)hits++;
  result=(right?L.ok:L.ko)+' '+n+(ZONES[n]?': '+L.there+' '+localTime(now,ZONES[n],lang):'')+'. '+L.score+': '+hits+'/'+total;
  next();paint();
}
$('g-day').onclick=()=>answer(true);$('g-night').onclick=()=>answer(false);
const previous=draw;draw=function(){previous();paint()};
next();
})();
