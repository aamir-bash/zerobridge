/* Zero Bridge website script: contact address, client logos, contact box. */

/* CHANGE THIS ONE LINE: the address shown on every page and used by the contact form. */
const CONTACT_EMAIL = 'hello@zerobridge.net';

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
