/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* Posición y hora local de quien visita. Nada se envía: todo se calcula en el navegador. */
const ME={es:{you:'Tu posición',local:'Tu hora local',ask:'Buscando tu posición…',approx:'Posición aproximada por tu zona horaria. Permite la ubicación para ajustarla.',ok:'Posición de tu navegador (no sale de tu equipo).'},
fr:{you:'Votre position',local:'Votre heure locale',ask:'Recherche de votre position…',approx:'Position approximative selon votre fuseau. Autorisez la localisation pour l’ajuster.',ok:'Position fournie par votre navigateur (elle reste sur votre appareil).'},
en:{you:'Your location',local:'Your local time',ask:'Finding your location…',approx:'Approximate position from your time zone. Allow location to refine it.',ok:'Position from your browser (it stays on your device).'}};
(function(){
  const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
  let mine=null,state='ask';
  document.querySelector('main').insertAdjacentHTML('afterbegin','<div class="clock"><canvas id="dial" width="220" height="220" aria-hidden="true"></canvas><div><div id="me-label"></div><div id="me-time"></div><div id="me-date"></div><small id="me-note"></small></div></div>');
  function tick(){
    const L=ME[lang],now=new Date();
    $('me-label').textContent=L.local+' · '+tz+' ('+offsetName(now.getTime(),tz)+')';
    $('me-time').textContent=now.toLocaleTimeString(lang,{hourCycle:'h23'});
    $('me-date').textContent=now.toLocaleDateString(lang,{dateStyle:'full'});
    $('me-note').textContent=L[state];
    /* esfera de 24 h: mediodía arriba; en claro, las horas de luz de tu lugar */
    const g=$('dial').getContext('2d'),p=mine||[lat,lon],S=sun(now.getTime()),len=daylen(p[0],S.dec);
    const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
    const utcNoon=Math.floor(now.getTime()/864e5)*864e5+(12-p[1]/15-S.eot/60)*36e5;
    const noon=(((utcNoon-midnight)/36e5)%24+24)%24,ang=h=>(h-12)/24*2*Math.PI-Math.PI/2;
    const wedge=(a,b,col)=>{g.beginPath();g.moveTo(110,110);g.arc(110,110,88,a,b);g.fillStyle=col;g.fill()};
    g.clearRect(0,0,220,220);wedge(0,2*Math.PI,'#17324f');
    if(len>0)wedge(ang(noon-len/2),ang(noon+len/2),'#ffc857');
    g.fillStyle='#8899aa';g.font='12px sans-serif';g.textAlign='center';
    for(let h=0;h<24;h+=3)g.fillText(h,110+100*Math.cos(ang(h)),114+100*Math.sin(ang(h)));
    const a=ang(now.getHours()+now.getMinutes()/60);
    g.strokeStyle='#ff2d55';g.lineWidth=4;g.beginPath();g.moveTo(110,110);g.lineTo(110+82*Math.cos(a),110+82*Math.sin(a));g.stroke();
  }
  const baseZone=zoneFor;
  zoneFor=function(c,la,lo){
    if(mine&&Math.abs(la-mine[0])<.006&&Math.abs(lo-mine[1])<.006)return{city:ME[lang].you,zone:tz};
    return baseZone(c,la,lo);
  };
  function place(la,lo,how){mine=[la,lo];state=how;t=Date.now();live=1;goto(la,lo);tick()}
  function locate(){
    const same=CITIES.map((c,i)=>i).filter(i=>ZONES[CITIES[i][0]]===tz);
    const best=same.find(i=>CITIES[i][0]==='Madrid')??same[0];
    if(best!==undefined){$('city').value=best;place(CITIES[best][1],CITIES[best][2],'approx')}
    else place(0,wrap(-new Date().getTimezoneOffset()/4),'approx');
    if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>place(p.coords.latitude,p.coords.longitude,'ok'),()=>{},{timeout:10000});
  }
  const previous=draw;
  draw=function(){
    previous();
    $('clock').textContent=new Date(t).toLocaleString(lang,{dateStyle:'long',timeStyle:'short'})+' ('+offsetName(t,tz)+') · '+new Date(t).toISOString().slice(11,16)+' UTC';
    tick();
  };
  setInterval(tick,1000);
  if(location.hash.includes('t='))draw();else locate();
})();
