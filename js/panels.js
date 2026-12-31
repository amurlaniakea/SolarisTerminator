/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* Paneles de mareas, Sirio y Venus, y marcador del lugar elegido */
const PL={es:{tides:'Mareas',sirius:'Sirio',venus:'Venus',
tp:'La Luna atrae más el lado de la Tierra que tiene cerca que el centro, y el centro más que el lado opuesto. Esa diferencia estira el océano en dos abultamientos, así que hay dos pleamares al día aproximadamente. El Sol hace lo mismo con algo menos de la mitad de fuerza. Alineados (luna nueva o llena) dan mareas vivas; en cuadratura, mareas muertas. En cada costa la altura y la hora reales dependen además de la forma del fondo y del litoral.',
sp:'Sirio es la estrella más brillante del cielo nocturno. Durante semanas se pierde en el resplandor del Sol; su orto helíaco es la primera mañana en que vuelve a verse antes del amanecer. En el antiguo Egipto anunciaba la crecida del Nilo. Las fechas son estimaciones (Sol 8° bajo el horizonte): la atmósfera puede moverlas varios días.',
vp:'Venus orbita por dentro de la Tierra, por eso nunca se aleja más de unos 47° del Sol: se ve al atardecer (lucero vespertino) o antes del amanecer (lucero del alba), y muestra fases. Su ciclo dura unos 584 días.',
spring:'mareas vivas',neap:'mareas muertas',mid:'intermedias',force:'Fuerza relativa',rise:'Sale',transit:'Culmina',set:'Se pone',hr:'Orto helíaco',hs:'Ocaso helíaco',chart:'Todo el año (hora solar media local; fondo oscuro = noche)',eve:'Lucero vespertino',morn:'Lucero del alba',elong:'Separación del Sol',lit:'Iluminado',dist:'Distancia (UA)',never:'no ocurre'},
fr:{tides:'Marées',sirius:'Sirius',venus:'Vénus',
tp:'La Lune attire davantage la face proche de la Terre que son centre, et le centre davantage que la face opposée. Cette différence étire l’océan en deux bourrelets : environ deux pleines mers par jour. Le Soleil agit de même avec un peu moins de la moitié de la force. Alignés (nouvelle ou pleine lune), ce sont les vives-eaux ; en quadrature, les mortes-eaux. Sur chaque côte, la hauteur et l’heure dépendent aussi du fond et du littoral.',
sp:'Sirius est l’étoile la plus brillante du ciel nocturne. Pendant des semaines elle se perd dans l’éclat du Soleil ; son lever héliaque est le premier matin où on la revoit avant l’aube. En Égypte ancienne il annonçait la crue du Nil. Les dates sont estimées (Soleil à 8° sous l’horizon) et peuvent varier de plusieurs jours.',
vp:'Vénus tourne à l’intérieur de l’orbite terrestre : elle ne s’écarte jamais de plus d’environ 47° du Soleil. On la voit le soir ou avant l’aube, et elle présente des phases. Son cycle dure environ 584 jours.',
spring:'vives-eaux',neap:'mortes-eaux',mid:'intermédiaires',force:'Force relative',rise:'Lever',transit:'Culmination',set:'Coucher',hr:'Lever héliaque',hs:'Coucher héliaque',chart:'Toute l’année (heure solaire moyenne locale ; fond sombre = nuit)',eve:'Étoile du soir',morn:'Étoile du matin',elong:'Écart au Soleil',lit:'Éclairé',dist:'Distance (UA)',never:'ne se produit pas'},
en:{tides:'Tides',sirius:'Sirius',venus:'Venus',
tp:'The Moon pulls the near side of Earth more than the center, and the center more than the far side. That difference stretches the ocean into two bulges, giving about two high tides a day. The Sun does the same with a bit less than half the strength. Aligned (new or full moon) they make spring tides; at right angles, neap tides. On each coast the real height and time also depend on the seabed and shoreline.',
sp:'Sirius is the brightest star in the night sky. For weeks it is lost in the Sun’s glare; its heliacal rising is the first morning it can be seen again before dawn. In ancient Egypt it heralded the Nile flood. Dates are estimates (Sun 8° below the horizon) and the atmosphere can shift them by several days.',
vp:'Venus orbits inside Earth’s orbit, so it never strays more than about 47° from the Sun: it shows in the evening or before dawn, and has phases. Its cycle lasts about 584 days.',
spring:'spring tides',neap:'neap tides',mid:'in between',force:'Relative force',rise:'Rises',transit:'Transits',set:'Sets',hr:'Heliacal rising',hs:'Heliacal setting',chart:'Whole year (local mean solar time; dark = night)',eve:'Evening star',morn:'Morning star',elong:'Angle from the Sun',lit:'Illuminated',dist:'Distance (AU)',never:'does not occur'}};
const cv6=id=>'<canvas id="'+id+'" width="600" height="300" style="width:100%"></canvas>';
document.querySelector('.cols').insertAdjacentHTML('beforeend',
  '<section class="wide"><h2 id="h-tides"></h2><p id="tides-p"></p>'+cv6('tdc')+'<p id="tides-i"></p></section>'+
  ['sirius','venus'].map(k=>'<section class="wide"><h2 id="h-'+k+'"></h2><p id="'+k+'-p"></p><p id="'+k+'-i"></p>'+cv6(k+'-y')+'<p class="chart-note"></p></section>').join(''));
