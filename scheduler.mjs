export const DAY=86400000;
export function grade(old,r,now=Date.now()){
 const stage=old?.stage||0,stages=[1,3,7,14,30,60,120],day=86400000;
 let nextStage,delay,due;
 if(r==="Again"){nextStage=0;delay=10/1440}
 else if(r==="Hard"){nextStage=Math.max(0,stage-1);delay=1}
 else if(["Good","Easy"].includes(r)){
  if(old&&["Again","Hard"].includes(old.lastRating)){nextStage=0;delay=10/1440}
  else if(old&&["Good","Easy"].includes(old.lastRating)&&Number.isFinite(old.due)&&old.due>now){nextStage=stage;due=old.due}
  else{nextStage=Math.min(stage+(r==="Easy"?2:1),stages.length);delay=stages[nextStage-1]}
 }else throw Error("Unknown rating");
 return {...old,...(['Good','Easy'].includes(r)&&!Number.isFinite(old?.firstLearned)?{firstLearned:now}:{}),stage:nextStage,due:due??now+delay*day,reviews:(old?.reviews||0)+1,lapses:(old?.lapses||0)+(r==="Again"?1:0),lastRating:r,last:now}
}
export function recordMistake(old,wrongChoice,now=Date.now()){return {...grade(old,"Again",now),lastMistake:now,lastWrong:typeof wrongChoice==="string"?wrongChoice.slice(0,1000):"",mistakeKind:wrongChoice?"MCQ":"Recall"}}
export function isMistake(p){return !!p&&((p.lapses||0)>0||["Again","Hard"].includes(p.lastRating))}
export function isDue(p,now){return !!p&&Number.isFinite(p.due)&&p.due<=now}
export function dueOrder(cards,progress,now){
 const due=cards.filter(c=>isDue(progress[c.id],now));
 const sort=(a,b)=>progress[a.id].due-progress[b.id].due||(progress[b.id].lapses||0)-(progress[a.id].lapses||0);
 const mistakes=due.filter(c=>isMistake(progress[c.id])).sort(sort),other=due.filter(c=>!isMistake(progress[c.id])).sort(sort),out=[];
 while(mistakes.length||other.length){if(mistakes.length)out.push(mistakes.shift());for(let i=0;i<2&&other.length;i++)out.push(other.shift())}
 return out;
}
export function priorityQueue(all,requested,progress,limit,now=Date.now(),practice=false){
 const due=dueOrder(all,progress,now),used=new Set(due.map(c=>c.id));const fresh=requested.filter(c=>!progress[c.id]&&!used.has(c.id));
 const early=practice?requested.filter(c=>progress[c.id]&&!used.has(c.id)).sort((a,b)=>Number(isMistake(progress[b.id]))-Number(isMistake(progress[a.id]))||progress[a.id].due-progress[b.id].due):[];
 return [...due,...fresh,...early].slice(0,limit)
}
export function insertDue(pending,all,progress,sessionIds,since,now=Date.now()){
 const additions=dueOrder(all.filter(c=>!sessionIds.has(c.id)&&progress[c.id]?.due>since),progress,now);
 if(!additions.length)return {pending,added:[]};
 // Keep already queued revision ahead of fresh cards; inject at least one old mistake before fresh.
 const reviews=pending.filter(c=>!!progress[c.id]),fresh=pending.filter(c=>!progress[c.id]);const merged=[];const old=[...reviews],newDue=[...additions];
 while(old.length||newDue.length){if(newDue.length)merged.push(newDue.shift());for(let i=0;i<2&&old.length;i++)merged.push(old.shift())}
 return {pending:[...merged,...fresh],added:additions}
}
export function queue(cards,progress,limit,now=Date.now(),practice=false){
 const due=cards.filter(c=>progress[c.id]&&progress[c.id].due<=now).sort((a,b)=>progress[a.id].due-progress[b.id].due);
 const fresh=cards.filter(c=>!progress[c.id]);
 const later=practice?cards.filter(c=>progress[c.id]?.due>now).sort((a,b)=>progress[a.id].due-progress[b.id].due):[];
 return [...due,...fresh,...later].slice(0,limit);
}
