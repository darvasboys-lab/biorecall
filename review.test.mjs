import test from 'node:test';import assert from 'node:assert/strict';import {nextReview,swipeDirection} from './review.mjs';
test('repeat to end until okay',()=>{let a={id:'a'},b={id:'b'};assert.deepEqual(nextReview([a,b],'Again'),[b,a]);assert.deepEqual(nextReview([a],'Again'),[a]);assert.deepEqual(nextReview([a],'Good'),[])});
test('horizontal only',()=>{assert.equal(swipeDirection(85,5),'Good');assert.equal(swipeDirection(-85,5),'Again');assert.equal(swipeDirection(90,90),null);assert.equal(swipeDirection(20,0),null)});
