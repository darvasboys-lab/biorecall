import test from 'node:test';import assert from 'node:assert/strict';import {cardNumber,coverage,sessionCoverage} from './progress.mjs';
test('stable card number',()=>assert.equal(cardNumber({id:'3-008'}),'008'));
test('coverage separates reviewed and okay',()=>{const c=[{id:'a'},{id:'b'},{id:'c'}];assert.deepEqual(coverage(c,{a:{lastRating:'Again'},b:{lastRating:'Good'}}),{total:3,reviewed:2,known:1,percent:33});assert.equal(coverage([],{}).percent,0)});
test('session progress unaffected by retries',()=>{assert.equal(sessionCoverage(10,10).percent,0);assert.equal(sessionCoverage(10,6).percent,40);assert.equal(sessionCoverage(10,0).percent,100)});
