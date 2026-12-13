import webpush from 'web-push';
import {selectReminder} from './reminders.mjs';
const {VAPID_PUBLIC_KEY,VAPID_PRIVATE_KEY,VAPID_SUBJECT,PUSH_SUBSCRIPTION,REMINDER_SCHEDULE}=process.env;
if(!VAPID_PUBLIC_KEY||!VAPID_PRIVATE_KEY||!VAPID_SUBJECT||!PUSH_SUBSCRIPTION){console.log('::warning::Background push not configured; no phone notification sent.');process.exit(0)}
const message=selectReminder(REMINDER_SCHEDULE);
webpush.setVapidDetails(VAPID_SUBJECT,VAPID_PUBLIC_KEY,VAPID_PRIVATE_KEY);
await webpush.sendNotification(JSON.parse(PUSH_SUBSCRIPTION),JSON.stringify({title:message.title,body:message.body}),{TTL:3600,urgency:'normal'});
console.log('Push accepted by delivery service: '+message.key);
