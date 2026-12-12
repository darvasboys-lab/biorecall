export function nextReview(pending,rating){if(!pending.length)return [];const [current,...rest]=pending;return rating==='Again'?[...rest,current]:rest}
export function swipeDirection(dx,dy){return Math.abs(dx)>=65&&Math.abs(dx)>Math.abs(dy)*1.5?(dx>0?'Good':'Again'):null}
