/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* Mareas interactivas: marea de equilibrio (idealizada). Ángulos en radianes, Sol a la izquierda. */
const SUN_ANGLE=Math.PI,SUN_RATIO=.46;
function tideHeight(point,moon,withSun){
  return Math.cos(2*(point-moon))+(withSun?SUN_RATIO*Math.cos(2*(point-SUN_ANGLE)):0);
}
if(typeof module!=='undefined')module.exports={tideHeight,SUN_ANGLE};
if(typeof document!=='undefined')(function(){
const TX={
es:{steps:['<b>La Luna tira de toda la Tierra</b>, pero más fuerte de lo que tiene cerca: la cara próxima, algo menos el centro y aún menos la cara opuesta.','<b>Lo que hace la marea es la diferencia.</b> Si restas lo que tira del centro, queda un estirón: hacia la Luna en un lado y en sentido contrario en el otro. Por eso hay <b>dos</b> abultamientos.','<b>El agua no se levanta a pulso.</b> La fuerza es diminuta, pero empuja de lado sobre océanos enormes, y el agua fluye y se acumula bajo la Luna y en el punto opuesto.','<b>La roca también se deforma</b> (decenas de centímetros), pero es rígida y responde como un bloque elástico. El agua puede fluir, y lo que vemos es su movimiento respecto al suelo.','<b>La Tierra gira</b> bajo los dos bultos: tu costa pasa por dos pleamares y dos bajamares en unas 24 h 50 min, porque la Luna también avanza.'],
model:'Modelo idealizado y muy exagerado. En el mar real, continentes y fondos hacen que la marea viaje como una onda: hay costas con varios metros de diferencia y otras con casi nada.',try:'Arrastra la Luna. Ponla alineada con el Sol (mareas vivas) y en ángulo recto (mareas muertas).',none:'Sin flechas',grav:'1. Tirón de la Luna',tidal:'2. Restando el del centro',sun:'Incluir el Sol',play:'Girar la Tierra',stop:'Parar',date:'Luna de la fecha',moon:'Posición de la Luna',hour:'Giro de la Tierra (tu hora solar)',you:'Tú',graph:'Altura del mar en tu punto a lo largo de 24 h',spring:'Mareas vivas',neap:'Mareas muertas',mid:'Mareas intermedias'},
fr:{steps:['<b>La Lune attire toute la Terre</b>, mais plus fort ce qui est proche : la face voisine, un peu moins le centre, encore moins la face opposée.','<b>C’est la différence qui crée la marée.</b> En retirant l’attraction du centre, il reste un étirement : vers la Lune d’un côté, à l’opposé de l’autre. D’où <b>deux</b> bourrelets.','<b>L’eau n’est pas soulevée à la verticale.</b> La force est minuscule, mais elle pousse latéralement sur d’immenses océans : l’eau s’écoule et s’accumule sous la Lune et à l’opposé.','<b>La roche se déforme aussi</b> (quelques dizaines de centimètres), mais elle est rigide et élastique. L’eau peut s’écouler : nous voyons son mouvement par rapport au sol.','<b>La Terre tourne</b> sous les deux bourrelets : deux pleines mers et deux basses mers en environ 24 h 50 min, car la Lune avance aussi.'],
model:'Modèle idéalisé et très exagéré. En réalité, continents et fonds font voyager la marée comme une onde : certaines côtes ont plusieurs mètres d’écart, d’autres presque rien.',try:'Faites glisser la Lune : alignée avec le Soleil (vives-eaux), puis à angle droit (mortes-eaux).',none:'Sans flèches',grav:'1. Attraction de la Lune',tidal:'2. Moins celle du centre',sun:'Inclure le Soleil',play:'Faire tourner',stop:'Arrêter',date:'Lune de la date',moon:'Position de la Lune',hour:'Rotation (votre heure solaire)',you:'Vous',graph:'Hauteur de la mer chez vous sur 24 h',spring:'Vives-eaux',neap:'Mortes-eaux',mid:'Marées intermédiaires'},
en:{steps:['<b>The Moon pulls on all of Earth</b>, but harder on what is closer: the near side, a bit less the center, even less the far side.','<b>The difference makes the tide.</b> Subtract the pull on the center and a stretch remains: toward the Moon on one side, away on the other. Hence <b>two</b> bulges.','<b>The water is not simply lifted.</b> The force is tiny, but it pushes sideways on huge oceans, so water flows and piles up under the Moon and on the opposite side.','<b>Rock deforms too</b> (tens of centimetres), but it is stiff and elastic. Water can flow, and what we see is its motion relative to the ground.','<b>Earth turns</b> under both bulges: your coast gets two high and two low tides in about 24 h 50 min, because the Moon moves on too.'],
model:'Idealized and greatly exaggerated. In the real ocean, continents and seabed make the tide travel as a wave: some coasts range over several metres, others barely at all.',try:'Drag the Moon: line it up with the Sun (spring tides), then at right angles (neap tides).',none:'No arrows',grav:'1. Moon’s pull',tidal:'2. Minus the center’s',sun:'Include the Sun',play:'Spin Earth',stop:'Stop',date:'Moon for the date',moon:'Moon position',hour:'Earth’s spin (your solar time)',you:'You',graph:'Sea height at your spot over 24 h',spring:'Spring tides',neap:'Neap tides',mid:'In between'}};
const cv=$('tdc'),g=cv.getContext('2d');cv.height=430;cv.style.touchAction='none';cv.style.cursor='grab';
cv.insertAdjacentHTML('beforebegin','<ol id="td-steps"></ol><p><b id="td-try"></b></p><div class="row"><select id="td-arrows"><option value="none"></option><option value="grav"></option><option value="tidal" selected></option></select><label><input type="checkbox" id="td-sun" checked> <span></span></label><button id="td-play"></button><button id="td-date"></button></div>');
cv.insertAdjacentHTML('afterend','<label><span id="td-ml"></span><input type="range" id="td-moon" min="0" max="359"></label><label><span id="td-hl"></span><input type="range" id="td-hour" min="0" max="24" step="0.1" value="12"></label><p id="td-model"></p>');
let manual=null,hour=12,timer=0,drag=false;
const moonAngle=()=>manual===null?SUN_ANGLE+tide(t).elong*RAD:manual;
const disc=(x,y,r,col)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill()};
function arrow(x,y,dx,dy,col){
  const a=Math.atan2(dy,dx);g.strokeStyle=col;g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);
  g.lineTo(x+dx-7*Math.cos(a-.5),y+dy-7*Math.sin(a-.5));g.moveTo(x+dx,y+dy);g.lineTo(x+dx-7*Math.cos(a+.5),y+dy-7*Math.sin(a+.5));g.stroke();
}
function paint(){
  const L=TX[lang],m=moonAngle(),withSun=$('td-sun').checked,mode=$('td-arrows').value;
  const at=(a,r)=>[300+r*Math.cos(a),160-r*Math.sin(a)],sea=a=>84+13*tideHeight(a,m,withSun);
  g.clearRect(0,0,600,430);
  g.beginPath();for(let i=0;i<=180;i++){const a=i/90*Math.PI;g.lineTo(...at(a,sea(a)))}g.fillStyle='#3d9be0aa';g.fill();
  disc(300,160,62,'#8a6f52');disc(300,160,34,'#b0613a');
  if(withSun){disc(34,160,26,'#ffc857')}
  disc(...at(m,128),15,'#d5dbe4');
  const u=Math.cos(m),v=-Math.sin(m);
  if(mode==='grav')for(const[k,len]of[[1,52],[0,36],[-1,24]])arrow(300+k*62*u,160+k*62*v,len*u,len*v,'#fff');
  if(mode==='tidal')for(let i=0;i<12;i++){
    const a=i*Math.PI/6,rel=a-m,x=2*Math.cos(rel),y=-Math.sin(rel);
    const dx=x*Math.cos(m)-y*Math.sin(m),dy=x*Math.sin(m)+y*Math.cos(m),p=at(a,62);
    arrow(p[0],p[1],13*dx,-13*dy,'#fff');
  }
  const me=SUN_ANGLE+hour/24*2*Math.PI,[px,py]=at(me,sea(me));
  disc(px,py,7,'#ff2d55');g.font='bold 13px sans-serif';g.fillStyle='#ff2d55';g.fillText(L.you,px+9,py-6);
  g.fillStyle='#8899aa';g.fillText(L.graph,40,302);
  const height=h=>tideHeight(SUN_ANGLE+h/24*2*Math.PI,m+(h-hour)/24*12.19*RAD,withSun);
  g.strokeStyle='#3d9be0';g.lineWidth=3;g.beginPath();for(let h=0;h<=24;h+=.25)g.lineTo(40+h*22,368-height(h)*34);g.stroke();
  disc(40+hour*22,368-height(hour)*34,6,'#ff2d55');
  g.fillStyle='#8899aa';for(let h=0;h<=24;h+=6)g.fillText(h+' h',32+h*22,428);
  const force=Math.abs(Math.cos(m-SUN_ANGLE));
  $('tides-i').textContent=!withSun?'':force>.85?L.spring:force<.35?L.neap:L.mid;
  $('td-moon').value=Math.round((((m-SUN_ANGLE)/RAD%360)+360)%360);$('td-hour').value=hour;
}
function texts(){
  const L=TX[lang];
  $('td-steps').innerHTML=L.steps.map(x=>'<li>'+x+'</li>').join('');
  $('td-try').textContent=L.try;$('td-model').textContent=L.model;
  [...$('td-arrows').options].forEach(o=>o.textContent=L[o.value]);
  $('td-sun').nextElementSibling.textContent=L.sun;$('td-play').textContent=timer?L.stop:L.play;
  $('td-date').textContent=L.date;$('td-ml').textContent=L.moon;$('td-hl').textContent=L.hour;
}
function point(e){
  const b=cv.getBoundingClientRect();
  manual=Math.atan2(160-(e.clientY-b.top)*430/b.height,(e.clientX-b.left)*600/b.width-300);paint();
}
cv.onpointerdown=e=>{drag=true;cv.setPointerCapture(e.pointerId);point(e)};
cv.onpointermove=e=>{if(drag)point(e)};
cv.onpointerup=cv.onpointercancel=()=>{drag=false};
$('td-moon').oninput=e=>{manual=SUN_ANGLE+e.target.value*RAD;paint()};
$('td-hour').oninput=e=>{hour=+e.target.value;paint()};
$('td-arrows').onchange=$('td-sun').onchange=paint;
$('td-date').onclick=()=>{manual=null;paint()};
$('td-play').onclick=()=>{
  if(timer){clearInterval(timer);timer=0}else timer=setInterval(()=>{hour=(hour+.15)%24;paint()},60);
  texts();
};
const previous=draw;let shown='';
draw=function(){previous();if(shown!==lang){shown=lang;texts()}paint()};
})();
