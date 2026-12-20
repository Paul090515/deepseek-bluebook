import fs from 'node:fs';
import path from 'node:path';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dark='#152c50', accent='#1d51bc', gold='#ffe4a5', ink='#152c50';
const txt=(x,y,t,size=26,color=ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${color}">${e(t)}</text>`;
const box=(x,y,w,h,color,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
export function draw(root,c,n){
 const number=String(n).padStart(2,'0');
 let out=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="396" viewBox="0 0 760 396" role="img" aria-labelledby="t d"><title id="t">${e(c.fig)}</title><desc id="d">${e(c.rows.map(r=>r.join(' ')).join('。'))}</desc><g font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif">`;
 out+=box(0,0,760,396,'#edf4ff',22)+txt(36,60,c.fig,34,dark,700)+box(639,24,88,46,dark,23)+txt(683,56,number,26,'#fff',600,'middle');
 if(n===8){
  const rel='assets/guide-08.svg';
  fs.copyFileSync(path.join(root,'assets/seats.svg'),path.join(root,rel));
  return '!['+c.fig+']('+rel+')';
 }
 if(n===7){
  out+=box(25,94,710,276,'#fff')+txt(51,140,'报名号',23,dark,650)+txt(217,140,'第 1 版',23,dark,650)+txt(480,140,'第 2 版 · 有效记录',23,dark,650);
  for(const [i,id,status,people] of [[0,'R02','已确认',1],[1,'R03','已取消',2]]){
   const y=220+i*96;
   out+=txt(51,y,id,28,dark,650)+box(194,y-42,175,62,'#eef2fa',8)+txt(215,y,'已确认 2 人',24,'#526783')+txt(397,y,'→',29,accent,650)+box(459,y-42,232,62,i?gold:'#d9e9ff',8)+txt(480,y,status+' '+people+' 人',25,dark,650);
  }
 }else if([1,4,5,6,9,10,12,14,15,16,19,20].includes(n)){
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(25,y,710,82,'#fff')+box(25,y,210,82,i===2?'#ffe4a5':'#d3e4ff')+txt(130,y+51,label,label.length>7?24:27,ink,650,'middle')+txt(255,y+51,note,note.length>17?23:27,ink,500);
  }
 }else{
  out+=box(62,133,4,190,'#b9cae7',2);
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(106,y,628,82,'#fff')+box(36,y+13,56,56,i===2?gold:accent,28)+txt(64,y+51,i+1,26,i===2?ink:'#fff',600,'middle')+txt(132,y+51,label,label.length>6?24:27,accent,650)+txt(335,y+51,note,note.length>14?23:26);
  }
 }
 out+='</g></svg>';
 const rel='assets/guide-'+number+'.svg';fs.writeFileSync(path.join(root,rel),out);
 return '!['+c.fig+']('+rel+')';
}
