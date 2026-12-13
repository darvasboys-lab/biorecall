import {dueOrder} from './scheduler.mjs';
import {hasMnemonic,prioritizeMnemonicDue} from './mnemonic.mjs';
export function seenAt(c,seen,progress){return Math.max(Number(seen[c.id]?.last)||0,Number(progress[c.id]?.last)||0)}
export function wasShown(c,seen,progress){return !!seen[c.id]||!!progress[c.id]}
export function recordDisplay(seen,id,now=Date.now()){return {...seen,[id]:{count:(seen[id]?.count||0)+1,last:now}}}
export function cleanSeen(source,cards){const out={};if(!source||typeof source!=="object")return out;for(const c of cards){const x=source[c.id];if(x&&Number.isFinite(x.last)&&x.last>=0&&Number.isInteger(x.count)&&x.count>0)out[c.id]={last:x.last,count:x.count}}return out}
export function spreadFresh(items,all,seen,progress){
 const key=c=>c.chapter+":"+(c.pathway||c.topic||"General"),groups=new Map(),stats=new Map();
 for(const c of all){const k=key(c),s=stats.get(k)||{total:0,seen:0};s.total++;if(wasShown(c,seen,progress))s.seen++;stats.set(k,s)}
 for(const c of items){const k=key(c);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(c)}
 const result=[];let previous="";
 while(groups.size){const keys=[...groups.keys()];keys.sort((a,b)=>{const x=stats.get(a),y=stats.get(b);return Number(a===previous)-Number(b===previous)||(x.seen/x.total-y.seen/y.total)||a.localeCompare(b)});const k=keys[0],group=groups.get(k);result.push(group.shift());stats.get(k).seen++;previous=k;if(!group.length)groups.delete(k)}
 return result
}
export function rotationQueue(scope,requested,progress,seen,limit,now=Date.now(),early=false,notes={}){
 const allowed=new Set(scope.map(c=>c.id)),want=requested.filter(c=>allowed.has(c.id)),due=prioritizeMnemonicDue(dueOrder(scope,progress,now),progress,notes),used=new Set(due.map(c=>c.id));
 const remaining=want.filter(c=>!used.has(c.id)),unseen=remaining.filter(c=>!wasShown(c,seen,progress)),viewed=remaining.filter(c=>!progress[c.id]&&wasShown(c,seen,progress)).sort((a,b)=>seenAt(a,seen,progress)-seenAt(b,seen,progress));
 const ahead=early?remaining.filter(c=>!!progress[c.id]).sort((a,b)=>Number(hasMnemonic(notes,b.id))-Number(hasMnemonic(notes,a.id))||seenAt(a,seen,progress)-seenAt(b,seen,progress)):[];return [...due,...spreadFresh(unseen,want,seen,progress),...viewed,...ahead].slice(0,limit)
}
