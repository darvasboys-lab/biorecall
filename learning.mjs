export function masteryScore(p,now=Date.now()){
 if(!p||p.lastRating==="Again")return 0;
 const stage=Math.min(7,Math.max(0,Number(p.stage)||0)),levels=[12,28,43,59,72,84,93,100];
 let score=levels[stage];if(p.lastRating==="Hard")score=Math.min(score,18);
 if(Number.isFinite(p.due)&&p.due<now){const interval=Math.max(600000,p.due-(p.last??p.due-86400000));score*=Math.max(.45,Math.exp(-(now-p.due)/interval*.22))}
 return Math.round(score)
}
export function conceptKey(c){return c.concept?`concept:${c.concept}`:`topic:${c.chapter}:${c.pathway||c.topic}`}
export function groupMastery(cards,progress,now=Date.now()){
 const groups=new Map();for(const c of cards){const key=conceptKey(c);if(!groups.has(key))groups.set(key,{key,label:c.concept?c.concept.toUpperCase():c.topic,chapter:c.chapter,total:0,seen:0,sum:0,due:0});const g=groups.get(key),p=progress[c.id];g.total++;g.seen+=p?1:0;g.sum+=masteryScore(p,now);g.due+=p&&p.due<=now?1:0}
 return [...groups.values()].map(g=>({...g,score:Math.round(g.sum/g.total)})).sort((a,b)=>Number(b.seen>0)-Number(a.seen>0)||a.score-b.score||b.due-a.due||a.label.localeCompare(b.label))
}
export function prioritizeVariants(requested,all,progress){
 const weak=new Set(all.filter(c=>progress[c.id]&&["Again","Hard"].includes(progress[c.id].lastRating)).map(conceptKey));return [...requested].sort((a,b)=>Number(weak.has(conceptKey(b)))-Number(weak.has(conceptKey(a))))
}
export function adaptCorrect(old,graded,confidence,now=Date.now()){
 if(confidence==="guessed"||confidence==="unsure"){
 const interval=confidence==="guessed"?600000:3600000;const result={...graded,stage:Math.min(old?.stage||0,1),due:Math.min(graded.due,now+interval),lastRating:"Hard",confidence};
 if(!Number.isFinite(old?.firstLearned))delete result.firstLearned;return result
 }return {...graded,confidence:confidence||"unrated"}
}
export function reconstructionAnswers(spec){const pool=spec.mode==="enzymes"?spec.enzymes:spec.nodes;return spec.indices.map(i=>pool[i])}
export function checkReconstruction(spec,values){const expected=reconstructionAnswers(spec);return {total:expected.length,correct:expected.filter((x,i)=>values[i]===x).length,pass:expected.every((x,i)=>values[i]===x)}}
export function cleanPersonal(items,chapters){if(!Array.isArray(items))return [];const allowed=new Set(chapters.map(c=>c.id)),used=new Set();return items.slice(0,500).flatMap(c=>{if(!c||!/^personal-[a-z0-9]{10,40}$/.test(c.id)||used.has(c.id)||!allowed.has(c.chapter)||typeof c.q!=="string"||!c.q.trim()||typeof c.a!=="string"||!c.a.trim())return [];used.add(c.id);const x={id:c.id,chapter:c.chapter,type:"Flashcard",kind:"personal",topic:String(c.topic||"Personal").slice(0,100),q:c.q.slice(0,3000),a:c.a.slice(0,5000),source:String(c.source||"").slice(0,100)};if(typeof c.image==="string"&&c.image.length<=240000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c.image))x.image=c.image;return [x]})}
