// The seventeen bedroom drawings, one per style, in the 380×230 room of draw.ts.
// Hand-tuned coordinates from the original artifact; the golden test pins every byte.
import {
  type Defs,
  bed,
  books,
  flatRug,
  nightstand,
  ovalRug,
  pictureFrame,
  plant,
  planks,
  range,
  rect,
  shadow,
  tableLamp,
  tiles,
  windowView,
} from "./draw.ts";

export const SCENES: Record<string, (d: Defs) => string> = {
'Bohemian':(d)=>`${rect(0,0,380,230,'#efe3d0')}${windowView(250,34,70,104,{arch:true,frame:'#b88a5a',sky:d.gradient('#f6d79a','#f2ead6'),mull:'none',curtain:'#f6efe2',rod:'#8a5f2c'})}
${planks('#c59a6a')}${flatRug(60,290,180,'#c9a26b','#8a5f2c')}${flatRug(90,270,186,'#a4442b','#e0a32e',`<g fill="#f1e3c9">${[120,150,180,210,240].map(x=>`<path d="M${x} 205l8 -6 8 6 -8 6z"/>`).join('')}</g>`)}
<g transform="translate(150 22)"><path d="M0 0h70" stroke="#8a5f2c" stroke-width="3"/>${range(9).map((i)=>`<path d="M${4+i*8} 0q${i%2?4:-4} 24 0 ${40+(i%3)*8}" stroke="#f6efe2" stroke-width="2.5" fill="none"/>`).join('')}<path d="M4 18l31 22 31 -22M4 30l31 22 31 -22" stroke="#f6efe2" stroke-width="2" fill="none"/></g>
${bed(100,170,{duvet:'#f4ebd9',pillows:['#d78b2e','#a4442b','#7a8a5a','#e7c9a3'],throwFill:'#d78b2e',throwPattern:`<g stroke="#a4442b" stroke-width="2">${[0,1,2,3].map(i=>`<path d="M${200+i*16} 134v34"/>`).join('')}</g>`,headboard:`<rect x="96" y="104" width="178" height="30" rx="3" fill="#b88a5a"/>`})}
${rect(26,152,40,18,'#a4442b','rx="9"')}${rect(32,142,30,14,'#d78b2e','rx="7"')}${shadow(46,171,24,3)}
<path d="M70 0v40" stroke="#8a5f2c" stroke-width="1.5"/>${plant(70,62,'#c9a26b','trail')}
<path d="M340 0v30" stroke="#333" stroke-width="1.5"/><path d="M322 46q18 -22 36 0z" fill="#c9a26b"/><g stroke="#8a5f2c" stroke-width="1"><path d="M326 42l28 0M330 37l20 0"/></g>
${plant(330,170,'#a4442b','fid')}${nightstand(284,170,26,28,'#8a5f2c')}<path d="M290 142q7 -14 14 0" fill="#c9a26b"/>
<g fill="#ffd98a">${range(10).map((i)=>`<circle cx="${100+i*18}" cy="${12+Math.abs(5-i)*2}" r="2"/>`).join('')}</g><path d="M96 10q90 30 180 0" stroke="#555" stroke-width=".8" fill="none"/>`,

'Tuscan':(d)=>`${rect(0,0,380,230,d.gradient('#e3b877','#c98d4e'))}<g fill="#f0c98a" opacity=".35">${[[40,60,30],[120,30,22],[300,50,26],[220,110,30],[60,130,20]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.7}"/>`).join('')}</g>
${rect(0,0,380,14,'#5a341c')}${[30,110,190,270,350].map(x=>rect(x-8,0,16,22,'#5a341c')+rect(x-8,18,16,4,'#3a2010')).join('')}
${windowView(250,40,72,100,{arch:true,frame:'#3a2414',mull:'cross',sky:d.gradient('#a9c9d9','#e8e4c8'),view:`<path d="M250 140q20 -20 36 -10q20 -16 36 -6v16h-72z" fill="#8a9a5a"/><path d="M268 130q3 -26 6 0zM300 128q3 -30 6 0z" fill="#3e5a2c"/>`})}${rect(236,44,12,92,'#5f7340')}${rect(324,44,12,92,'#5f7340')}<g stroke="#4a5a32">${[54,66,78,90,102,114,126].map(y=>`<path d="M237 ${y}h10M325 ${y}h10"/>`).join('')}</g>
${tiles('#b35f36')}${flatRug(80,280,182,'#6b6b3a','#d8b04a')}
<g fill="none" stroke="#1e1e1e" stroke-width="3"><path d="M96 170V96M274 170V96M96 104q89 -36 178 0M96 128h178"/>${[120,148,176,204,232,258].map(x=>`<path d="M${x} 128v-${x>150&&x<220?24:16}q-8 -8 0 -14"/>`).join('')}</g><g fill="#1e1e1e"><circle cx="96" cy="94" r="5"/><circle cx="274" cy="94" r="5"/></g>
${bed(100,170,{duvet:'#e9dcc0',skirt:'#7a3b2e',pillows:['#7a3b2e','#d8b04a','#7a3b2e'],throwFill:'#6b6b3a'})}
${nightstand(30,170,44,40,'#5a341c')}${tableLamp(52,130,'#b35f36','#e9dcc0')}
<g transform="translate(345 170)">${shadow(0,1,18,3)}<path d="M-14 0q-10 -26 2 -42h24q12 16 2 42z" fill="#b35f36"/><path d="M-10 -42h20v-6h-20z" fill="#9a4a2a"/><path d="M0 -48q-6 -20 -16 -30M0 -48q6 -24 14 -32M0 -48v-36" stroke="#5a5a3a" stroke-width="1.5" fill="none"/>${[[-14,-74],[12,-76],[0,-82],[-8,-62],[8,-64]].map(([a,b])=>`<ellipse cx="${a}" cy="${b}" rx="5" ry="2" fill="#8a9a6a" transform="rotate(${a*3} ${a} ${b})"/>`).join('')}</g>
${pictureFrame(140,44,90,40,'#8a6a2a',`${rect(0,0,90,40,'#e9dcc0')}<g fill="#5b2c4b">${[[30,20],[36,16],[42,20],[36,24],[33,28],[39,28],[36,32]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4"/>`).join('')}</g><path d="M36 12q4 -8 10 -6" stroke="#5a5a3a" stroke-width="2" fill="none"/><ellipse cx="62" cy="28" rx="12" ry="8" fill="#d8b04a"/>`)}`,

