export function answerState(index,chosen){return {correct:index===0,selected:index===chosen,state:index===0?"correct":index===chosen?"incorrect":"neutral"}}
export function hapticFeedback(device,success){try{if(typeof device?.vibrate!=="function")return false;return device.vibrate(success?45:[85,65,85])===true}catch{return false}}