const sunAlt=(t,f,l)=>{const S=sun(t),H=wrap(l-S.lon);return[altaz(f,S.dec,H)[0],H<0]};
const cache={};
function yearChart(id,body,year){
  const key=[id,year,lat.toFixed(1),lon.toFixed(1),document.documentElement.dataset.theme].join();
  const h=$(id+'-y').getContext('2d');
  if(!cache[key]){
    cache[key]=[...Array(122)].map((_,i)=>{
      const t0=Date.UTC(year,0,1+i*3)-lon/15*36e5,dec=sun(t0+432e5).dec;
      return{night:(24-daylen(lat,dec))/2,p:[-1,0,1].map(k=>passage(body,t0,lat,lon,k)).map(t=>t===null?null:(t-t0)/36e5)};
    });
  }
  h.clearRect(0,0,600,300);
  cache[key].forEach((d,i)=>{const x=40+i*4.5;
    h.fillStyle='#6fa8dc55';h.fillRect(x,10,4.6,264);
    h.fillStyle='#000a1ecc';h.fillRect(x,10,4.6,d.night*11);h.fillRect(x,274-d.night*11,4.6,d.night*11);
    d.p.forEach((v,k)=>{if(v!==null){h.fillStyle=['#3ec98a','#ffc857','#ff7b6b'][k];h.fillRect(x,8+v*11,4,4)}});
  });
  h.fillStyle='#8899aa';h.font='12px sans-serif';
  for(let v=0;v<=24;v+=6)h.fillText(v+' h',5,14+v*11);
  for(let m=0;m<12;m++)h.fillText(m+1,45+m*45.6,292);
}
function panels(){
  const L=PL[lang],S=sun(t),year=new Date(t).getUTCFullYear(),t0=Math.floor((t+lon/15*36e5)/864e5)*864e5-lon/15*36e5;
  ['tides','sirius','venus'].forEach(k=>{$('h-'+k).textContent=L[k];$('tab-'+k)&&($('tab-'+k).textContent=L[k])});
  $('tides-p').textContent=L.tp;$('sirius-p').textContent=L.sp;$('venus-p').textContent=L.vp;
  const tag=(col,txt)=>' <b style="color:'+col+'">■ '+txt+'</b>';
  document.querySelectorAll('.chart-note').forEach(e=>e.innerHTML=L.chart+tag('#3ec98a',L.rise)+tag('#ffc857',L.transit)+tag('#ff7b6b',L.set));
  const T=tide(t),a=T.elong*Math.PI/180,h=$('tdc').getContext('2d');
  h.clearRect(0,0,600,300);
  const disc=(x,y,r,c)=>{h.beginPath();h.arc(x,y,r,0,7);h.fillStyle=c;h.fill()};
  const sx=1+.46*Math.cos(2*a),sy=.46*Math.sin(2*a),tilt=Math.atan2(sy,sx)/2,amp=Math.hypot(sx,sy)*28;
  h.beginPath();h.ellipse(300,150,60+amp,60-amp/3,-tilt,0,7);h.fillStyle='#4aa3df99';h.fill();
  disc(300,150,38,'#6f9e62');disc(40,150,30,'#ffc857');disc(300+125*Math.cos(Math.PI+a),150-125*Math.sin(Math.PI+a),15,'#cfd6e0');
  $('tides-i').textContent=(T.strength>.9?L.spring:T.strength<.5?L.neap:L.mid)+'. '+L.force+': '+Math.round(T.strength*100)+' %';
  const hm2=(body,k)=>{const x=passage(body,t0,lat,lon,k);return x===null?'–':new Date(x).toISOString().slice(11,16)+' UTC'};
  const times=b=>L.rise+' '+hm2(b,-1)+' · '+L.transit+' '+hm2(b,0)+' · '+L.set+' '+hm2(b,1);
  const hel=cache['h'+year+lat+lon]||(cache['h'+year+lat+lon]=heliacal(year,lat,lon,sunAlt));
  const day=x=>x?new Date(x).toLocaleDateString(lang,{day:'numeric',month:'long',timeZone:'UTC'}):L.never;
  $('sirius-i').textContent=L.hr+': '+day(hel.rising)+' · '+L.hs+': '+day(hel.setting)+' · '+times(sirius);
  const V=venus(t);
  $('venus-i').textContent=(V.east?L.eve:L.morn)+' · '+L.elong+' '+V.elong.toFixed(1)+'° · '+L.lit+' '+Math.round(V.lit*100)+' % · '+L.dist+' '+V.dist.toFixed(2)+' · '+times(venus);
  yearChart('sirius',sirius,year);yearChart('venus',venus,year);
}
const inner=draw;
draw=function(){
  inner();
  const p=fwd(lat,lon);
  if(p){
    const z=zoneFor(CITIES,lat,lon),name=z?z.city:lat.toFixed(1)+', '+lon.toFixed(1);
    c.lineWidth=3;c.strokeStyle='#fff';c.beginPath();c.arc(p[0],p[1],9,0,7);c.stroke();
    c.fillStyle='#ff2d55';c.beginPath();c.arc(p[0],p[1],6,0,7);c.fill();
    c.font='bold 13px sans-serif';c.strokeStyle='#000';c.strokeText(name,p[0]+12,p[1]+14);c.fillStyle='#fff';c.fillText(name,p[0]+12,p[1]+14);
  }
  panels();
};
