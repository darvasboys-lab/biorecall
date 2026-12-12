export function milestones(cards,progress,previous={}){
 const valid=new Set(cards.map(c=>c.id)),order=[],seen=new Set();
 const take=id=>{if(valid.has(id)&&!seen.has(id)){order.push(id);seen.add(id)}};
 if(Array.isArray(previous?.order))previous.order.forEach(take);
 cards.filter(c=>{const p=progress[c.id];return p&&(Number.isFinite(p.firstLearned)||p.stage>0||["Good","Easy"].includes(p.lastRating))}).sort((a,b)=>(progress[a.id].firstLearned??progress[a.id].last??0)-(progress[b.id].firstLearned??progress[b.id].last??0)||a.id.localeCompare(b.id)).forEach(c=>take(c.id));
 const batches={};for(let i=0;i+100<=order.length;i+=100){const key=String(i/100+1),ids=order.slice(i,i+100),old=previous?.batches?.[key];const match=Array.isArray(old?.ids)&&old.ids.length===100&&old.ids.every((x,j)=>x===ids[j]);const answers={};if(match)for(const id of ids){if(typeof old.answers?.[id]==="boolean")answers[id]=old.answers[id]}const count=Object.keys(answers).length;const status=count===100?"complete":match&&["deferred","active"].includes(old.status)?old.status:"ready";batches[key]={ids,answers,status};}
 return {order,batches}
}
export function checkpointResult(batch){const values=Object.values(batch.answers||{});return {answered:values.length,correct:values.filter(x=>x===true).length,total:batch.ids.length}}
export function checkpointAnswer(batch,id,correct){if(!batch.ids.includes(id)||Object.hasOwn(batch.answers,id))return batch;const answers={...batch.answers,[id]:!!correct};return {...batch,answers,status:Object.keys(answers).length===batch.ids.length?"complete":"active"}}
export function checkpointRemaining(batch){return batch.ids.filter(id=>!Object.hasOwn(batch.answers,id))}
export function nextCheckpoint(state,automatic=false){const entries=Object.entries(state.batches);return entries.find(([,b])=>automatic?b.status==="ready":b.status==="active")?.[0]??(!automatic?entries.find(([,b])=>["ready","deferred"].includes(b.status))?.[0]:undefined)}
