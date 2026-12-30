/* Zero Bridge website script: contact address, time board, contact box. */

/* CHANGE THIS ONE LINE: the address shown on every page and used by the contact form. */
const CONTACT_EMAIL = 'hello@example.com';

/* Paste your Formspree link between the quotes, like https://formspree.io/f/abcdwxyz
   While it is empty, the contact box opens the visitor's own email app instead. */
const FORM_LINK = 'https://formspree.io/f/mljnvewz';

{
const $=s=>document.querySelector(s);

/* fill every contact link with the address above */
for(const a of document.querySelectorAll('a.mail')){
  a.href='mailto:'+CONTACT_EMAIL+(a.dataset.subject?'?subject='+encodeURIComponent(a.dataset.subject):'');
  a.textContent=CONTACT_EMAIL;
}

const video=$('.hero video');
if(video&&matchMedia('(prefers-reduced-motion:reduce)').matches){video.removeAttribute('autoplay');video.pause()}

/* client logos: pause button */
const hold=$('#hold');
if(hold)hold.onclick=()=>{const h=$('.logos').classList.toggle('held');hold.setAttribute('aria-pressed',h);hold.textContent=h?'Play':'Pause'};

/* time board: office hours, 9 to 6 local, placed on a 24-hour UTC line */
if($('#board')){
  const zones=[['Los Angeles','America/Los_Angeles'],['New York','America/New_York'],['London','Europe/London'],['Singapore','Asia/Singapore']];
  const local=(z,d)=>new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d);
  const mins=t=>+t.slice(0,2)*60+ +t.slice(3);
  const two=n=>String(n).padStart(2,'0');
  const row=(name,time,bars,on)=>`<div class="row"><div class="who"><b>${name}</b><span>${time}</span></div><div class="track">${bars.map(([a,b])=>`<i class="${on}" style="left:${a/14.4}%;width:${(b-a)/14.4}%"></i>`).join('')}</div></div>`;
  const draw=()=>{
    const d=new Date(),u=d.getUTCHours()*60+d.getUTCMinutes();
    $('#rows').innerHTML=zones.map(([n,z])=>{
      const t=local(z,d),m=mins(t),a=((540-(m-u))%1440+1440)%1440,b=a+540;
      return row(n,t,b>1440?[[a,1440],[0,b-1440]]:[[a,b]],m>=540&&m<1080?'now':'');
    }).join('')+row('Zero Bridge','24/7',[[0,1440]],'zb');
    $('#head').style.left=u/14.4+'%';
  };
  const tick=()=>{const d=new Date();$('#utc').textContent=[d.getUTCHours(),d.getUTCMinutes(),d.getUTCSeconds()].map(two).join(':')};
  draw();tick();setInterval(tick,1000);setInterval(draw,20000);
}

/* contact box */
const form=$('#contact-form');
if(form)form.onsubmit=async e=>{
  e.preventDefault();
  const from=form.dataset.from||'Website',email=$('#email').value.trim(),note=$('#sent'),button=form.querySelector('button');
  const say=t=>{note.textContent=t;note.className='done'};
  if(!FORM_LINK){
    location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent(from+': talk to me')+'&body='+encodeURIComponent('Talk to me: '+email);
    say('Your email app should open with a note to us. Press send, then it’s over to us.');
    return;
  }
  button.disabled=true;
  try{
    const r=await fetch(FORM_LINK,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({email,from})});
    if(!r.ok)throw 0;
    form.querySelector('.ask').hidden=true;form.querySelector('label').hidden=true;
    say('Got it. We’ll be in touch, and you can get back to work.');
  }catch{
    say('That didn’t go through. Try again, or write to '+CONTACT_EMAIL+'.');
    button.disabled=false;
  }
};
}
