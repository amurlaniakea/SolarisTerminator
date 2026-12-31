/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
const R=Math.PI/180,wrap=a=>((a+180)%360+360)%360-180;
function sun(ms){const n=ms/864e5+2440587.5-2451545,g=(357.528+.9856003*n)*R,L=280.46+.9856474*n,l=(L+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-4e-7*n)*R,ra=Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))/R;
return{dec:Math.asin(Math.sin(e)*Math.sin(l))/R,lon:wrap(ra-280.46061837-360.98564736629*n),eot:4*wrap(L-ra),ecl:l/R}}
function event(target,y){let x=Date.UTC(y,{0:2,90:5,180:8,270:11}[target],21);for(let i=0;i<8;i++)x+=wrap(target-sun(x).ecl)/.9856*864e5;return x}
function daylen(f,d){const c=(Math.sin(-.833*R)-Math.sin(f*R)*Math.sin(d*R))/(Math.cos(f*R)*Math.cos(d*R));return c>1?0:c<-1?24:2*Math.acos(c)/R/15}
if(typeof module!=='undefined')module.exports={sun,event,daylen,wrap};
