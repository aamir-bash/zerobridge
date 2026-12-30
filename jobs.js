/* OPEN ROLES. This is the only file you edit to post or remove a job.
   To post one, copy the example, paste it between the square brackets below, and fill it in.
   A job disappears by itself the day after its closing date.

  {
    title:   "Senior Video Editor",
    area:    "Post-production",
    place:   "Remote",
    type:    "Full time",
    pay:     "",
    closes:  "2027-01-31",
    about:   "Two or three sentences about the job.",
    do:      ["First thing they will do", "Second thing"],
    need:    ["First thing they must have", "Second thing"],
  },
*/
const JOBS = [
];

{
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const now=new Date(),today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
const open=JOBS.filter(j=>!j.closes||j.closes>=today);
if(open.length){
  const box=document.querySelector('#roles');box.textContent='';
  for(const j of open){
    const d=el('details'),s=el('summary'),body=el('div','','job'),left=el('div'),side=el('div');
    s.append(el('b',j.title),el('span',[j.place,j.type].filter(Boolean).join(', ')),el('i'));
    left.append(el('p',j.about));
    for(const [h,list] of [['What you’ll do',j.do],['What you’ll need',j.need]])if(list&&list.length){const ul=el('ul');list.forEach(x=>ul.append(el('li',x)));left.append(el('h3',h),ul)}
    const dl=el('dl'),date=j.closes&&new Date(j.closes+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
    for(const [k,v] of [['Area',j.area],['Location',j.place],['Type',j.type],['Pay',j.pay],['Apply by',date]])if(v)dl.append(el('dt',k),el('dd',v));
    const a=el('a','Apply for this role','btn');a.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent('Application: '+j.title);
    side.append(dl,a,el('p','Or write to '+CONTACT_EMAIL));side.lastChild.style.marginTop='12px';
    body.append(left,side);d.append(s,body);box.append(d);
  }
}
}
