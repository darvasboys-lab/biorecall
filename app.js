(async function app(){
 const {grade,queue}=await import('./scheduler.mjs');
 const {nextReview,swipeDirection}=await import('./review.mjs');
 const {cardNumber,coverage,sessionCoverage}=await import('./progress.mjs');
 const {formatSearchText,searchURL,pathwayCandidates}=await import('./study-tools.mjs');
 const {drawDiagram}=await import('./diagrams.mjs');
 const {answerState,hapticFeedback}=await import('./feedback.mjs');
 const $=s=>document.querySelector(s),el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
 const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
 const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
 const {chapters,cards}=await fetch('./data.json').then(r=>{if(!r.ok)throw Error('Study bank unavailable');return r.json()});
 let progress=load('br-progress',{}),selected=new Set(load('br-chapters',[3,14,13])),history=load('br-sessions',{}),size=load('br-size',10);
 let run=[],initialTotal=0,revealed=false,correct=false,runCount=0,retries=0,sessionIds=new Set();
 let notes=load('br-notes',{});if(!notes||typeof notes!=='object'||Array.isArray(notes))notes={};
 const date=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const eligible=()=>cards.filter(c=>selected.has(c.chapter));const counts=ch=>cards.filter(c=>c.chapter===ch).length;
 const modes=[['Flashcard','▤','Core concepts'],['MCQ','◉','All multiple choice'],['Diagram MCQ','▧','Visual questions'],['Cycle','↻','Full metabolic cycles'],['Pathway MCQ','⇢','Enzymes, steps and regulation'],['Flowchart','⇣','Stepwise pathways'],['Reaction','⇄','Enzymes and cofactors'],['Weak','◎','Previously missed']];
 function pool(mode){return eligible().filter(c=>mode==='Mixed'||(mode==='Weak'?['Again','Hard'].includes(progress[c.id]?.lastRating):mode==='Diagram MCQ'?c.type==='MCQ'&&c.kind==='diagram':mode==='Pathway MCQ'?c.type==='MCQ'&&!!c.pathway:c.type===mode))}
 function stat(n,label){const d=el('div',null,'stat');d.append(el('strong',n),el('small',label));return d}
 function progressMeter(title,done,total,extra=''){
  const p=total?Math.round(100*done/total):0,wrap=el('div',null,'meter'),header=el('div',null,'meterhead'),bar=el('progress');bar.max=Math.max(total,1);bar.value=done;bar.setAttribute('aria-label',title);header.append(el('span',title),el('strong',`${done}/${total} · ${p}%`));wrap.append(header,bar);if(extra)wrap.append(el('small',extra));return wrap
 }
 function updateOverallMeter(){const all=coverage(cards,progress);$('#homeOverall').replaceChildren(progressMeter('Overall progress',all.known,all.total,'All available cards · independent of chapter selection'));$('#studyOverall').replaceChildren(progressMeter('Overall progress',all.known,all.total));}
 function updateSessionMeter(){updateOverallMeter();const m=sessionCoverage(initialTotal,run.length);$('#studyProgress').style.width=`${m.percent}%`;const bar=$('#studyTrack');bar.setAttribute('aria-valuenow',String(m.percent));$('#sessionLabel').textContent=`Session progress · ${m.done}/${m.total} cleared`;$('#sessionPercent').textContent=`${m.percent}%`;}
 function dashboard(){updateOverallMeter();const p=eligible(),due=p.filter(c=>progress[c.id]?.due<=Date.now()).length,fresh=p.filter(c=>!progress[c.id]).length,done=history[date()]||0;$('#stats').replaceChildren(...[[due,'Due now'],[fresh,'New cards'],[`${Math.min(done,3)}/3`,'Sessions']].map(([n,l])=>stat(n,l)));$('#sessions').replaceChildren(...['Morning · 8','Afternoon · 2','Night · 9'].map((x,i)=>el('span',(i<done?'✓ ':'')+x,i<done?'done':'')));$('#start').disabled=!p.length;const cov=coverage(p,progress);$('#homeCoverage').replaceChildren(progressMeter('Selected chapters',cov.known,cov.total,`${cov.reviewed} reviewed · ${cov.total-cov.known} not yet marked Okay`));const makeModes=list=>list.map(([m,icon,desc])=>{let b=el('button',null,'mode');b.append(el('span',icon),el('b',m),el('small',`${pool(m).length} cards · ${desc}`));b.disabled=!pool(m).length;b.onclick=()=>start(m);return b});$('#modes').replaceChildren(...makeModes(modes));$('#quickModes').replaceChildren(...makeModes(modes.slice(0,4)));$('#practiceScope').textContent=`${selected.size} selected chapters · ${p.length} study items`;renderProgress()}
 function renderProgress(){const all=coverage(cards,progress),reviewed=cards.filter(c=>progress[c.id]),mastered=reviewed.filter(c=>progress[c.id].stage>=4),weak=reviewed.filter(c=>['Again','Hard'].includes(progress[c.id].lastRating));$('#progressStats').replaceChildren(...[[reviewed.length,'Reviewed'],[mastered.length,'Strong'],[weak.length,'Weak']].map(([n,l])=>stat(n,l)));$('#overallCoverage').replaceChildren(progressMeter('Overall progress',all.known,all.total,`${all.reviewed} reviewed at least once · ${all.total-all.reviewed} unseen`));$('#chapterProgress').replaceChildren(...chapters.filter(c=>counts(c.id)).map(c=>{const cov=coverage(cards.filter(x=>x.chapter===c.id),progress),row=el('div',null,'progressrow');row.append(progressMeter(c.name,cov.known,cov.total,`${cov.reviewed} reviewed · ${cov.total-cov.reviewed} unseen`));return row}))}
 function tab(name){for(const n of ['home','chapters','practice','progress']){$('#'+n+'Page').hidden=n!==name;const b=document.querySelector(`.tabbar [data-tab="${n}"]`);if(n===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}window.scrollTo(0,0);if(name==='progress')renderProgress()}
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
 function renderChapters(){const term=$('#search').value.toLowerCase();const d=$('#chapters');d.replaceChildren();for(const group of new Set(chapters.map(c=>c.section))){const matches=chapters.filter(c=>c.section===group&&`${c.id} ${c.name}`.toLowerCase().includes(term));if(!matches.length)continue;let det=el('details');det.open=!!term||matches.some(c=>selected.has(c.id));det.append(el('summary',group));for(const c of matches){let label=el('label',null,'chapter'),cb=el('input');cb.type='checkbox';cb.checked=selected.has(c.id);cb.disabled=!counts(c.id);cb.onchange=()=>{cb.checked?selected.add(c.id):selected.delete(c.id);save('br-chapters',[...selected]);dashboard()};label.append(cb,el('span',`${c.id}. ${c.name}`,'name'),el('span',counts(c.id)?`${counts(c.id)} cards`:'Pending','count'));det.append(label)}d.append(det)}}
 function start(mode){run=queue(pool(mode),progress,size,Date.now(),mode!=='Mixed');if(!run.length){alert('No new or due cards. Choose a practice mode to review ahead.');return}initialTotal=run.length;runCount=0;retries=0;sessionIds=new Set(run.map(c=>c.id));$('#study').showModal();show()}
 function copyFallback(text){const box=el('textarea');box.value=text;box.setAttribute('readonly','');box.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none';$('#study').append(box);box.select();box.setSelectionRange(0,text.length);let copied=false;try{copied=document.execCommand('copy')}catch{}box.remove();return copied}
 const google=$('#googleSearch');google.addEventListener('click',()=>{const c=run[0];if(!c)return;const text=formatSearchText(c);if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(()=>{$('#swipeHint').textContent='Question + answer copied · Google search opened'}).catch(()=>{$('#swipeHint').textContent=copyFallback(text)?'Question + answer copied':'Google search opened · clipboard unavailable'})}else{$('#swipeHint').textContent=copyFallback(text)?'Question + answer copied':'Google search opened · clipboard unavailable'}});
 function addPathwayButton(c){if(!c.pathway||c.type==='MCQ')return;const extras=pathwayCandidates(cards,c,sessionIds);if(!extras.length)return;const b=el('button',`Practice this pathway · ${extras.length} MCQs`,'pathpractice');b.onclick=()=>{const pending=pathwayCandidates(cards,c,sessionIds);if(!pending.length)return;const chosen=queue(pending,progress,pending.length,Date.now(),true);for(const item of chosen)sessionIds.add(item.id);run=[run[0],...chosen,...run.slice(1)];initialTotal+=chosen.length;updateSessionMeter();b.textContent=`✓ ${chosen.length} pathway MCQs added`;b.disabled=true;$('#swipeHint').textContent='Pathway questions added after this card'};$('#answers').append(b)}
 function show(){
  const c=run[0];revealed=false;correct=false;google.hidden=false;google.href=searchURL(c);
  $('#studyBody').scrollTop=0;updateSessionMeter();
  $('#counter').textContent=`Card #${cardNumber(c)} · ${c.type} · Ch ${c.chapter}`;const cov=coverage(cards.filter(x=>x.chapter===c.chapter),progress);$('#studyChapter').replaceChildren(progressMeter('Chapter progress',cov.known,cov.total));
  $('#question').replaceChildren(el('div',c.topic+(c.kind==='diagram'?' · VISUAL MCQ':''),'eyebrow'),el('h2',c.q));if(c.options&&c.diagram)$('#question').append(drawDiagram(c.diagram));
  $('#question').classList.toggle('tapcard',!c.options);$('#question').removeAttribute('aria-label');$('#question').removeAttribute('role');$('#question').removeAttribute('tabindex');
  $('#answers').replaceChildren();$('#ratings').replaceChildren();$('#study').classList.remove('feedback-good','feedback-bad');
  $('#swipeHint').textContent=c.options?'Choose an answer first':'Tap the card to reveal';
  if(c.options){
   const shuffled=c.options.map((v,i)=>({v,i,r:Math.random()})).sort((a,b)=>a.r-b.r);
   const group=el('div',null,'mcq-options');group.setAttribute('role','group');group.setAttribute('aria-label','Answer choices');
   for(const [position,opt] of shuffled.entries()){
    const b=el('button',null,'mcq-choice');b.type='button';b.dataset.index=String(opt.i);
    const letter=el('span',String.fromCharCode(65+position),'choice-letter'),label=el('span',opt.v,'choice-label'),result=el('span','','choice-result');letter.setAttribute('aria-hidden','true');result.setAttribute('aria-hidden','true');b.append(letter,label,result);b.setAttribute('aria-label',String.fromCharCode(65+position)+'. '+opt.v);
    b.onclick=()=>{if(revealed)return;correct=opt.i===0;hapticFeedback(navigator,correct);
     for(const x of group.querySelectorAll('.mcq-choice')){const state=answerState(Number(x.dataset.index),opt.i);x.disabled=true;x.classList.add(state.state);if(state.selected)x.classList.add('chosen');const marker=x.querySelector('.choice-result');marker.textContent=state.state==='correct'?'✓':state.state==='incorrect'?'✕':'';x.setAttribute('aria-label',x.getAttribute('aria-label')+(state.state==='correct'?' — correct answer':state.state==='incorrect'?' — your answer, incorrect':''))}
     $('#study').classList.add(correct?'feedback-good':'feedback-bad');
     const feedback=el('div',correct?'✓ Correct!':'✕ Incorrect — correct answer highlighted in green.',correct?'answer-feedback feedback-success':'answer-feedback feedback-error');feedback.setAttribute('role','status');group.after(feedback);reveal();
    };group.append(b)
   }$('#answers').append(group)
  }else{
   $('#question').setAttribute('role','button');$('#question').setAttribute('tabindex','0');$('#question').setAttribute('aria-label',c.q+' — tap to reveal answer');
   $('#question').append(el('div','Tap to reveal answer','taphint'));
   let b=el('button','Reveal answer','primary');b.onclick=reveal;$('#ratings').append(b)
  }
 }
 function renderNote(c){
  const wrap=el('section',null,'personalnote'),head=el('div',null,'notehead'),body=el('div');
  const title=el('strong','My mnemonic / notes'),toggle=el('button',notes[c.id]?'Edit':'＋ Add','noteedit');
  const display=el('p',notes[c.id]||'Add your own memory trick or explanation.','notedisplay');
  head.append(title,toggle);body.append(display);wrap.append(head,body);
  toggle.onclick=()=>{
   if(body.querySelector('textarea')){body.replaceChildren(display);toggle.textContent=notes[c.id]?'Edit':'＋ Add';return}
   const input=el('textarea');input.rows=4;input.maxLength=5000;input.placeholder='Write your own mnemonic or text…';input.value=notes[c.id]||'';input.setAttribute('aria-label','Personal mnemonic or notes');const msg=el('small','Changes save automatically','notestatus');
   input.oninput=()=>{const v=input.value;if(v.trim())notes[c.id]=v;else delete notes[c.id];try{save('br-notes',notes);msg.textContent='Saved on this device'}catch{msg.textContent='Storage unavailable — not saved'}display.textContent=notes[c.id]||'Add your own memory trick or explanation.'};
   body.replaceChildren(input,msg);toggle.textContent='Done';input.focus();
  };
  return wrap
 }
 function reveal(){
  if(revealed||!run.length)return;revealed=true;const c=run[0];
  $('#question').classList.remove('tapcard');$('#question').removeAttribute('role');$('#question').removeAttribute('tabindex');$('#question').removeAttribute('aria-label');$('#question .taphint')?.remove();
  $('#ratings').replaceChildren();
  if(c.diagram){if(c.options){const old=$('#question .pathdiagram');if(old)old.replaceWith(drawDiagram(c.diagram,true))}else $('#answers').append(drawDiagram(c.diagram,true))}
  if(c.steps){let box=el('div');for(const step of c.steps)box.append(el('div',step,step.startsWith('↓')?'step enzyme':'step'));$('#answers').append(box)}
  const a=el('div',null,'answer');if(c.options)a.append(el('strong',c.options[0]),el('p',c.a));else a.append(el('div',c.a));const pageRef=String(c.source||'').match(/(?:pp?\.|Page(?:s| No\.)?)\s*(\d+(?:\s*[–—-]\s*\d+)?)/i);if(pageRef){const pages=pageRef[1];a.append(el('small',( /[–—-]/.test(pages)?'Pages ':'Page No. ')+pages))}$('#answers').append(a);addPathwayButton(c);$('#answers').append(renderNote(c));
  const wrap=el('div',null,'swipechoices');for(const [r,label,desc] of [['Again','← Revise more','Repeat this session'],['Good','Okay →','Spaced revision']]){
   const b=el('button',label,r==='Again'?'reviseleft':'okayright');b.append(el('small',desc));b.disabled=r==='Good'&&!!c.options&&!correct;b.onclick=()=>rate(r);wrap.append(b)
  }
  $('#ratings').append(wrap);$('#swipeHint').textContent=c.options?(correct?'Correct! · Swipe right when ready':'Incorrect · Swipe left to repeat'):'← Revise more  ·  Okay →';
 }
 function rate(r){
  if(!run.length||!revealed)return;const c=run[0];if(r==='Good'&&c.options&&!correct){$('#swipeHint').textContent='Incorrect answer — swipe left to retry';return}
  if(!c.options)hapticFeedback(navigator,r==='Good');progress[c.id]=grade(progress[c.id],r);save('br-progress',progress);runCount++;if(r==='Again')retries++;
  run=nextReview(run,r);
  if(run.length){show();if(r==='Again')$('#swipeHint').textContent='Card queued to repeat · '+$('#swipeHint').textContent}
  else{$('#study').classList.remove('feedback-good','feedback-bad');history[date()]=(history[date()]||0)+1;save('br-sessions',history);updateSessionMeter();$('#studyChapter').replaceChildren();$('#counter').textContent='Session complete';google.hidden=true;google.removeAttribute('href');$('#swipeHint').textContent='All cards cleared';$('#question').replaceChildren(el('h2','Session complete!'),el('p',`${initialTotal} cards learned · ${retries} retries · ${runCount} reviews saved.`));$('#answers').replaceChildren();$('#ratings').replaceChildren();const done=el('button','Back to today','primary');done.onclick=()=>{$('#study').close();tab('home')};$('#ratings').append(done);$('#studyBody').scrollTop=0;dashboard()}
 }
 let gesture=null,suppressClickUntil=0;
 const studyBody=$('#studyBody'),ignoreGesture=t=>!!t.closest('button,input,textarea,select,a,label,.personalnote');
 function clearGesture(){gesture=null;studyBody.style.removeProperty('--drag-x');studyBody.classList.remove('dragging','drag-left','drag-right')}
 studyBody.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||!run.length||ignoreGesture(e.target))return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false,blocked:false}});
 studyBody.addEventListener('pointermove',e=>{if(!gesture||e.pointerId!==gesture.id||gesture.blocked)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(!gesture.drag){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){gesture.blocked=true;return}if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.5){gesture.drag=true;try{studyBody.setPointerCapture(e.pointerId)}catch{}}}
  if(gesture.drag){studyBody.classList.add('dragging');studyBody.classList.toggle('drag-left',dx<0);studyBody.classList.toggle('drag-right',dx>0);studyBody.style.setProperty('--drag-x',Math.max(-48,Math.min(48,dx*.22))+'px')}
 });
 studyBody.addEventListener('pointerup',e=>{if(!gesture||e.pointerId!==gesture.id)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;const rating=!gesture.blocked&&gesture.drag?swipeDirection(dx,dy):null;const moved=gesture.drag;clearGesture();if(moved)suppressClickUntil=Date.now()+350;if(!rating||!run.length)return;if(!revealed){if(!run[0].options)reveal();else $('#swipeHint').textContent='Choose an answer before swiping';return}rate(rating)});
 studyBody.addEventListener('pointercancel',clearGesture);studyBody.addEventListener('lostpointercapture',clearGesture);
 studyBody.addEventListener('click',e=>{if(Date.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation();return}if(!run.length||revealed||run[0].options||ignoreGesture(e.target))return;reveal()},true);
 $('#question').addEventListener('keydown',e=>{if(!revealed&&run.length&&!run[0].options&&['Enter',' '].includes(e.key)){e.preventDefault();reveal()}});
 $('#study').addEventListener('close',clearGesture);
 $('#start').onclick=()=>start('Mixed');$('#all').onclick=()=>{selected=new Set(chapters.filter(c=>counts(c.id)).map(c=>c.id));save('br-chapters',[...selected]);renderChapters();dashboard()};$('#search').oninput=renderChapters;$('#closeStudy').onclick=()=>{$('#study').close();dashboard()};$('#study').addEventListener('close',dashboard);$('#settings').onclick=()=>{$('#size').value=size;$('#vapid').value=load('br-key','');$('#prefs').showModal()};$('#closePrefs').onclick=()=>$('#prefs').close();$('#size').onchange=()=>{size=Math.max(3,Math.min(30,Number($('#size').value)||10));$('#size').value=size;save('br-size',size)};
 function download(name,data,type='application/json'){const u=URL.createObjectURL(new Blob([data],{type}));let a=el('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
 $('#export').onclick=()=>download('biorecall-progress.json',JSON.stringify({progress,selected:[...selected],history,size,notes},null,2));
 $('#import').onchange=async()=>{try{const x=JSON.parse(await $('#import').files[0].text());if(!x.progress||!Array.isArray(x.selected)||!x.history)throw Error('Invalid backup');const cleaned={};for(const c of cards){const v=x.progress[c.id];if(v&&Number.isFinite(v.due)&&Number.isInteger(v.stage)&&v.stage>=0&&v.stage<=7&&Number.isInteger(v.reviews)&&v.reviews>=0&&Number.isInteger(v.lapses)&&v.lapses>=0&&['Again','Hard','Good','Easy'].includes(v.lastRating))cleaned[c.id]=v}if(!confirm('Replace current progress with this backup?'))return;if(x.notes&&typeof x.notes==='object'&&!Array.isArray(x.notes)){notes=Object.fromEntries(cards.filter(c=>typeof x.notes[c.id]==='string'&&x.notes[c.id].trim()).map(c=>[c.id,x.notes[c.id].slice(0,5000)]));save('br-notes',notes)}progress=cleaned;selected=new Set(x.selected.filter(id=>chapters.some(c=>c.id===id&&counts(id))));history=Object.fromEntries(Object.entries(x.history).filter(([k,v])=>typeof k==='string'&&Number.isInteger(v)&&v>=0));size=Math.max(3,Math.min(30,Number(x.size)||10));save('br-progress',progress);save('br-chapters',[...selected]);save('br-sessions',history);save('br-size',size);renderChapters();dashboard();$('#prefs').close()}catch(e){alert(e.message)}};
 const status=t=>$('#pushstatus').textContent=t;if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(e=>status(e.message));
 $('#subscribe').onclick=async()=>{try{let key=$('#vapid').value.trim();if(!key)throw Error('Enter the VAPID public key from README setup.');if(!('PushManager'in window)||!('Notification'in window))throw Error('Web Push unavailable. On iPhone, add this app to your Home Screen first.');if(await Notification.requestPermission()!=='granted')throw Error('Notification permission not granted.');let r=await navigator.serviceWorker.ready;let sub=await r.pushManager.getSubscription();const bytes=Uint8Array.from(atob((key+'='.repeat((4-key.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));if(sub&&JSON.stringify(Array.from(new Uint8Array(sub.options.applicationServerKey)))!==JSON.stringify(Array.from(bytes))){await sub.unsubscribe();sub=null}if(!sub)sub=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});save('br-key',key);download('push-subscription.json',JSON.stringify(sub));status('Subscription exported. Save its contents as GitHub secret PUSH_SUBSCRIPTION; then run the workflow to test.')}catch(e){status(e.message)}};
 $('#unsubscribe').onclick=async()=>{try{let r=await navigator.serviceWorker.ready;let sub=await r.pushManager.getSubscription();if(sub)await sub.unsubscribe();status('Unsubscribed. Remove PUSH_SUBSCRIPTION from GitHub secrets as well.')}catch(e){status(e.message)}};
 $('#calendar').onclick=()=>{let day=date().replace(/-/g,'');const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');let s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//BioRecall//EN'];for(const [time,name] of [['080000','Morning'],['140000','Afternoon'],['210000','Evening']]){s.push('BEGIN:VEVENT',`UID:biorecall-${time}-${day}@local`,`DTSTAMP:${stamp}`,`DTSTART;TZID=Asia/Kolkata:${day}T${time}`,'DURATION:PT10M','RRULE:FREQ=DAILY',`SUMMARY:BioRecall ${name} revision`,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Time to revise','END:VALARM','END:VEVENT')}s.push('END:VCALENDAR');download('biorecall-reminders.ics',s.join('\r\n')+'\r\n','text/calendar')};
 renderChapters();dashboard();
})().catch(e=>{console.error(e);document.querySelector('#greeting').textContent='Unable to load study bank. Reopen while online.'});