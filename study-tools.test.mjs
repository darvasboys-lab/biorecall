import test from 'node:test';import assert from 'node:assert/strict';import {diagramText,formatSearchText,searchURL,pathwayCandidates,wrapLabel} from './study-tools.mjs';
const c={id:'1-001',chapter:1,pathway:'x',type:'MCQ',q:'Q & β?',a:'Reason',options:['A','B','C','D'],diagram:{nodes:['A','? X'],arrows:['E'],answerNode:1,solution:'B'}};
test('copy and Google include the full Q&A, not private notes',()=>{assert.equal(decodeURIComponent(searchURL(c).split('?q=')[1]),formatSearchText(c));assert.ok(formatSearchText(c).includes('Correct answer: A'));assert.equal(diagramText(c.diagram),'A —[E]→ B')});
test('pathway filters and excludes already added or completed cards',()=>{assert.deepEqual(pathwayCandidates([c],c,new Set([c.id])),[]);assert.deepEqual(pathwayCandidates([c],c,new Set()),[c]);assert.deepEqual(pathwayCandidates([{...c,chapter:2}],c,new Set()),[])});test('label wrapping',()=>assert.ok(wrapLabel('abcdefghijklmnop q',6).every(x=>x.length<=6)));

test('reconstruction research includes the solved sequence',()=>{assert.ok(formatSearchText({q:'Rebuild',a:'Reason',reconstruction:{nodes:['A','B','C'],enzymes:['E1','E2']}}).includes('A —[E1]→ B —[E2]→ C'))});
