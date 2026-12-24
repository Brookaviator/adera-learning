// Adera Learning • Liya by Bukaa. Analytics and adult chat sharing are independent opt-ins.
(() => {
  'use strict';
  if (document.getElementById('adera-liya')) return;
  const host = document.createElement('div');
  host.id = 'adera-liya';
  const root = host.attachShadow({mode: 'open'});
  root.innerHTML = `
    <style>
      :host{all:initial;font:15px/1.5 Montserrat,Arial,sans-serif;color:#10263f}
      *{box-sizing:border-box}
      button,input,a{font:inherit;color:inherit;border:0}
      button,a{cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:600}
      button{background:white;padding:9px 13px;border-radius:22px}
      button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #2678cf;outline-offset:2px}
      #open,dialog{position:fixed;inset:auto max(16px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) auto;margin:0;box-shadow:0 9px 35px #10263f30}
      #open{z-index:500;background:#10263f;color:white;padding:12px 18px;min-height:50px;border-radius:30px;border:1px solid #fff6}
      #open:hover{background:#244968}
      #open svg{color:#f4c75d}
      dialog{width:min(390px,calc(100vw - 32px));height:min(610px,90vh);height:min(610px,90dvh);max-height:95dvh;max-width:100vw;padding:0;border:none;border-radius:22px;overflow:hidden;color:#10263f;background:white;font:inherit}
      dialog[open]{display:flex;flex-direction:column}
      dialog::backdrop{background:#10263f38}
      header,form,footer,.links,.choices{display:flex;align-items:center;gap:8px}
      header{background:#10263f;color:white;padding:15px;flex:none}
      header button{background:#ffffff18;font-size:14px;padding:7px 10px}
      #close{font-size:23px;line-height:1;width:36px;height:36px}
      .mark{width:40px;height:40px;border-radius:50%;background:#f6d17c;color:#10263f;display:grid;place-items:center;font:bold 26px Georgia,serif}
      .title{flex:1;font-size:18px;font-weight:700}
      .title span{font-size:12px;font-weight:500;color:#f8de9f;display:block}
      #body{overflow:auto;overscroll-behavior:contain;padding:17px;background:#f6f8fb;flex:1;min-height:0}
      p{margin:0 0 12px;white-space:pre-line;overflow-wrap:anywhere;max-width:94%;width:fit-content;background:white;border:1px solid #e0e6ed;border-radius:16px 16px 16px 3px;padding:12px 14px}
      p.me{background:#173653;color:white;margin-left:auto;border-radius:16px 16px 3px 16px}
      .choices,.links{flex-wrap:wrap;margin-bottom:12px}
      .choices button,.links a{font-size:14px;border-radius:18px;padding:8px 12px;background:white;border:1px solid #bbcad9}
      .choices button:hover,.links a:hover{background:#e8f2f7}
      .links a:first-child{background:#f4cb71;border-color:#e0b150}
      form{padding:12px 14px 6px;border-top:1px solid #e0e6ed}
      input{background:#f3f5f9;min-width:0;flex:1;border-radius:10px;padding:11px;font-size:16px}
      #send{background:#10263f;color:white;width:42px;height:42px;border-radius:12px}
      footer{padding:4px 15px 12px;justify-content:space-between;font-size:12px;color:#4c6174}
      footer button{padding:5px;color:#173653;text-decoration:underline;font-size:13px}
      @media(max-width:480px){dialog{inset:auto 0 0;width:100%;height:93dvh;border-radius:20px 20px 0 0;padding-bottom:env(safe-area-inset-bottom)}#open{font-size:14px;min-height:46px;padding:10px 14px}}
      @media(max-height:480px){dialog{height:100dvh;max-height:100dvh;bottom:0}header{padding:6px 12px}footer{padding:0 12px}}
      @media print{#open,dialog[open]{display:none}}
      #notice{position:fixed;bottom:80px;left:16px;width:min(390px,calc(100vw - 32px));max-height:65dvh;overflow:auto;background:white;color:#10263f;box-shadow:0 8px 32px #10263f33;z-index:501;padding:16px;border:1px solid #ccd8e0;border-radius:18px;font-size:14px}
      #notice button{border:1px solid #a9bacd;margin:10px 6px 0 0}
      #notice a,#consent a{text-decoration:underline}
      #consent{font-size:14px;padding:8px 14px;border-bottom:1px solid #dae2eb;max-height:23dvh;overflow:auto;flex:none}
      #share{height:17px;width:17px;vertical-align:middle;accent-color:#173653}
      #status{display:block;color:#9a3500}
      [hidden]{display:none!important}
      @media print{#notice{display:none}}
    </style>
    <aside id="notice" hidden aria-label="Optional analytics"><div id="why">May Adera count visits, clicks and Liya topics to improve this site? Chat text is excluded. You can change this in the footer.</div>
    <button id="yes">Allow</button><button id="no">Decline</button> <a href="privacy.html">Privacy</a></aside>
    <button id="open" aria-haspopup="dialog" aria-controls="panel" aria-expanded="false">
      <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11a9 9 0 0 1-12 8.5L3 21l1.5-5A9 9 0 1 1 21 11Z"/><path d="M7 11h2m2 0h2m2 0h2"/></svg>Chat with Liya</button>
    <dialog id="panel" aria-labelledby="title">
      <header><div class="mark" aria-hidden="true">L</div><div class="title" id="title">Liya<span>Adera Learning</span></div>
      <button id="language" autofocus>አማርኛ</button><button id="close" aria-label="Close">×</button></header>
      <div id="body"><div id="log" role="log" aria-live="polite"></div><div id="topics" class="choices"></div></div>
      <div id="consent"><label><input id="share" type="checkbox" autocomplete="off"> <span id="wording"></span></label> <a target="_blank" rel="noopener" href="privacy.html">Privacy</a><span role="status" id="status"></span></div>
      <form><input maxlength="240" required autocomplete="off" name="question"><button id="send"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l18 9-18 9 3-9-3-9ZM6 12h15"/></svg></button></form>
      <footer><button id="reset">Start over</button><span>Powered by Bukaa</span></footer>
    </dialog>`;
  const el = s => root.querySelector(s);
  const panel = el('#panel'), log = el('#log'), input = el('form input'), body = el('#body');
  const links = {
    assessment: ['.nav-cta','Request a free assessment','ነፃ ምዘና ይጠይቁ'],
    tutor: ['.footer-links a[href*="Sf5VVx"]','Tutor application','የአስተማሪ ማመልከቻ'],
    call: ['a[href^="tel:"]','Call Adera','ይደውሉ'],
    email: ['a[href^="mailto:"]','Email Adera','ኢሜይል ይላኩ']
  };
  const topics = {
    assessment: ['Free assessment','ነፃ ምዘና','The free assessment takes 20–30 minutes. Complete the parent form and our team will contact you to arrange a time. Your appointment is confirmed only after you hear from us.','ነፃው ምዘና ከ20 እስከ 30 ደቂቃ ይወስዳል። የወላጅ ቅጹን ይሙሉ። ቡድናችን የቀጠሮውን ሰዓት ለማረጋገጥ ያነጋግርዎታል።',['assessment','call']],
    subjects: ['Grades & subjects','ክፍሎችና ትምህርቶች','We help students in grades 2–8 with math, homework and study skills. A free assessment helps us recommend a group or individual support.','ከ2ኛ እስከ 8ኛ ክፍል ላሉ ተማሪዎች በሂሳብ፣ በቤት ሥራና በአጠናን ዘዴ እንረዳለን። ነፃ ምዘናው ተስማሚውን ድጋፍ ለመምረጥ ይረዳናል።',['assessment','email']],
    price: ['Programs & pricing','ፕሮግራሞችና ክፍያ','Core · $129/month for one group session a week.\nPlus · $219/month for two group sessions a week.\nPrivate · $45 per individual session.\nAsk the team about discounts and availability.','Core · በሳምንት አንድ ጊዜ በቡድን፣ በወር $129።\nPlus · በሳምንት ሁለት ጊዜ በቡድን፣ በወር $219።\nPrivate · ለአንድ የግል ትምህርት $45።\nስለ ቅናሽና ክፍት ቦታ ቡድናችንን ይጠይቁ።',['assessment','call']],
    location: ['Location & hours','አድራሻና ሰዓት','2851 S Parker Rd, Suite 918\nAurora, CO 80014\nIn-person groups meet Tuesdays and Thursdays, starting at 4:30 or 6:00 PM Mountain time. Contact us to check openings.','2851 S Parker Rd, Suite 918\nAurora, CO 80014\nየቡድን ትምህርት ማክሰኞና ሐሙስ 4:30 PM ወይም 6:00 PM በዴንቨር ሰዓት ይሰጣል። ክፍት ቦታ ለማረጋገጥ ያነጋግሩን።',['call','assessment']],
    contact: ['Contact our team','ያነጋግሩን','Call (720) 767-8002 or email aderalearning@gmail.com. To reach a person, use one of the links below.','በ (720) 767-8002 ይደውሉ ወይም በ aderalearning@gmail.com ይጻፉ።',['call','email']],
    tutor: ['Become a tutor','ለማስተማር ያመልክቱ','Interested in tutoring with Adera? Use our tutor form to tell us about your experience.','በአደራ ለማስተማር ይፈልጋሉ? ስለ ልምድዎ በአስተማሪ ማመልከቻ ቅጽ ያሳውቁን።',['tutor','email']],
    unknown: ['','','I don’t have a verified answer for that. Please call or email our team for help.','ለዚህ ጥያቄ የተረጋገጠ መልስ የለኝም። እባክዎ በስልክ ወይም በኢሜይል ያነጋግሩን።',['call','email']]
  };
  function classify(q) {
    const s=q.toLowerCase();
    if (/\b(jobs?|hiring|career|employment|teach at|become a tutor|tutor application|apply to tutor|work for|work at)\b|ለማስተማር|ቅጥር|ሥራ ፍለጋ/.test(s)) return 'tutor';
    if (/\b(cancel|reschedule|refund|person|human|contact|phone|email|call|speak|talk|staff|online|complaint)\b|አነጋግር|ስልክ|ኢሜይል|ደውል|ኦንላይን/.test(s)) return 'contact';
    if (/\b(assessment|assessments|diagnostic|enroll|registration|register|book|appointment|sign up|test)\b|ምዘና|ቀጠሮ|መዝገብ/.test(s)) return 'assessment';
    if (/\b(price|prices|costs?|pricing|tuition|fees?|pay|rates?|discounts?|sibling|much|packages?|programs?|plans?|private|plus|core)\b|ዋጋ|ክፍያ|ቅናሽ|ያስከፍላል/.test(s)) return 'price';
    if (/\b(location|address|where|when|hours|open|days|times?|schedule|directions|located|classes|tuesday|thursday)\b|የት|መቼ|አድራሻ|ሰዓት/.test(s)) return 'location';
    if (/\b(grades?|maths?|reading|writing|subjects?|homework|english|tutors?|tutoring|school|algebra|multiplication|division|teach|students?|kids?)\b|ሂሳብ|ክፍል|ትምህርት|የቤት ሥራ/.test(s)) return 'subjects';
    if (/^(hi|hello|hey|ሰላም)[!.? ]*$/.test(s)) return 'hello';
    return 'unknown';
  }
  let lang=0;

  const service='https://adera-event-counts.lijhankore67.chatgpt.site';
  const pref='adera.measure.v1', last='adera.last';
  const blocked=navigator.globalPrivacyControl===true || navigator.doNotTrack==='1';
  const notice=el('#notice'), share=el('#share'), status=el('#status');
  let allowed=false, chat='', lastTime=0, choice=null;
  try {choice=localStorage.getItem(pref)}catch{}
  function post(path,body){
    return fetch(service+path,{method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'strict-origin',keepalive:true,body}).then(r=>{if(!r.ok)throw Error()});
  }
  function source(){
    try{
      const name=new URL(document.referrer).hostname;
      return ['google','bing','instagram','facebook','tiktok','youtube'].find(x=>name===x+'.com'||name.endsWith('.'+x+'.com'))||'referral';
    }catch{return 'direct'}
  }
  function count(kind,from='liya'){
    if(!allowed || !kind)return;
    const now=Date.now();
    try{lastTime=Number(sessionStorage.getItem(last));sessionStorage.setItem(last,String(now))}catch{}
    if(now-lastTime>1800000)post('/count','visit|'+source()+'|na').catch(()=>{});
    lastTime=now;
    post('/count',kind+'|'+from+'|'+(from==='liya'?(lang?'am':'en'):'na')).catch(()=>{});
  }
  function set(value){
    const before=allowed;
    allowed=value==='yes'&&!blocked;
    notice.hidden=blocked||value==='yes'||value==='no';
    if(!allowed){lastTime=0;try{sessionStorage.removeItem(last)}catch{}}
    if(allowed&&!before)count('view',source());
  }
  for(const value of ['yes','no'])el('#'+value).onclick=()=>{
    try{localStorage.setItem(pref,value)}catch{}
    set(value);
  };
  window.addEventListener('storage',e=>{if(e.key===pref||e.key===null)set(e.newValue)});
  const settings=document.createElement('button');
  settings.textContent='Analytics choices';
  settings.style.cssText='font:inherit;background:none;border:none;color:inherit;cursor:pointer;text-decoration:underline';
  settings.onclick=()=>{notice.hidden=false;el('#no').focus()};
  if(blocked){
    el('#why').textContent='Analytics is off because of your browser privacy settings.';
    el('#yes').hidden=true;el('#no').textContent='Close';
  }
  document.querySelector('.footer-links')?.append(settings);
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a');if(!a)return;
    const k=a.href===document.querySelector('.nav-cta')?.href?'request':a.protocol==='tel:'?'call':a.protocol==='mailto:'?'email':a.href.includes('Sf5VVx')?'apply':a.href.includes('Sfn-P')?'student':a.hash==='#programs'?'programs':null;
    count(k,'site');
  });
  document.addEventListener('toggle',e=>{if(e.target.matches('#faq details')&&e.target.open)count('faq','site')},true);
  function stop(){share.checked=false;chat='';status.textContent=''}
  share.onchange=()=>{
    if(!share.checked)return stop();
    chat=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
  };
  function redact(s){return s.replace(/\S+@\S+|https?:\/\/\S+|(?:\+?\d[\d ().-]*){6,}/gi,'[redacted]')}
  function record(key,q,r){
    count(key);
    if(!chat||!share.checked)return;
    const id=chat;
    post('/share',JSON.stringify({consent:'adult-opt-in-v1',chat:id,lang:lang?'am':'en',question:redact(q),reply:redact(r)})).catch(()=>{
      if(chat===id){stop();status.textContent=lang?'መላክ አልተቻለም።':'Could not confirm delivery. Sharing turned off.'}
    });
  }
  window.addEventListener('pagehide',stop);

  const greeting=['Hi, I’m Liya, Adera’s automated FAQ assistant. Choose a topic or ask a question. Please leave out names and personal details.','ሰላም! እኔ ሊያ የአደራ ምናባዊ ረዳት ነኝ። ርዕስ ይምረጡ ወይም ጥያቄ ይጻፉ። እባክዎ ስምና የግል መረጃ አያስገቡ።'];
  function say(text, mine=false) {
    const p=document.createElement('p');
    p.textContent=text;
    p.lang=lang?'am':'en';
    if(mine)p.className='me';
    log.append(p);
  }
  function respond(key,q) {
    const start=log.offsetHeight;
    say(q,true);
    record(key,q,key==='hello'?greeting[lang]:topics[key][2+lang]);
    if(key==='hello') say(greeting[lang]);
    else {
      const t=topics[key];
      say(t[2+lang]);
      const row=document.createElement('div');
      row.className='links';
      for(const id of t[4]){
        const [selector,en,am]=links[id];
        const source=document.querySelector(selector);
        if(!source)continue;
        const a=document.createElement('a');
        a.href=source.href;
        if(a.protocol==='https:'){a.target='_blank';a.rel='noopener noreferrer'}
        a.textContent=lang?am:en;
        a.onclick=()=>count(({assessment:'request',tutor:'apply',call:'call',email:'email'})[id]);
        row.append(a);
      }
      log.append(row);
    }
    body.scrollTop=start;
  }
  function language(n) {
    const changed=n!==lang;
    lang=n;
    if(changed)count('lang');
    el('#wording').textContent=lang?'ዕድሜዬ 18 ወይም ከዚያ በላይ ነው። አደራ አዲስ ጥያቄዎቼንና መልሶቹን ለ30 ቀናት እንዲያስቀምጥ እፈቅዳለሁ። የግልና የተማሪ መረጃ አያስገቡ።':"I’m 18+ and agree that Adera can save new questions and replies for 30 days. Leave out personal and student details.";
    panel.lang=lang?'am':'en';
    el('#language').textContent=lang?'English':'አማርኛ';
    el('#language').lang=lang?'en':'am';
    el('#reset').textContent=lang?'እንደገና ይጀምሩ':'Start over';
    el('#close').setAttribute('aria-label',lang?'ዝጋ':'Close');
    el('#send').setAttribute('aria-label',lang?'ጠይቅ':'Ask Liya');
    input.placeholder=lang?'ጥያቄ ይጻፉ…':'Ask Liya…';
    input.setAttribute('aria-label',input.placeholder);
    el('#topics').replaceChildren();
    for(const [key,t] of Object.entries(topics)){
      if(!t[lang])continue;
      const b=document.createElement('button');
      b.textContent=t[lang];b.onclick=()=>respond(key,t[lang]);
      el('#topics').append(b);
    }
  }
  function reset(){stop();input.value='';log.replaceChildren();say(greeting[lang]);body.scrollTop=0}
  el('#language').onclick=()=>{language(1-lang);reset()};
  el('#reset').onclick=reset;
  el('#open').onclick=()=>{panel.showModal();count('open');el('#open').setAttribute('aria-expanded','true')};
  el('#close').onclick=()=>panel.close();
  panel.onclose=()=>{stop();el('#open').setAttribute('aria-expanded','false');el('#open').focus()};
  panel.onclick=e=>{if(e.target===panel)panel.close()};
  el('form').onsubmit=e=>{
    e.preventDefault();
    const q=input.value.trim();
    if(!q)return;
    input.value='';
    if(/[ሀ-፿]/u.test(q)&&!lang)language(1);
    respond(classify(q),q);
  };
  language(0);reset();document.body.append(host);set(choice);
})();
