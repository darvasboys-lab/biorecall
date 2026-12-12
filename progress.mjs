export function cardNumber(card){return card.id.startsWith('personal-')?'P'+card.id.slice(-6).toUpperCase():String(card.id.split('-').pop()).padStart(3,'0')}
export function coverage(cards,progress){const total=cards.length;const reviewed=cards.filter(c=>!!progress[c.id]).length;const known=cards.filter(c=>['Good','Easy'].includes(progress[c.id]?.lastRating)).length;return {total,reviewed,known,percent:total?Math.round(known*100/total):0}}
export function sessionCoverage(total,remaining){const done=Math.max(0,total-remaining);return {total,done,percent:total?Math.round(done*100/total):0}}
