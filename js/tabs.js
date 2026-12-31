/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* Pestañas y filas de hora oficial */
const TABS=['map','seasons','compare','class','tides','sirius','venus','calendar','game'];
const TL={es:{map:'Mapa',seasons:'Estaciones',compare:'Comparar',class:'Aula',legal:'Hora oficial',rise:'Salida y puesta (local)',none:'Elige una ciudad en el selector'},
fr:{map:'Carte',seasons:'Saisons',compare:'Comparer',class:'Classe',legal:'Heure légale',rise:'Lever et coucher (local)',none:'Choisissez une ville dans la liste'},
en:{map:'Map',seasons:'Seasons',compare:'Compare',class:'Classroom',legal:'Legal time',rise:'Sunrise and sunset (local)',none:'Pick a city from the list'}};
(function(){
  const main=document.querySelector('main'),box=document.createElement('div'),nav=document.createElement('nav');
  box.className='cols';nav.className='row tabs';
  const tabOf=id=>$(id).closest('section');
  const groups={map:[tabOf('info'),tabOf('sk'),document.querySelector('[data-i="h3"]').closest('section')],
    seasons:[tabOf('orb'),tabOf('ch'),document.querySelector('[data-i="h1"]').closest('section')],
    tides:[tabOf('tdc')],sirius:[tabOf('sirius-y')],venus:[tabOf('venus-y')],calendar:[$('s-cal')],game:[$('s-game')],compare:[tabOf('cp')],class:[tabOf('full')]};
  const old=[...document.querySelectorAll('.cols')];
  TABS.forEach(k=>{
    const b=document.createElement('button');b.id='tab-'+k;b.onclick=()=>show(k);nav.appendChild(b);
    groups[k].forEach(s=>box.appendChild(s));
  });
  old[0].before(nav,box);old.forEach(e=>e.remove());
  let current=TABS.includes(load('tab'))?load('tab'):'map';
  function show(k){
    current=k;save('tab',k);
    TABS.forEach(n=>{groups[n].forEach(s=>s.hidden=n!==k);$('tab-'+n).setAttribute('aria-pressed',n===k)});
  }
  const before=draw;
  draw=function(){
    before();
    const L=TL[lang];TABS.forEach(k=>$('tab-'+k).textContent=L[k]||PL[lang][k]);
    const z=zoneFor(CITIES,lat,lon);
    let rows=[[L.legal,L.none]];
    if(z){
      const S=sun(t),len=daylen(lat,S.dec),day=Math.floor(t/864e5)*864e5,noon=day+(12-lon/15-S.eot/60)*36e5;
      rows=[[L.legal,localTime(t,z.zone,lang)+' ('+offsetName(t,z.zone)+', '+z.city+')']];
      if(len>0&&len<24)rows.push([L.rise,localTime(noon-len*18e5,z.zone,lang)+' / '+localTime(noon+len*18e5,z.zone,lang)]);
    }
    $('info').insertAdjacentHTML('afterbegin',rows.map(r=>'<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>').join(''));
  };
  show(current);draw();
})();
