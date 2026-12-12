import {wrapLabel} from './study-tools.mjs';
export function drawDiagram(d,solved=false){
 const NS="http://www.w3.org/2000/svg";
 const make=(tag,attrs={},str)=>{const x=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,String(v));if(str!=null)x.textContent=str;return x};
 const fig=document.createElement("figure");fig.className="pathdiagram";const svg=make("svg",{viewBox:"0 0 368 240",role:"img",preserveAspectRatio:"xMidYMid meet","aria-label":"Biochemistry schematic"});fig.append(svg);
 const ink="var(--diagram-ink,#20473a)",green="var(--diagram-green,#22845c)",blue="var(--diagram-blue,#286bb0)",soft="var(--diagram-soft,#eff6f0)",line="var(--diagram-line,#bad4c4)",orange="var(--diagram-orange,#a76217)";
 const append=(tag,attr,txt)=>{const x=make(tag,attr,txt);svg.append(x);return x};
 const text=(x,y,str,attrs={})=>append("text",{x,y,fill:ink,"font-size":12,"text-anchor":"middle","font-family":"system-ui,sans-serif",...attrs},str);
 const multiline=(x,y,str,max,attrs={},lh=15)=>{const lines=wrapLabel(str,max);lines.forEach((v,i)=>text(x,y+(i-(lines.length-1)/2)*lh,v,attrs));return lines.length};
 if(d.layout==="plot"){
  const x0=53,y0=181,w=277,h=145;svg.setAttribute("viewBox","0 0 368 232");
  const point=(x,y)=>[x0+x*w,y0-y*h];
  const seg=(x1,y1,x2,y2,attrs={})=>append("line",{x1,y1,x2,y2,stroke:ink,"stroke-width":1.4,...attrs});
  const dash=(xa,ya,xb,yb)=>{let [x1,y1]=point(xa,ya),[x2,y2]=point(xb,yb);seg(x1,y1,x2,y2,{stroke:"var(--diagram-guide,#809b8c)","stroke-dasharray":"4 4"})};
  const curve=(fn,col,dashed=false)=>{let p=[];for(let i=0;i<=100;i++){const x=i/100,[px,py]=point(x,fn(x));p.push(`${i?"L":"M"}${px.toFixed(2)} ${py.toFixed(2)}`)}append("path",{d:p.join(" "),fill:"none",stroke:col,"stroke-width":3,"stroke-linecap":"round",...(dashed?{"stroke-dasharray":"6 4"}:{})})};
  seg(x0,y0,x0+w+7,y0);seg(x0,y0,x0,y0-h-5);text(x0-9,y0+15,"0",{"font-size":10});const yLabel=d.plot==="oxygen"?"O₂ saturation":d.plot==="beer"?"Absorbance":"Reaction velocity";const xLabel=d.plot==="oxygen"?"pO₂":d.plot==="beer"?"Concentration":"Substrate concentration [S]";text(x0+w/2,215,xLabel,{"font-size":11});text(16,y0-h/2,yLabel,{"font-size":11,transform:`rotate(-90 16 ${y0-h/2})`});
  if(d.plot==="mm"||d.plot==="km"){
   const mm=(x,k,v=1)=>v*(x*12)/(k+x*12);const a=x=>mm(x,1.6);
   dash(0,1,1,1);text(x0+4,y0-h-8,"Vmax",{"font-size":10,"text-anchor":"start"});
   if(d.plot==="km"){curve(a,green);const k=1.6/12;dash(0,.5,k,.5);dash(k,.5,k,0);text(x0-5,y0-h*.5+4,"½",{"font-size":10,"text-anchor":"end"});text(x0+k*w,y0+17,"X",{"font-weight":"bold",fill:orange});svg.setAttribute("aria-label","Schematic Michaelis–Menten curve. A dashed guide extends from half Vmax to X on the substrate axis.")}
   else {const b=d.variant==="competitive"?x=>mm(x,4):x=>mm(x,1.6,.52);curve(a,green);curve(b,blue,true);const label=(fn,x,str,col)=>{const [px,py]=point(x,fn(x));text(px+10,py-7,str,{"font-weight":700,fill:col})};label(a,.73,"A",green);label(b,.73,"B",blue);if(d.variant==="noncompetitive")dash(0,.52,1,.52);svg.setAttribute("aria-label",d.variant==="competitive"?"Two saturation curves: A solid, B dashed and shifted right, both approach the same maximum.":"Two saturation curves: A solid with a higher maximum, B dashed with a lower maximum.")}
  }else if(d.plot==="oxygen"){const hill=(x,p)=>Math.pow(x*100,2.7)/(Math.pow(p,2.7)+Math.pow(x*100,2.7));const a=x=>hill(x,20),b=x=>hill(x,35);curve(a,green);curve(b,blue,true);for(const [fn,str,col] of [[a,"A",green],[b,"B",blue]]){const [px,py]=point(.46,fn(.46));text(px+10,py-8,str,{"font-weight":700,fill:col})}text(x0-5,y0-h+4,"100%",{"font-size":9,"text-anchor":"end"});svg.setAttribute("aria-label","Two sigmoidal oxygen saturation curves, A on the left and B on the right.")}
  else {curve(x=>.88*x,green);for(const x of [.2,.4,.6,.8,1]){const [px,py]=point(x,.88*x);append("circle",{cx:px,cy:py,r:3.4,fill:green})}svg.setAttribute("aria-label","Absorbance versus concentration calibration plot, a straight line through the origin.")}
  return fig
 }
 const nodes=(d.nodes||[]).map((v,i)=>solved&&i===d.answerNode?d.solution:v);const isUnknown=i=>!solved&&i===d.answerNode;
 svg.setAttribute("aria-label",`${d.layout==="cycle"?"Cycle":"Pathway"}: ${nodes.map((v,i)=>(i&&d.arrows?.[i-1]?d.arrows[i-1]+" → ":"")+v).join(" → ")}${d.layout==="cycle"?" → back to start":""}`);
 const defs=make("defs");const marker=make("marker",{id:"bio-arrow",viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:6,markerHeight:6,orient:"auto-start-reverse"});marker.append(make("path",{d:"M0 0L10 5L0 10Z",fill:green}));defs.append(marker);svg.append(defs);
 const arrow=(x1,y1,x2,y2)=>append("line",{x1,y1,x2,y2,stroke:green,"stroke-width":1.8,"marker-end":"url(#bio-arrow)"});
 const node=(x,y,w,h,i,max)=>{const hi=isUnknown(i);append("rect",{x,y,width:w,height:h,rx:9,fill:hi?"var(--diagram-unknown,#fff3db)":soft,stroke:hi?orange:line,"stroke-width":hi?2:1.2});multiline(x+w/2,y+h/2+4,nodes[i],max,{"font-size":d.layout==="cycle"?11:12.5,"font-weight":hi?800:650,fill:hi?orange:ink},14)};
 if(d.layout==="cycle"&&nodes.length>=3){
  svg.setAttribute("viewBox","0 0 368 368");const w=91,h=43,rad=131;const pos=nodes.map((_,i)=>{const a=-Math.PI/2+2*Math.PI*i/nodes.length;return [184+rad*Math.cos(a),184+rad*Math.sin(a)]});
  for(let i=0;i<pos.length;i++){const [a,b]=pos[i],[c,e]=pos[(i+1)%pos.length],dx=c-a,dy=e-b;const k=Math.min((w/2+3)/(Math.abs(dx)||.0001),(h/2+3)/(Math.abs(dy)||.0001));arrow(a+dx*k,b+dy*k,c-dx*k,e-dy*k)}
  pos.forEach(([x,y],i)=>node(x-w/2,y-h/2,w,h,i,14));text(184,177,"↻",{"font-size":30,fill:green});text(184,195,"Cycle",{"font-size":11,fill:"var(--diagram-muted,#547766)"});
 }else{
  let y=12;const w=322,x=23;
  for(let i=0;i<nodes.length;i++){let h=Math.max(42,wrapLabel(nodes[i],41).length*15+14);node(x,y,w,h,i,41);y+=h;
   if(i<nodes.length-1){const label=d.arrows?.[i]||"";const gap=Math.max(32,wrapLabel(label,34).length*14+16);const ax=label?49:184;arrow(ax,y+3,ax,y+gap-3);if(label)multiline(67,y+gap/2+4,label,34,{"text-anchor":"start","font-size":11,fill:"var(--diagram-enzyme,#377655)"},14);y+=gap}}
  svg.setAttribute("viewBox",`0 0 368 ${y+12}`);
 }
 return fig
}