'Shabby chic':(d)=>`${rect(0,0,380,230,d.pattern(28,28,`${rect(0,0,28,28,'#f7efe9')}<circle cx="7" cy="7" r="3.5" fill="#e8b4b8" opacity=".7"/><circle cx="21" cy="21" r="3.5" fill="#e8b4b8" opacity=".7"/><path d="M10 9l3 2M24 23l3 2" stroke="#b9cfa8" stroke-width="2"/>`))}
${rect(0,112,380,58,'#fbf8f4')}<g stroke="#e3dbd0" stroke-width="2" fill="none">${[0,1,2,3,4].map(i=>`<rect x="${10+i*76}" y="120" width="64" height="42"/>`).join('')}</g>${rect(0,110,380,4,'#efe6dc')}
${planks('#e6dccd')}${ovalRug(190,198,140,18,'#f2e3e3','#d6b0b0','#e8d6d6')}
<g transform="translate(190 0)"><path d="M0 0v18" stroke="#c9bfae" stroke-width="2"/><path d="M-26 30q26 -16 52 0M-20 22q20 -10 40 0" stroke="#d6cdbd" stroke-width="3" fill="none"/>${[-24,-12,0,12,24].map(x=>`<path d="M${x} ${30-Math.abs(x)/3}v8" stroke="#c9d9e2" stroke-width="1.5"/><circle cx="${x}" cy="${40-Math.abs(x)/3}" r="2.2" fill="#dbe9f0"/>`).join('')}${[-26,-13,0,13,26].map(x=>`<path d="M${x-2} ${26-Math.abs(x)/4}h4v-6h-4z" fill="#fff"/>`).join('')}</g>
<g fill="none" stroke="#d6cbbb" stroke-width="4"><path d="M100 170V84M280 170V84M100 92q90 -40 180 0"/><path d="M120 120q0 -16 14 -16q14 0 14 16M160 112q0 -16 14 -16q14 0 14 16M198 112q0 -16 14 -16q14 0 14 16M236 120q0 -16 14 -16q14 0 14 16"/></g><g fill="#d6cbbb"><circle cx="100" cy="82" r="5"/><circle cx="280" cy="82" r="5"/></g>
${bed(104,172,{duvet:d.pattern(22,22,`${rect(0,0,22,22,'#fbf6f2')}<circle cx="11" cy="11" r="6" fill="#efc2c4"/><circle cx="11" cy="11" r="3" fill="#e39ea3"/><path d="M4 18q3 -4 6 -2" stroke="#a9c29a" stroke-width="2" fill="none"/>`),skirt:'#fbf8f4',pillows:['#fbf8f4','#e5c3c3','#b9cfd9','#fbf8f4'],pattern:`<path d="M104 154q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0q8 6 16 0" stroke="#e6dcd0" stroke-width="2" fill="none"/>`})}
${nightstand(30,170,46,44,'#f3eee6')}<g stroke="#c9bfae" stroke-width="1"><path d="M34 140l6 4M66 158l4 -3" /></g><path d="M44 126q-4 -10 6 -14h8q10 4 6 14z" fill="#b9cfd9"/>${[[48,108],[56,106],[52,102],[60,110]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#efc2c4"/>`).join('')}
${pictureFrame(300,40,50,60,'#efe6dc',`${rect(0,0,50,60,d.gradient('#dfe7ea','#f7f7f5'))}`)}<path d="M296 36q29 -14 58 0" stroke="#efe6dc" stroke-width="6" fill="none"/>
${nightstand(300,170,48,40,'#f3eee6')}${rect(306,124,8,6,'#b9cfd9')}${rect(316,120,8,10,'#e5c3c3')}${rect(326,122,14,8,'#efe6dc')}`,

'Maximalism':(d)=>`${rect(0,0,380,230,d.pattern(30,30,`${rect(0,0,30,30,'#1f5c4a')}<path d="M0 15q7.5 -10 15 0t15 0" stroke="#2c7a62" stroke-width="3" fill="none"/>`))}${rect(0,0,380,10,'#d14a6a')}
${([[22,20,40,50,'#c9a13d','#e0a32e'],[72,18,30,30,'#111','#d14a6a'],[110,14,50,36,'#c9a13d','#3a4fa0'],[168,20,30,40,'#fff','#e0a32e'],[206,12,60,44,'#d14a6a','#f6c7d1'],[274,18,36,36,'#c9a13d','#2c7a62'],[318,14,44,56,'#111','#e0a32e'],[22,78,30,24,'#fff','#d14a6a'],[60,62,40,40,'#c9a13d','#f6c7d1'],[318,80,44,26,'#c9a13d','#3a4fa0']] as [number,number,number,number,string,string][]).map(([x,y,w,h,f,c],i)=>pictureFrame(x,y,w,h,f,`${rect(0,0,w,h,c)}${i%3==0?`<circle cx="${w/2}" cy="${h/2}" r="${Math.min(w,h)/3}" fill="#fff" opacity=".6"/>`:i%3==1?`<path d="M0 ${h}L${w/2} ${h/3}L${w} ${h}z" fill="#111" opacity=".35"/>`:`<path d="M0 ${h*0.6}q${w/2} -${h/2} ${w} 0v${h}h-${w}z" fill="#fff" opacity=".35"/>`}`)).join('')}
${planks('#5a2a2a')}${flatRug(70,300,182,d.pattern(14,14,`${rect(0,0,14,14,'#e0a32e')}<path d="M3 4q4 -3 6 1q-2 4 -6 2z" fill="#3a2414"/><circle cx="11" cy="11" r="2" fill="#3a2414"/>`),'#111')}
<path d="M98 136V92q0 -14 14 -14q8 -14 22 -2q12 -14 26 0q12 -14 26 0q12 -14 26 0q14 -12 24 2q14 0 14 14v44z" fill="#d14a6a"/>${[124,150,176,202,228].map(x=>`<path d="M${x} 82v52" stroke="#000" stroke-opacity=".15" stroke-width="2"/>`).join('')}
${bed(104,172,{duvet:d.pattern(16,16,`${rect(0,0,8,16,'#f6c7d1')}${rect(8,0,8,16,'#fff')}`),skirt:'#3a4fa0',pillows:['#e0a32e','#3a4fa0','#2c7a62','#d14a6a'],throwFill:d.pattern(10,10,`${rect(0,0,10,10,'#e0a32e')}<circle cx="5" cy="5" r="2.5" fill="#d14a6a"/>`)})}
${nightstand(36,170,46,40,'#3a4fa0')}${tableLamp(58,130,'#e0a32e','#d14a6a',`<g fill="#e0a32e">${[-12,-6,0,6,12].map(a=>`<path d="M${58+a} 104v4" stroke="#e0a32e" stroke-width="1.5"/>`).join('')}</g>`)}
${nightstand(296,170,50,40,'#e0a32e')}${books(300,130,40,['#d14a6a','#3a4fa0','#111','#fff','#2c7a62'])}${plant(352,170,'#d14a6a','fid')}`,

'Traditional':(d)=>`${rect(0,0,380,230,'#e9e1cf')}${rect(0,0,380,10,'#fbf6ea')}${rect(0,10,380,4,'#d6ccb6')}
${rect(0,112,380,58,'#f3ecdc')}${rect(0,110,380,5,'#d6ccb6')}<g stroke="#d6ccb6" stroke-width="2" fill="none">${[0,1,2,3,4,5].map(i=>`<rect x="${8+i*64}" y="122" width="52" height="40"/>`).join('')}</g>
${planks('#6a4a30')}${flatRug(70,310,182,'#6b2e2e','#c9a86a',`<rect x="140" y="196" width="100" height="16" fill="#1f3a5f"/><g fill="#c9a86a">${[150,170,190,210,230].map(x=>`<path d="M${x} 204l5 -5 5 5 -5 5z"/>`).join('')}</g>`)}
<path d="M110 136V80q80 -36 160 0v56z" fill="#1f3a5f"/>${[130,150,170,190,210,230,250].map(x=>[96,112].map(y=>`<circle cx="${x}" cy="${y-(x>150&&x<230?6:0)}" r="1.6" fill="#c9a86a"/>`).join('')).join('')}
${pictureFrame(160,30,60,40,'#c9a86a',`${rect(0,0,60,40,d.gradient('#c9d6d0','#e9dcbf'))}<path d="M0 30q20 -14 30 -4t30 -6v20h-60z" fill="#6a7a4a"/><circle cx="44" cy="12" r="5" fill="#f2e2b0"/>`)}
${bed(104,172,{duvet:'#f7f2e6',skirt:'#6b2e2e',pillows:['#6b2e2e','#f7f2e6','#c9a86a','#f7f2e6','#6b2e2e'],throwFill:'#1f3a5f',throwPattern:`<path d="M199 140h77M199 150h77" stroke="#c9a86a" stroke-width="2"/>`})}
${[[28,62],[300,322]].map(([x,lx])=>nightstand(x,170,44,42,'#5a3a24')+tableLamp(lx,128,'#c9a86a','#f3ecdc')).join('')}`,

'Victorian':(d)=>`${rect(0,0,380,230,d.pattern(26,34,`${rect(0,0,26,34,'#3c2a3a')}<path d="M13 4q8 10 0 26q-8 -16 0 -26zM13 17q8 -4 12 0q-4 4 -12 0zM13 17q-8 -4 -12 0q4 4 12 0z" fill="#5a3f56"/>`))}${rect(0,0,380,12,'#2a1a20')}${rect(0,24,380,3,'#c9a13d')}
${[[20,40,24,30],[50,36,20,24],[50,66,20,18]].map(([x,y,w,h])=>pictureFrame(x,y,w,h,'#c9a13d',rect(0,0,w,h,'#d9c8a8')+`<ellipse cx="${w/2}" cy="${h/2.2}" rx="${w/4}" ry="${h/3}" fill="#3a2418"/>`)).join('')}
${windowView(290,40,50,90,{frame:'#2a1a20',sky:d.gradient('#6a7a8a','#a9b4b8')})}<path d="M270 30q45 50 90 0v-4h-90z" fill="#6b1f2a"/><path d="M270 30q-6 70 10 136h20q-14 -60 0 -110z M360 30q6 70 -10 136h-20q14 -60 0 -110z" fill="#6b1f2a"/><g fill="#c9a13d"><circle cx="280" cy="98" r="5"/><circle cx="350" cy="98" r="5"/></g><path d="M276 30q45 52 78 0" stroke="#c9a13d" stroke-width="2" fill="none"/>
${planks('#3a2418')}${flatRug(50,290,182,'#6b1f2a','#c9a13d',`<g fill="#2e4a32">${[90,130,170,210,250].map(x=>`<circle cx="${x}" cy="205" r="6"/>`).join('')}</g>`)}
<path d="M96 136V70q12 -16 28 -6q20 -24 46 -10q10 -18 28 0q26 -14 46 10q16 -10 28 6v66z" fill="#2a1810"/><path d="M110 132V80q20 -10 40 -4q20 -16 40 0q20 -6 40 4v52z" fill="#4a2a1a"/><path d="M150 76q20 -24 40 0" stroke="#c9a13d" stroke-width="2" fill="none"/>
${bed(100,172,{duvet:'#6b1f2a',skirt:'#2e4a32',pillows:['#e9dcc0','#c9a13d','#e9dcc0'],pattern:`<path d="M100 154q86 6 172 0" stroke="#c9a13d" stroke-width="2" fill="none"/><g fill="#c9a13d">${range(15).map((i)=>`<path d="M${104+i*11} 154v6" stroke="#c9a13d" stroke-width="1.5"/>`).join('')}</g>`})}
${nightstand(30,170,46,44,'#2a1810')}${tableLamp(52,126,'#c9a13d','#b8402a',`<g stroke="#c9a13d" stroke-width="1.5">${[-14,-9,-4,1,6,11,16].map(a=>`<path d="M${52+a} 100v6"/>`).join('')}</g>`)}
<g transform="translate(345 170)"><path d="M-3 0v-40M-10 0h20" stroke="#2a1810" stroke-width="3"/><ellipse cx="0" cy="-44" rx="10" ry="4" fill="#2a1810"/>${[-24,-12,0,12,24].map(a=>`<path d="M0 -46q${a} -14 ${a*1.4} ${-4+Math.abs(a)/2}" stroke="#4f7a3a" stroke-width="3" fill="none"/>`).join('')}</g>`,

'Art Deco':(d)=>`${rect(0,0,380,230,'#14302b')}<g transform="translate(190 140)" fill="none" stroke="#c9a13d" stroke-width="2">${[30,50,70,90,110].map(r=>`<path d="M-${r} 0a${r} ${r} 0 0 1 ${r*2} 0"/>`).join('')}${range(11).map((i)=>{const a=Math.PI+i*Math.PI/10;return `<path d="M0 0L${(Math.cos(a)*120).toFixed(1)} ${(Math.sin(a)*120).toFixed(1)}"/>`}).join('')}</g>
${rect(0,170,380,60,d.pattern(40,30,`${rect(0,0,20,15,'#111')}${rect(20,0,20,15,'#e9e2cf')}${rect(0,15,20,15,'#e9e2cf')}${rect(20,15,20,15,'#111')}`))}<path d="M0 170h380" stroke="#c9a13d" stroke-width="3"/>${flatRug(80,300,182,'#d6c08a','#111',`<path d="M140 190l50 18 50 -18" stroke="#0f6b5a" stroke-width="6" fill="none"/>`)}
<path d="M96 138V96a94 60 0 0 1 188 0v42z" fill="#0f6b5a"/>${[110,126,142,158,174,190,206,222,238,254,270].map(x=>`<path d="M${x} ${x<130||x>250?96:66}v70" stroke="#000" stroke-opacity=".22" stroke-width="3"/>`).join('')}<path d="M96 96a94 60 0 0 1 188 0" stroke="#c9a13d" stroke-width="3" fill="none"/>
${bed(100,180,{duvet:'#e9e2cf',skirt:'#111',pillows:['#0f6b5a','#c9a13d','#0f6b5a'],throwFill:'#111',throwPattern:`<path d="M199 136h81" stroke="#c9a13d" stroke-width="3"/>`})}
${[[30,52],[306,328]].map(([x,lx])=>nightstand(x,170,44,36,'#111')+`<path d="M${x} 134h44" stroke="#c9a13d" stroke-width="2"/>`+`<path d="M${lx-10} 134h20v-4h-16v-4h12v-4h-8v-4" fill="#c9a13d"/><circle cx="${lx}" cy="108" r="12" fill="#f6ebc8"/><circle cx="${lx}" cy="108" r="20" fill="#f6ebc8" opacity=".15"/>`).join('')}
<path d="M24 20h40v50h-40zM28 24h32v42h-32z" fill="#c9a13d" fill-rule="evenodd"/><path d="M34 20v-6h20v6" fill="#c9a13d"/>${rect(28,24,32,42,d.gradient('#3a5a55','#14302b'))}`,

'Hollywood Regency':(d)=>`${rect(0,0,380,230,'#f3c5cf')}${rect(0,0,380,8,'#fff')}${rect(0,170,380,60,d.pattern(30,30,`${rect(0,0,15,15,'#111')}${rect(15,0,15,15,'#fff')}${rect(0,15,15,15,'#fff')}${rect(15,15,15,15,'#111')}`))}
<g transform="translate(190 50)" stroke="#c9a13d" stroke-width="3" stroke-linecap="round">${range(20).map((i)=>{const a=i*Math.PI/10;return `<path d="M${(Math.cos(a)*18).toFixed(1)} ${(Math.sin(a)*18).toFixed(1)}L${(Math.cos(a)*(i%2?32:40)).toFixed(1)} ${(Math.sin(a)*(i%2?32:40)).toFixed(1)}"/>`}).join('')}<circle r="17" fill="${d.gradient('#e7eef2','#b8c6cc')}" stroke="#c9a13d"/></g>
<path d="M110 136V92q0 -12 12 -12h136q12 0 12 12v44z" fill="#fff"/>${[130,160,190,220,250].map(x=>[96,116].map(y=>`<circle cx="${x+(y>100?15:0)}" cy="${y}" r="2" fill="#d9d2d4"/>`).join('')).join('')}<path d="M110 136V92q0 -12 12 -12h136q12 0 12 12v44" stroke="#111" stroke-width="3" fill="none"/>
${flatRug(80,300,184,'#fff','#111')}${bed(110,160,{duvet:'#fff',skirt:'#0f6a55',pillows:['#0f6a55',d.pattern(10,10,`${rect(0,0,10,10,'#e7c27a')}<circle cx="3" cy="3" r="2" fill="#3a2414"/><circle cx="8" cy="7" r="1.6" fill="#3a2414"/>`),'#f3c5cf','#0f6a55'],throwFill:'#f06a95'})}
${[[30,52],[306,328]].map(([x,lx])=>nightstand(x,170,46,38,'#0f6a55')+`<path d="M${x} 168h46" stroke="#c9a13d" stroke-width="3"/><path d="M${lx-8} 132q-4 -10 2 -18h12q6 8 2 18z" fill="#fff"/><path d="M${lx-18} 114l8 -8h20l8 8q-18 -4 -36 0z" fill="#111"/><path d="M${lx-10} 106l10 -14 10 14z" fill="#111"/>`).join('')}`,

'Memphis':(d)=>`${rect(0,0,380,230,d.pattern(60,50,`${rect(0,0,60,50,'#fff4d6')}<path d="M5 12q5 -6 10 0t10 0t10 0" stroke="#111" stroke-width="2" fill="none"/><circle cx="45" cy="10" r="3" fill="#ff5a5f"/><path d="M30 34l6 -8 6 8z" fill="#33b8e0"/><circle cx="12" cy="38" r="2" fill="#111"/>`))}
${rect(0,170,380,60,d.pattern(40,40,`${rect(0,0,40,40,'#ece6da')}<circle cx="6" cy="8" r="2" fill="#ff5a5f"/><circle cx="24" cy="18" r="1.6" fill="#33b8e0"/><path d="M30 30l4 2-3 3z" fill="#111"/><circle cx="12" cy="30" r="1.8" fill="#ffd23f"/>`))}
${rect(80,182,220,34,d.pattern(20,20,`${rect(0,0,10,10,'#111')}${rect(10,0,10,10,'#fff')}${rect(0,10,10,10,'#fff')}${rect(10,10,10,10,'#111')}`))}
${rect(96,90,190,48,'#33b8e0')}<circle cx="120" cy="90" r="26" fill="#ffd23f"/><path d="M250 64l36 26h-36z" fill="#ff5a5f"/><path d="M150 96q10 -10 20 0t20 0t20 0t20 0" stroke="#111" stroke-width="3" fill="none"/>
${bed(100,186,{duvet:d.pattern(18,18,`${rect(0,0,18,18,'#fff')}<path d="M0 9q4.5 -6 9 0t9 0" stroke="#ff5a5f" stroke-width="2" fill="none"/>`),skirt:'#111',pillows:['#ffd23f','#ff5a5f','#33b8e0']})}
<g transform="translate(46 170)">${rect(-18,-40,36,40,'#ff5a5f')}<circle cx="0" cy="-48" r="12" fill="#33b8e0"/><path d="M-10 -60l10 -24 10 24z" fill="#ffd23f"/><path d="M0 -84v-6" stroke="#111" stroke-width="3"/>${rect(-18,-40,36,6,'#111')}</g>
<g transform="translate(334 170)"><path d="M-22 0l22 -70 22 70z" fill="#ffd23f"/><path d="M-14 -24h28M-8 -46h16" stroke="#111" stroke-width="3"/>${rect(-6,-32,6,8,'#ff5a5f')}<circle cx="4" cy="-52" r="4" fill="#33b8e0"/></g>`,

'Scandinavian':(d)=>`${rect(0,0,380,230,'#f4f3ef')}${windowView(260,30,80,110,{frame:'#fff',sky:d.gradient('#c5d9e2','#eef3f2'),mull:'grid',n:2,m:3,view:`<path d="M260 140l14 -30 12 30zM286 140l16 -40 16 40zM316 140l12 -26 12 26z" fill="#9fb3a0"/>`})}${rect(252,28,4,120,'#e6e2da')}
${planks('#e0cfae')}${ovalRug(180,198,140,18,'#e6e2da','#c9c9c4')}<path d="M96 196q14 -14 40 -10q20 4 26 12q-10 12 -40 10q-20 -2 -26 -12z" fill="#fbfaf6"/>
${rect(102,110,180,28,'#d9c7a8','rx="4"')}
${bed(100,184,{duvet:'#fbfaf6',skirt:'#e6e2da',pillows:['#fbfaf6','#c9c9c4','#9fb3a0'],throwFill:'#8e8e8a',throwPattern:`<g stroke="#a6a6a2" stroke-width="1.5">${[0,1,2,3,4,5].map(i=>`<path d="M${206+i*12} 134v34"/>`).join('')}</g>`,legs:'#c9b08a'})}
<path d="M140 0v40" stroke="#4a4a48" stroke-width="1.5"/><path d="M124 58q16 -26 32 0z" fill="#fbfaf6" stroke="#d6d2c8"/>
${pictureFrame(150,50,40,50,'#c9b08a',`${rect(0,0,40,50,'#fff')}<path d="M8 40q12 -30 24 0" stroke="#4a4a48" stroke-width="1.5" fill="none"/><circle cx="20" cy="18" r="6" fill="#e2b9a0"/>`)}${pictureFrame(200,62,28,38,'#c9b08a',`${rect(0,0,28,38,'#9fb3a0')}`)}
${nightstand(36,170,40,34,'#e6d6b8')}<g transform="translate(46 136)"><rect width="6" height="12" fill="#fbfaf6"/><path d="M3 -6q-3 4 0 6q3 -2 0 -6" fill="#f2b33a"/></g><g transform="translate(58 136)"><rect width="6" height="8" fill="#fbfaf6"/></g>
<g stroke="#c9b08a" stroke-width="3"><path d="M340 170l10 -110M364 170l-4 -110"/>${[80,100,120,140,160].map(y=>`<path d="M${340+(170-y)*0.09} ${y}h${22-((170-y)*0.13)}"/>`).join('')}</g><path d="M344 86h18v30q-10 6 -18 0z" fill="#8e8e8a"/>${plant(310,170,'#fbfaf6','snake')}`,

'Japandi':()=>`${rect(0,0,380,230,'#ebe5da')}${rect(230,20,130,150,'#f4efe4')}<g stroke="#a88b6a" stroke-width="2.5" fill="none"><rect x="230" y="20" width="130" height="150"/>${[1,2,3,4].map(i=>`<path d="M${230+i*26} 20v150"/>`).join('')}${[1,2,3,4,5].map(i=>`<path d="M230 ${20+i*25}h130"/>`).join('')}</g><path d="M295 20v150" stroke="#8a6f52" stroke-width="5"/>
${planks('#c9b08f')}${rect(70,180,220,40,'#d9d2c4')}<g stroke="#bfb6a6" stroke-width="1">${range(14).map((i)=>`<path d="M${74+i*16} 180v40"/>`).join('')}</g>
${rect(90,150,200,22,'#a88b6a','rx="2"')}${rect(90,168,200,4,'#8a6f52')}${rect(94,128,192,24,'#e9e3d6','rx="4"')}${rect(160,128,126,24,'#cbbfae','rx="4"')}<rect x="100" y="116" width="44" height="14" rx="6" fill="#f4efe4"/><rect x="148" y="118" width="40" height="12" rx="6" fill="#5f6b55"/>${shadow(190,173,110,4)}
${pictureFrame(130,46,70,46,'#3a332c',`${rect(0,0,70,46,'#f4efe4')}<circle cx="35" cy="23" r="13" fill="none" stroke="#3a332c" stroke-width="4" stroke-dasharray="70 12"/>`)}
<g transform="translate(46 170)">${rect(-16,-16,32,16,'#8a6f52','rx="2"')}<path d="M-6 -16q-6 -10 0 -20h12q6 10 0 20z" fill="#d9d2c4"/><path d="M0 -36q-4 -20 -16 -30M0 -36q6 -14 14 -18M-4 -46q-6 -4 -12 -2" stroke="#3a332c" stroke-width="1.5" fill="none"/><circle cx="-16" cy="-66" r="2" fill="#5f6b55"/><circle cx="14" cy="-54" r="2" fill="#5f6b55"/></g>
<g transform="translate(330 170)"><path d="M0 0v-24" stroke="#3a332c" stroke-width="2"/><ellipse cx="0" cy="-46" rx="18" ry="24" fill="#fbf6ea" stroke="#d9d2c4"/><g stroke="#e2d9c6">${[-60,-52,-44,-36,-28].map(y=>`<path d="M-16 ${y+14}h32"/>`).join('')}</g><circle cx="0" cy="-46" r="30" fill="#fff3d0" opacity=".25"/></g>`,

'Minimalism':(d)=>`${rect(0,0,380,230,'#f5f5f3')}${windowView(40,24,150,130,{frame:'#d4d0c8',mull:'none',sky:d.gradient('#dfe6ea','#f4f6f6')})}<path d="M190 24v130" stroke="#d4d0c8" stroke-width="3"/>
${rect(0,170,380,60,'#d8d5cf')}<g fill="#000" opacity=".04"><ellipse cx="80" cy="200" rx="60" ry="8"/><ellipse cx="280" cy="214" rx="50" ry="6"/></g><path d="M40 170l-30 60h200l-20 -60z" fill="#fff" opacity=".35"/>
<g stroke="#e4e2dd" stroke-width="1.5"><path d="M300 20v150M330 20v150M360 20v150"/></g><g fill="#c9c5bc"><circle cx="322" cy="96" r="1.6"/><circle cx="338" cy="96" r="1.6"/></g>
${rect(150,150,150,20,'#e8e6e1','rx="2"')}${rect(154,132,142,20,'#fbfbfa','rx="4"')}${rect(160,122,38,12,'#fff','rx="5"')}${rect(204,122,38,12,'#fff','rx="5"')}${rect(236,132,60,20,'#bdbab3','rx="3"')}${shadow(225,171,90,4)}
<circle cx="250" cy="70" r="26" fill="${d.gradient('#e6ecee','#cdd3d4')}" stroke="#bdbab3" stroke-width="2"/>
${plant(120,170,'#bdbab3','branch')}`,

'Industrial':(d)=>`${rect(0,0,380,230,'#a9573a')}<g stroke="#7a3a24" stroke-width="1.5">${range(12).map((i)=>`<path d="M0 ${8+i*14}h380"/>`+range(10).map((j)=>`<path d="M${j*40+(i%2?20:0)} ${i*14-6}v14"/>`).join('')).join('')}</g>${[[40,40],[300,90],[180,30],[90,120]].map(([x,y])=>rect(x,y,40,14,'#b9694a','opacity=".7"')).join('')}
${rect(0,0,380,16,'#5b5853')}<rect x="10" y="20" width="360" height="12" rx="6" fill="#8a8780"/><g stroke="#6a6762" stroke-width="2">${[60,140,220,300].map(x=>`<path d="M${x} 20v12"/>`).join('')}</g>
${windowView(230,46,110,100,{frame:'#222',mull:'grid',n:4,m:4,sky:d.gradient('#c9d3d2','#e6eae8')})}
${rect(0,170,380,60,d.gradient('#8a8780','#6d6a65'))}<g fill="#000" opacity=".07"><ellipse cx="90" cy="200" rx="40" ry="5"/><ellipse cx="300" cy="215" rx="50" ry="6"/></g>
${[110,190,270].map((x,i)=>`<path d="M${x} 32v${36+i*8}" stroke="#222" stroke-width="1.5"/><path d="M${x-3} ${68+i*8}h6v6h-6z" fill="#222"/><ellipse cx="${x}" cy="${82+i*8}" rx="6" ry="8" fill="#ffd27a" opacity=".9"/><circle cx="${x}" cy="${82+i*8}" r="14" fill="#ffd27a" opacity=".2"/>`).join('')}
<g fill="none" stroke="#222" stroke-width="5"><path d="M96 170V100M284 170V100M96 104h188"/>${[120,144,168,192,216,240,264].map(x=>`<path d="M${x} 104v34" stroke-width="3"/>`).join('')}</g>
${bed(100,184,{duvet:'#d9d6cf',skirt:'#3d3b38',pillows:['#7b4a2a','#bfbab0','#3d3b38'],throwFill:'#3d3b38'})}
<g transform="translate(36 170)">${rect(-20,-34,40,34,'#8a5a32')}<path d="M-20 -22h40M-20 -10h40" stroke="#5a3a1e" stroke-width="2"/>${shadow(0,1,24,3)}<path d="M8 -34v-28M8 -62l-14 -8" stroke="#222" stroke-width="2.5" fill="none"/><path d="M-12 -74l10 6 -6 8z" fill="#222"/></g>
<g transform="translate(340 170)">${shadow(0,1,28,4)}<path d="M-26 -18q-2 -30 6 -40h40q8 10 6 40z" fill="#7b4a2a"/><path d="M-30 -20h60v14h-60z" fill="#6a3c22"/><path d="M-24 -6v6M24 -6v6" stroke="#222" stroke-width="4"/></g>`,

'Modern farmhouse':(d)=>`${rect(0,0,380,230,'#f7f6f2')}<g stroke="#e0ddd4" stroke-width="1.5">${range(12).map((i)=>`<path d="M0 ${12+i*14}h380"/>`).join('')}</g>
<path d="M290 24h80" stroke="#2b2b2b" stroke-width="3"/><g transform="translate(296 28)">${rect(0,0,70,142,'#b08a60')}<g stroke="#8a6a46" stroke-width="1.5">${[14,28,42,56].map(x=>`<path d="M${x} 0v142"/>`).join('')}</g><path d="M4 4l62 134M66 4l-62 134" stroke="#9a7650" stroke-width="7"/><rect x="2" y="2" width="66" height="138" fill="none" stroke="#9a7650" stroke-width="5"/><circle cx="10" cy="0" r="3" fill="#2b2b2b"/><circle cx="60" cy="0" r="3" fill="#2b2b2b"/><path d="M10 70v20" stroke="#2b2b2b" stroke-width="3"/></g>
${planks('#a07a52')}${flatRug(60,270,182,'#d8d2c6','#2b2b2b',`<path d="M60 196h234" stroke="#2b2b2b" stroke-width="2"/>`)}
<circle cx="170" cy="62" r="28" fill="${d.gradient('#e9eef0','#c9d0d2')}" stroke="#2b2b2b" stroke-width="5"/>
<g fill="none" stroke="#2b2b2b" stroke-width="4"><path d="M90 170V98M250 170V98M90 104h160M90 132h160"/>${[114,138,162,186,210,234].map(x=>`<path d="M${x} 104v28" stroke-width="2.5"/>`).join('')}</g>
${bed(94,152,{duvet:'#fbfaf7',skirt:'#e9e5dc',pillows:['#fbfaf7','#d8d2c6','#6b5a48'],throwFill:d.pattern(12,12,`${rect(0,0,12,12,'#e9e5dc')}<path d="M0 6h12M6 0v12" stroke="#2b2b2b" stroke-width="1"/>`)})}
${rect(110,160,120,10,'#a07a52')}<path d="M116 170v10M224 170v10" stroke="#8a6a46" stroke-width="4"/>
${nightstand(28,170,44,40,'#f7f6f2')}<path d="M28 130h44" stroke="#a07a52" stroke-width="5"/><g transform="translate(50 130)"><path d="M-9 0l2 -16h14l2 16z" fill="#a6aaad"/><path d="M-9 -12h18" stroke="#8a8e90"/><path d="M0 -16q-4 -14 -12 -20M0 -16q2 -16 10 -22M0 -16v-24" stroke="#7a8a78" stroke-width="1.5" fill="none"/>${[[-12,-36],[10,-38],[0,-40],[-6,-26],[6,-28]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3" fill="#9fb0a0"/>`).join('')}</g>
<path d="M170 0v20" stroke="#2b2b2b" stroke-width="1.5"/>`,

'Coastal':(d)=>`${rect(0,0,380,230,'#eef4f6')}${windowView(240,34,100,96,{frame:'#fff',sky:d.gradient('#9fd0e6','#e6f4f8'),mull:'cross',view:`${rect(240,92,100,38,'#4f93b8')}<path d="M240 92h100" stroke="#fff" stroke-width="1.5"/><circle cx="310" cy="66" r="8" fill="#fff6d0"/>`,curtain:'#ffffff',rod:'#c4b08a'})}
${planks('#d9c8a8')}${ovalRug(180,198,140,18,'#d9c59a','#b89f70')}<g stroke="#b89f70" stroke-width="1">${range(8).map((i)=>`<ellipse cx="180" cy="198" rx="${20+i*15}" ry="${3+i*1.8}" fill="none"/>`).join('')}</g>
<path d="M98 136V90q0 -14 14 -14h140q14 0 14 14v46z" fill="#c9a66b"/><g stroke="#a8854a" stroke-width="1.5">${range(9).map((i)=>`<path d="M${104+i*18} 80l12 54M${116+i*18} 80l-12 54"/>`).join('')}</g><path d="M98 136V90q0 -14 14 -14h140q14 0 14 14v46" stroke="#a8854a" stroke-width="4" fill="none"/>
${bed(100,170,{duvet:d.pattern(12,12,`${rect(0,0,12,6,'#fff')}${rect(0,6,12,6,'#2f5d8a')}`),skirt:'#fff',pillows:['#fff','#7fb3c8','#2f5d8a','#fff'],throwFill:'#fff'})}
${pictureFrame(150,30,60,36,'#e8dcc2',`${rect(0,0,60,36,'#fff')}<path d="M30 32q-4 -12 -14 -18M30 32q0 -14 4 -24M30 32q6 -10 14 -14M22 20l-6 -4M34 16l4 -6" stroke="#e07a5f" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
${nightstand(30,170,44,38,'#fff')}${tableLamp(52,132,d.gradient('#cfe6ef','#7fb3c8'),'#fff')}
<g transform="translate(350 170)"><path d="M-14 0l-2 -26h32l-2 26z" fill="#c9a66b"/><g stroke="#a8854a"><path d="M-15 -18h30M-15 -9h30"/></g>${shadow(0,1,16,3)}</g><path d="M90 166l-12 -104" stroke="#cdb48a" stroke-width="5" stroke-linecap="round"/><ellipse cx="77" cy="56" rx="6" ry="14" fill="#cdb48a" transform="rotate(-7 77 56)"/>`,

'Cottagecore':(d)=>`${rect(0,0,380,230,d.pattern(30,30,`${rect(0,0,30,30,'#f3ead8')}<circle cx="8" cy="8" r="4" fill="#d9a5a0"/><circle cx="8" cy="8" r="1.5" fill="#e8c46a"/><path d="M12 10q6 2 6 8" stroke="#9cb07a" stroke-width="1.5" fill="none"/><circle cx="23" cy="22" r="3" fill="#b5c4e0"/><circle cx="23" cy="22" r="1" fill="#fff"/>`))}
${windowView(250,40,80,80,{frame:'#fff',mull:'grid',n:3,m:3,sky:d.gradient('#cfe3c4','#f1f5e8'),view:`<path d="M250 120q20 -24 40 -10q20 -16 40 -4v14z" fill="#9cb07a"/>`})}<path d="M244 82q46 18 92 0v-6h-92z" fill="#fff"/><path d="M244 84q5 4 10 0q5 4 10 0q5 4 10 0q5 4 10 0q5 4 10 0q5 4 10 0q5 4 10 0q5 4 10 0q5 4 10 0" stroke="#e5c3c3" stroke-width="2" fill="none"/>
<path d="M30 14h70" stroke="#9c7a55" stroke-width="3"/>${[40,56,72,88].map((x,i)=>`<path d="M${x} 14v${10+i%2*6}" stroke="#9c7a55"/><path d="M${x} ${24+i%2*6}l-6 22h12z" fill="${['#c98a8a','#e8c46a','#b5a0c8','#c9d6b0'][i]}"/>`).join('')}
${planks('#9c7a55')}<ellipse cx="190" cy="198" rx="140" ry="18" fill="#c9d6b0"/>${range(5).map((i)=>`<ellipse cx="190" cy="198" rx="${130-i*24}" ry="${16-i*3}" fill="none" stroke="${['#d9a5a0','#e8c46a','#6a7d55','#d9a5a0','#e8c46a'][i]}" stroke-width="3"/>`).join('')}
<path d="M100 136V92q90 -30 180 0v44z" fill="#e9e1d0"/><path d="M110 130V98q80 -22 160 0v32z" fill="none" stroke="#c9d6b0" stroke-width="3"/>
${bed(100,180,{duvet:d.pattern(36,30,`${rect(0,0,18,15,'#d9a5a0')}${rect(18,0,18,15,'#f3ead8')}${rect(0,15,18,15,'#c9d6b0')}${rect(18,15,18,15,'#e8c46a')}<path d="M0 0h36v30h-36z" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/>`),skirt:'#fff',pillows:['#fff','#d9a5a0','#fff'],pattern:`<path d="M100 154q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0q5 5 10 0" stroke="#fff" stroke-width="2" fill="none"/>`})}
${nightstand(30,170,46,40,'#b9cfa8')}<ellipse cx="53" cy="130" rx="20" ry="3" fill="#fff"/><path d="M42 130q-2 -10 4 -12h10q6 2 4 12z" fill="#fff" stroke="#d9a5a0"/><path d="M60 122q6 0 4 6" stroke="#d9a5a0" fill="none"/><path d="M60 130h-2" />
<g transform="translate(340 170)"><path d="M-20 0l-4 -26h48l-4 26z" fill="#c9a26b"/><path d="M-22 -26q22 -26 44 0" stroke="#a7834f" stroke-width="3" fill="none"/><g stroke="#a7834f">${[-18,-9,0,9,18].map(a=>`<path d="M${a} -24v22"/>`).join('')}</g>${shadow(0,1,24,3)}</g>`,

'Dark academia':(d)=>`${rect(0,0,380,230,'#2d2a24')}<g>${[0,1,2,3].map(r=>rect(0,34+r*36,380,6,'#3a2418')+books(4,34+r*36,370,['#5a3a26','#2e4636','#6b1f2a','#8a6a3a','#3a3a46','#a08a5a'])).join('')}</g>${rect(0,0,380,8,'#3a2418')}${[0,126,252,374].map(x=>rect(x,0,6,170,'#3a2418')).join('')}
${planks('#3a2418')}${flatRug(60,300,182,'#6b1f2a','#b8923e',`<g fill="#2e4636">${[110,170,230].map(x=>`<path d="M${x} 205l16 -8 16 8 -16 8z"/>`).join('')}</g>`)}
<g transform="translate(90 170)">${shadow(0,2,56,5)}<path d="M-50 -30q-8 -40 6 -52h88q14 12 6 52z" fill="#5a2e1e"/>${[-36,-18,0,18,36].map(x=>[-70,-56,-42].map(y=>`<circle cx="${x+(y==-56?9:0)}" cy="${y}" r="1.6" fill="#2a160e"/>`).join('')).join('')}<path d="M-56 -36q-12 0 -10 14v22h18v-36zM56 -36q12 0 10 14v22h-18v-36z" fill="#6a3824"/><rect x="-44" y="-36" width="88" height="20" rx="4" fill="#6a3824"/><path d="M-62 0v8M62 0v8" stroke="#2a160e" stroke-width="5"/><path d="M10 -82h28v60h-28z" fill="${d.pattern(10,10,`${rect(0,0,10,10,'#2e4636')}<path d="M0 3h10M3 0v10" stroke="#b8923e" stroke-width="1.2"/><path d="M0 7h10M7 0v10" stroke="#6b1f2a" stroke-width="1.5"/>`)}"/></g>
<g transform="translate(250 170)">${rect(-50,-44,100,6,'#4a2c1a')}<path d="M-44 -38v38M44 -38v38" stroke="#4a2c1a" stroke-width="5"/>${shadow(0,2,54,4)}
<path d="M-30 -44v-26M-38 -44h16" stroke="#b8923e" stroke-width="3"/><path d="M-44 -70h28q2 -10 -14 -12q-16 2 -14 12z" fill="#1f5c3a"/><circle cx="-30" cy="-66" r="10" fill="#ffd27a" opacity=".18"/>
<circle cx="8" cy="-64" r="14" fill="#7a8a6a"/><path d="M-4 -70q12 4 22 -6M-2 -58q10 -6 22 2" stroke="#b8923e" stroke-width="1.2" fill="none"/><path d="M8 -50v6M0 -44h16" stroke="#b8923e" stroke-width="3"/><path d="M-8 -64a16 16 0 0 0 32 0" stroke="#b8923e" stroke-width="1.5" fill="none"/>
<path d="M32 -44h16v-4h-4v-10q4 -6 0 -14q-4 -8 -8 0q-4 8 0 14v10h-4z" fill="#d9d2c4"/>${rect(-10,-50,30,6,'#6b1f2a')}${rect(-8,-56,26,6,'#2e4636')}</g>
<g transform="translate(350 170)">${rect(-6,-34,12,34,'#4a2c1a')}${rect(-12,-6,24,6,'#4a2c1a')}${rect(-4,-48,8,14,'#efe6d2')}<path d="M0 -56q-4 6 0 8q4 -2 0 -8" fill="#f2b33a"/><circle cx="0" cy="-52" r="16" fill="#ffd27a" opacity=".14"/></g>`,
'Bauhaus':(d)=>`${rect(0,0,380,230,'#f2efe8')}${rect(0,0,380,10,'#111111')}
${windowView(236,28,104,112,{frame:'#111111',mull:'grid',n:3,m:3,sky:d.gradient('#cfdbe4','#f4f4f0')})}
${pictureFrame(40,40,84,56,'#111111',`${rect(0,0,84,56,'#f7f5f0')}<circle cx="24" cy="24" r="14" fill="#d7262e"/>${rect(44,8,30,30,'#1f4fa0')}<path d="M10 54l18 -16 18 16z" fill="#f2c230"/><path d="M0 46h84M58 0v56" stroke="#111111" stroke-width="2"/>`)}
${planks('#cfc7b6')}${rect(60,184,240,34,'#f7f5f0','stroke="#111111" stroke-width="2"')}<circle cx="110" cy="201" r="12" fill="#d7262e"/>${rect(166,189,24,24,'#1f4fa0')}<path d="M234 213l14 -24 14 24z" fill="#f2c230"/>
<path d="M100 170V118M270 170V118M100 122h170M100 136h170" stroke="#b9bcbf" stroke-width="4" fill="none" stroke-linecap="round"/>
${bed(104,162,{duvet:'#f7f5f0',skirt:'#111111',pillows:['#f7f5f0','#d7262e'],throwFill:'#1f4fa0'})}
<path d="M190 10v30" stroke="#111111" stroke-width="1.5"/><circle cx="190" cy="48" r="11" fill="#fff8e0" stroke="#d6d2c8"/>
${rect(30,140,40,30,'#111111')}${rect(30,140,40,4,'#ffffff','opacity=".2"')}${shadow(50,171,24,3)}<path d="M44 140v-18M44 122l14 -10" stroke="#111111" stroke-width="2.5" fill="none"/><path d="M52 104h16l-4 10h-8z" fill="#f2c230"/>
<g transform="translate(330 170)">${shadow(0,1,30,3)}<path d="M-24 0v-30h44v30M-24 -30l-6 -30M20 -30l6 -30M-30 -60h56" stroke="#b9bcbf" stroke-width="3" fill="none" stroke-linecap="round"/>${rect(-24,-34,44,7,'#111111')}${rect(-28,-60,52,9,'#111111')}${rect(-30,-46,8,4,'#111111')}${rect(22,-46,8,4,'#111111')}</g>`,

'Art Nouveau':(d)=>`${rect(0,0,380,230,'#e9dfc7')}<g fill="none" stroke="#b5c09a" stroke-width="2">${range(7).map((i)=>`<path d="M${i*60} 0q30 40 0 80t0 80" opacity=".7"/>`).join('')}</g>${rect(0,0,380,12,'#4f5e3a')}<path d="M0 12q95 18 190 0t190 0" stroke="#b5883e" stroke-width="2" fill="none"/>
${windowView(254,34,76,108,{arch:true,frame:'#4f5e3a',mull:'none',sky:d.gradient('#d9e6c9','#f3ecd8'),view:`<path d="M292 142V80M292 100q-20 -10 -24 -34M292 100q20 -10 24 -34M292 120q-16 -6 -26 -20M292 120q16 -6 26 -20" stroke="#4f5e3a" stroke-width="3" fill="none"/><circle cx="268" cy="64" r="7" fill="#c47a5a" opacity=".85"/><circle cx="316" cy="64" r="7" fill="#7a9ab0" opacity=".85"/><circle cx="292" cy="58" r="8" fill="#d9b44a" opacity=".85"/>`})}
${planks('#8a5a34')}${ovalRug(184,200,140,18,'#7a8b4f','#d9c08a','#b5883e')}
<path d="M96 138V96q10 -40 46 -36q12 -26 46 -20q34 -6 46 20q36 -4 46 36v42z" fill="#6b4a2b"/><path d="M110 136V100q12 -30 40 -26q10 -20 38 -14q28 -6 38 14q28 -4 40 26v36" fill="none" stroke="#b5883e" stroke-width="2.5"/><path d="M188 60q-14 22 0 42q14 20 0 34" stroke="#b5883e" stroke-width="2" fill="none"/>
${bed(100,176,{duvet:'#e3d6b4',skirt:'#4f5e3a',pillows:['#b5883e','#e9dfc7','#8a4b2f'],throwFill:'#7a8b4f',throwPattern:`<path d="M200 137q12 8 0 15q-12 7 0 13M230 137q12 8 0 15q-12 7 0 13" stroke="#d9c08a" stroke-width="2" fill="none"/>`})}
${nightstand(28,170,46,40,'#5a3a22')}<g transform="translate(51 130)"><path d="M-2 0v-22M-8 0h16" stroke="#3a2a1c" stroke-width="3"/><path d="M-20 -22q20 -30 40 0z" fill="#d9b44a"/><path d="M-20 -22q20 -30 40 0" fill="none" stroke="#3a2a1c" stroke-width="1.5"/><path d="M-12 -24q4 -14 12 -18M0 -42v18M12 -24q-4 -14 -12 -18" stroke="#3a2a1c" stroke-width="1"/><circle r="22" cy="-26" fill="#ffd98a" opacity=".18"/></g>
<g transform="translate(345 170)">${shadow(0,1,16,3)}<path d="M-10 0q-6 -20 4 -32q-8 -8 0 -16h12q8 8 0 16q10 12 4 32z" fill="#4f5e3a"/><path d="M0 -48q-10 -26 -22 -34M0 -48q4 -30 16 -40M0 -48q14 -18 24 -20" stroke="#5f7d3d" stroke-width="2" fill="none"/><circle cx="-22" cy="-82" r="5" fill="#f1e8d0"/><circle cx="16" cy="-88" r="5" fill="#f1e8d0"/><circle cx="24" cy="-68" r="4" fill="#f1e8d0"/></g>`,

'1970s':(d)=>`${rect(0,0,380,230,'#7a5230')}<g stroke="#5e3d22" stroke-width="2">${range(19).map((i)=>`<path d="M${10+i*20} 0v170"/>`).join('')}</g>
<g fill="none" stroke-width="12"><path d="M-10 110q120 -60 220 -20t180 -30" stroke="#e2c48a"/><path d="M-10 124q120 -60 220 -20t180 -30" stroke="#c8862e"/><path d="M-10 138q120 -60 220 -20t180 -30" stroke="#b5532a"/></g>
${rect(0,170,380,60,d.gradient('#b5532a','#8e3f20'))}<g stroke="#d96a3a" stroke-width="1.5" stroke-linecap="round">${range(60).map((i)=>`<path d="M${(i*37)%380} ${176+((i*13)%50)}l${i%2?3:-3} -5"/>`).join('')}</g>
<path d="M96 136V96q0 -26 26 -26h120q26 0 26 26v40z" fill="#8a8a2e"/>${range(5).map((i)=>`<path d="M${120+i*26} 76v58" stroke="#6f6f22" stroke-width="3"/>`).join('')}
${bed(100,172,{duvet:'#c8862e',skirt:'#3a2a1c',pillows:['#e2c48a','#b5532a','#8a8a2e'],throwFill:'#e2c48a',throwPattern:`<path d="M199 140h80M199 148h80M199 156h80" stroke="#b5532a" stroke-width="3"/>`})}
<path d="M190 0v26" stroke="#3a2a1c" stroke-width="2"/><circle cx="190" cy="44" r="18" fill="#5a3a24"/><circle cx="190" cy="44" r="18" fill="#ffcf80" opacity=".25"/><ellipse cx="190" cy="58" rx="10" ry="3" fill="#ffd98a"/>
${nightstand(26,170,48,36,'#4a321c')}<g transform="translate(50 134)"><path d="M-6 0l3 -10h6l3 10z" fill="#c9a13d"/><path d="M-4 -10q-4 -18 0 -30h8q4 12 0 30z" fill="#b5532a" opacity=".85"/><ellipse cx="0" cy="-24" rx="2.5" ry="4" fill="#ffd23f"/><ellipse cx="1" cy="-16" rx="2" ry="3" fill="#ffd23f"/><path d="M-4 -40l2 -6h4l2 6z" fill="#c9a13d"/></g>
<g transform="translate(330 170)">${shadow(0,2,36,4)}<path d="M-30 -10q-6 -36 30 -40q36 4 30 40z" fill="#e2c48a"/><path d="M-34 -10h68v10h-68z" fill="#c8862e"/><ellipse cx="0" cy="-30" rx="18" ry="10" fill="#c8862e"/></g>`,

'Wabi-sabi':(d)=>`${rect(0,0,380,230,'#d8cfc0')}<g fill="#c9bfae" opacity=".55">${[[40,30,40],[150,70,60],[300,40,50],[230,120,40],[80,120,30]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.6}"/>`).join('')}</g><path d="M0 0h380v14h-380z" fill="#5a4a38"/><path d="M0 14q190 6 380 0" stroke="#3e3a33" stroke-width="2" fill="none"/>
${windowView(250,40,80,80,{frame:'#6b5a46',mull:'cross',sky:d.gradient('#e8e2d4','#f4f0e6')})}<path d="M246 40h88" stroke="#6b5a46" stroke-width="2"/>
${planks('#6b5a46')}${rect(70,182,230,36,'#bfb29a')}<g stroke="#a89a85" stroke-width="1">${range(12).map((i)=>`<path d="M${76+i*19} 182v36"/>`).join('')}</g>
${rect(92,152,190,18,'#8c7b5e','rx="3"')}${rect(96,138,182,16,'#e6ddcc','rx="5"')}${rect(170,138,108,16,'#a89a85','rx="5"')}<rect x="104" y="126" width="46" height="14" rx="6" fill="#efe9df"/>${shadow(188,171,96,4)}
${pictureFrame(120,44,70,50,'#8c7b5e',`${rect(0,0,70,50,'#efe9df')}<path d="M10 40q14 -30 26 -10q10 -18 24 4" stroke="#3e3a33" stroke-width="2.5" fill="none"/>`)}
<g transform="translate(46 170)">${shadow(0,1,16,3)}<path d="M-12 0q-6 -16 2 -30q6 -6 2 -12h10q-2 6 4 12q8 14 2 30z" fill="#8c7b5e"/><path d="M-6 -30q4 6 10 2" stroke="#3e3a33" stroke-width="1"/><path d="M0 -42q-6 -24 -18 -40M0 -42q6 -18 16 -26" stroke="#3e3a33" stroke-width="1.5" fill="none"/><circle cx="-18" cy="-82" r="2.5" fill="#efe9df"/><circle cx="16" cy="-68" r="2" fill="#efe9df"/></g>
<g transform="translate(330 170)">${rect(-22,-22,44,22,'#6b5a46','rx="2"')}${shadow(0,1,26,3)}<path d="M-14 -22q14 -14 28 0z" fill="#d8cfc0"/><path d="M-14 -22q14 -14 28 0" fill="none" stroke="#3e3a33" stroke-width="1"/><path d="M-6 -30l4 4 2 -2 4 5" stroke="#c9a13d" stroke-width="1.5" fill="none"/></g>`
};
