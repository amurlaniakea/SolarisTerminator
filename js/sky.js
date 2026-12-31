/* SPDX-License-Identifier: AGPL-3.0-or-later | Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com> */
function altaz(f,d,H){const r=Math.PI/180;f*=r;d*=r;H*=r;
const el=Math.asin(Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(H));
const az=Math.atan2(-Math.cos(d)*Math.sin(H),Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.cos(H)*Math.sin(f));
return[el/r,(az/r+360)%360]}
if(typeof module!=='undefined')module.exports={altaz};
