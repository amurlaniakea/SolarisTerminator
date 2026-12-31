/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
/* Sirio y Venus: posiciones aproximadas. Elementos keplerianos de JPL (1800-2050). */
const RAD=Math.PI/180,mod=a=>((a%360)+360)%360;
const ORB={venus:[[.72333566,.0000039],[.00677672,-.00004107],[3.39467605,-.0007889],[181.9790995,58517.81538729],[131.60246718,.00268329],[76.67984255,-.27769418]],
earth:[[1.00000261,.00000562],[.01671123,-.00004392],[-.00001531,-.01294668],[100.46457166,35999.37244981],[102.93768193,.32327364],[0,0]]};
const days=ms=>ms/864e5+2440587.5-2451545;
function helio(name,ms){
  const T=days(ms)/36525,[a,e,I,L,peri,node]=ORB[name].map(v=>v[0]+v[1]*T);
  const M=mod(L-peri)*RAD;let E=M;for(let i=0;i<6;i++)E=M+e*Math.sin(E);
  const x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E),w=(peri-node)*RAD,O=node*RAD,i=I*RAD;
  const u=x*Math.cos(w)-y*Math.sin(w),v=x*Math.sin(w)+y*Math.cos(w);
  return[u*Math.cos(O)-v*Math.cos(i)*Math.sin(O),u*Math.sin(O)+v*Math.cos(i)*Math.cos(O),v*Math.sin(i)];
}
function venus(ms){
  const p=helio('venus',ms),e=helio('earth',ms),g=p.map((v,i)=>v-e[i]),len=v=>Math.hypot(...v);
  const eps=23.4393*RAD,y=g[1]*Math.cos(eps)-g[2]*Math.sin(eps),z=g[1]*Math.sin(eps)+g[2]*Math.cos(eps);
  const dist=len(g),r=len(p),R=len(e);
  const elong=Math.acos((R*R+dist*dist-r*r)/(2*R*dist))/RAD;
  const east=mod(Math.atan2(g[1],g[0])/RAD-Math.atan2(-e[1],-e[0])/RAD)<180;
  return{ra:mod(Math.atan2(y,g[0])/RAD),dec:Math.asin(z/dist)/RAD,dist,elong,east,lit:(1+(r*r+dist*dist-R*R)/(2*r*dist))/2};
}
/* Sirio J2000 con precesión */
function sirius(ms){
  const yr=days(ms)/365.25,ra=101.287,dec=-16.716;
  return{ra:ra+yr*(3.075+1.336*Math.sin(ra*RAD)*Math.tan(dec*RAD))*15/3600,dec:dec+yr*(20.04*Math.cos(ra*RAD)-1.22)/3600};
}
/* Instante (UTC) de salida (-1), tránsito (0) o puesta (1) en el día local que empieza en t0 */
function passage(body,t0,lat,lon,kind){
  let t=t0+432e5;
  for(let i=0;i<4;i++){
    const b=body(t),c=(Math.sin(-.57*RAD)-Math.sin(lat*RAD)*Math.sin(b.dec*RAD))/(Math.cos(lat*RAD)*Math.cos(b.dec*RAD));
    if(kind&&Math.abs(c)>1)return null;
    const H=kind?kind*Math.acos(c)/RAD:0,lst=280.46061837+360.98564736629*days(t0)+lon;
    t=t0+mod(b.ra+H-lst)/360.98564736629*864e5;
  }
  return t;
}
/* Fases de Sirio: primer orto y último ocaso visibles (Sol a -8° o menos) */
function heliacal(year,lat,lon,sunAlt){
  const see=kind=>[...Array(367)].map((_,d)=>{
    const t0=Date.UTC(year,0,d)-lon/15*36e5,t=passage(sirius,t0,lat,lon,kind);
    if(t===null)return null;
    const[alt,morning]=sunAlt(t,lat,lon);
    return{t,ok:alt<=-8,half:morning===(kind<0)};
  });
  const find=(list,from,to)=>{const i=list.findIndex((x,i)=>i&&x&&list[i-1]&&list[i-1].ok===from&&x.ok===to&&x.half);return i<0?null:list[i].t};
  return{rising:find(see(-1),false,true),setting:find(see(1),true,false)};
}
/* Marea de equilibrio: fuerza Sol/Luna ≈ 0,46 */
function tide(ms){
  const n=days(ms),moon=218.316+13.176396*n+6.289*Math.sin((134.963+13.064993*n)*RAD);
  const g=(357.528+.9856003*n)*RAD,sol=280.46+.9856474*n+1.915*Math.sin(g);
  const elong=mod(moon-sol);
  return{elong,strength:Math.hypot(1+.46*Math.cos(2*elong*RAD),.46*Math.sin(2*elong*RAD))/1.46};
}
if(typeof module!=='undefined')module.exports={venus,sirius,passage,heliacal,tide};
