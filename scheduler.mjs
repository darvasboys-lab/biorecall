export const DAY=86400000;
export function grade(old,r,now=Date.now()){
 const stage=old?.stage||0,stages=[1,3,7,14,30,60,120];
 let nextStage,delay;
 if(r==='Again'){nextStage=0;delay=10/1440;}
 else if(r==='Hard'){nextStage=Math.max(0,stage-1);delay=1;}
 else if(r==='Good'){nextStage=Math.min(stage+1,stages.length);delay=stages[nextStage-1];}
 else if(r==='Easy'){nextStage=Math.min(stage+2,stages.length);delay=stages[nextStage-1];}
 else throw Error('Unknown rating');
 return {stage:nextStage,due:now+delay*DAY,reviews:(old?.reviews||0)+1,lapses:(old?.lapses||0)+(r==='Again'?1:0),lastRating:r,last:now};
}
export function queue(cards,progress,limit,now=Date.now(),practice=false){
 const due=cards.filter(c=>progress[c.id]&&progress[c.id].due<=now).sort((a,b)=>progress[a.id].due-progress[b.id].due);
 const fresh=cards.filter(c=>!progress[c.id]);
 const later=practice?cards.filter(c=>progress[c.id]?.due>now).sort((a,b)=>progress[a.id].due-progress[b.id].due):[];
 return [...due,...fresh,...later].slice(0,limit);
}