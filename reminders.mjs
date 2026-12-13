export const REMINDERS=[
  {
    "key": "morning",
    "time": "8:00 AM",
    "utc": "023000",
    "cron": "30 2 * * *",
    "title": "TIME TO STUDY — Morning revision",
    "body": "Open BioRecall now. Give biochemistry 10 focused minutes. Revise your old mistakes before learning anything new."
  },
  {
    "key": "afternoon",
    "time": "2:00 PM",
    "utc": "083000",
    "cron": "30 8 * * *",
    "title": "TIME TO STUDY — Keep your momentum",
    "body": "Take a 10-minute study break. Recall a pathway, tackle your due MCQs and strengthen one weak concept."
  },
  {
    "key": "evening",
    "time": "9:00 PM",
    "utc": "153000",
    "cron": "30 15 * * *",
    "title": "TIME TO STUDY — Night retention check",
    "body": "Before you call it a day, revise what you learned. Clear due mistakes and test your memory. Every session counts."
  }
];
export function selectReminder(schedule,now=new Date()){const exact=REMINDERS.find(x=>x.cron===schedule);if(exact)return exact;const hour=Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",hourCycle:"h23"}).format(now));return REMINDERS[hour<12?0:hour<18?1:2]}
export function icsEscape(s){return String(s).replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,")}
export function byteLength(s){let n=0;for(const c of s){const k=c.codePointAt(0);n+=k<128?1:k<2048?2:k<65536?3:4}return n}
export function foldLine(s){let result=[],line="";for(const char of s){if(byteLength(line+char)>75){result.push(line);line=" "+char}else line+=char}result.push(line);return result.join("\r\n")}
export function reminderCalendar(now=new Date()){const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);const day=["year","month","day"].map(k=>parts.find(p=>p.type===k).value).join("");const stamp=now.toISOString().replace(/[-:]/g,"").replace(/\.\d+Z/,"Z");let lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//BioRecall//EN","CALSCALE:GREGORIAN"];for(const m of REMINDERS){lines.push("BEGIN:VEVENT","UID:biorecall-daily-"+m.key+"@biorecall","DTSTAMP:"+stamp,"DTSTART:"+day+"T"+m.utc+"Z","DURATION:PT10M","RRULE:FREQ=DAILY","SUMMARY:"+icsEscape(m.title),"DESCRIPTION:"+icsEscape(m.body),"URL:https://darvasboys-lab.github.io/biorecall/","BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:"+icsEscape(m.body),"END:VALARM","END:VEVENT")}lines.push("END:VCALENDAR");return lines.map(foldLine).join("\r\n")+"\r\n"}
