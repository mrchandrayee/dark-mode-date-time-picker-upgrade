const trigger=document.querySelector("#premium-trigger");
const picker=document.querySelector("#picker");
const daysEl=document.querySelector("#days");
const monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"];
let selected=new Date(2026,7,3,4,54);
let view=new Date(selected.getFullYear(),selected.getMonth(),1);
let draft=new Date(selected);
const pad=n=>String(n).padStart(2,"0");
const sameDay=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
function updateTrigger(){
 document.querySelector("#selected-date").textContent=draft.toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"});
 document.querySelector("#selected-time").textContent=`${pad((draft.getHours()%12)||12)} : ${pad(draft.getMinutes())} ${draft.getHours()>=12?"PM":"AM"}`;
}
function renderCalendar(){
 document.querySelector("#month-select").textContent=monthNames[view.getMonth()];
 document.querySelector("#year-select").textContent=view.getFullYear();
 daysEl.innerHTML="";
 const first=new Date(view.getFullYear(),view.getMonth(),1);
 const start=new Date(view.getFullYear(),view.getMonth(),1-first.getDay());
 const today=new Date();
 for(let i=0;i<42;i++){
  const date=new Date(start);date.setDate(start.getDate()+i);
  const b=document.createElement("button");b.type="button";b.className="day";b.textContent=date.getDate();
  if(date.getMonth()!==view.getMonth())b.classList.add("muted");
  if(sameDay(date,today))b.classList.add("today");
  if(sameDay(date,draft))b.classList.add("selected");
  b.setAttribute("aria-label",date.toDateString());
  b.setAttribute("aria-pressed",String(sameDay(date,draft)));
  b.addEventListener("click",()=>{draft.setFullYear(date.getFullYear(),date.getMonth(),date.getDate());renderCalendar();});
  daysEl.append(b);
 }
}
function renderTime(){
 const hours=document.querySelector("#hours"),minutes=document.querySelector("#minutes"),periods=document.querySelector("#periods");
 hours.innerHTML="";minutes.innerHTML="";
 const selectedHour=(draft.getHours()%12)||12,period=draft.getHours()>=12?"PM":"AM";
 for(let h=1;h<=12;h++){const b=document.createElement("button");b.textContent=pad(h);b.classList.toggle("selected",h===selectedHour);b.addEventListener("click",()=>{let h24=h%12;if(draft.getHours()>=12)h24+=12;draft.setHours(h24);renderTime();});hours.append(b);}
 for(let m=0;m<60;m+=5){const b=document.createElement("button");b.textContent=pad(m);b.classList.toggle("selected",Math.floor(draft.getMinutes()/5)*5===m);b.addEventListener("click",()=>{draft.setMinutes(m);renderTime();});minutes.append(b);}
 periods.querySelectorAll("button").forEach(b=>{b.classList.toggle("selected",b.dataset.period===period);b.onclick=()=>{let h=draft.getHours()%12;if(b.dataset.period==="PM")h+=12;draft.setHours(h);renderTime();};});
}
function render(){renderCalendar();renderTime();}
function openPicker(){draft=new Date(selected);view=new Date(draft.getFullYear(),draft.getMonth(),1);render();picker.hidden=false;trigger.setAttribute("aria-expanded","true");}
function closePicker(){picker.hidden=true;trigger.setAttribute("aria-expanded","false");}
trigger.addEventListener("click",()=>picker.hidden?openPicker():closePicker());
trigger.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();picker.hidden?openPicker():closePicker();}});
document.querySelector("#prev-month").onclick=()=>{view.setMonth(view.getMonth()-1);renderCalendar();};
document.querySelector("#next-month").onclick=()=>{view.setMonth(view.getMonth()+1);renderCalendar();};
document.querySelector("#month-select").onclick=()=>{view.setMonth((view.getMonth()+1)%12);renderCalendar();};
document.querySelector("#year-select").onclick=()=>{view.setFullYear(view.getFullYear()+1);renderCalendar();};
document.querySelector("#today-date").onclick=()=>{const now=new Date();draft.setFullYear(now.getFullYear(),now.getMonth(),now.getDate());view=new Date(now.getFullYear(),now.getMonth(),1);render();};
document.querySelector("#clear-date").onclick=()=>{draft=new Date();view=new Date(draft.getFullYear(),draft.getMonth(),1);render();};
document.querySelector("#now-time").onclick=()=>{const now=new Date();draft.setHours(now.getHours(),now.getMinutes());renderTime();};
document.querySelector("#cancel").onclick=closePicker;
document.querySelector("#done").onclick=()=>{selected=new Date(draft);updateTrigger();closePicker();};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!picker.hidden)closePicker();});
document.addEventListener("click",e=>{if(!picker.hidden&&!picker.contains(e.target)&&!trigger.contains(e.target))closePicker();});
updateTrigger();
