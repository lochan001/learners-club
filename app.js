'use strict';
const paths={
 home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
 translate:'<path d="M3 5h12M8 3v2m5 0c-1 6-5 10-10 12m3-9c2 4 5 7 9 9m1 4 4-11 4 11m-6-4h5"/>',
 voice:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8"/>',
 sheets:'<path d="M6 3h9l5 5v13H6zM15 3v6h5M9 13h8m-8 4h8"/>',
 cards:'<path d="M6 6h14v15H6zM3 17V3h14m-8 9h8m-4-4v8"/>',
 book:'<path d="M3 5c4-1 7 0 9 3 2-3 5-4 9-3v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 8v13"/>',
 settings:'<path d="m10 2 4 0 1 3 3 1 3-1 2 4-3 2v3l2 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 3-2v-3L1 9l2-4 3 1 3-1z"/><circle cx="12" cy="12" r="3"/>',
 pack:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
 print:'<path d="M6 9V3h12v6M6 17H3v-8h18v8h-3M6 14h12v7H6z"/>',
 down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
 spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'
};
function icon(name,size){return '<svg aria-hidden="true" width="'+(size||22)+'" height="'+(size||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||'')+'</svg>'}
const pages=['home','translate','voice','sheets','cards'];
const labels={home:'Home',translate:'Translate',voice:'Voice',sheets:'Sheets',cards:'Cards',settings:'Settings',packs:'Language packs',lesson:'Today’s lesson',welcome:'Welcome',signin:'Sign in'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('club-'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('club-'+k,JSON.stringify(v))}catch{}};
let state={page:pages.concat(['settings','packs','lesson','welcome','signin']).includes(location.hash.slice(1))?location.hash.slice(1):'voice',lang:read('lang','Santali'),grade:read('grade',1),interface:read('interface','English'),size:read('size','Large'),contrast:read('contrast',false),installed:read('installed',['Santali · Grade 1']),pack:'Santali · Grade 1',voiceSource:'Ready to listen',voiceResult:'Your translation appears here.',mode:'Script',text:'नमस्ते',translated:false,preview:'English',sheetMode:'Match',subject:'Language',outcome:'Match words',count:3,generated:false,category:'Animals',card:0,notice:'',dialog:null};
const categories={Animals:[['🐱','बिल्ली','Cat'],['🐘','हाथी','Elephant'],['🐦','पक्षी','Bird']],Numbers:[['1️⃣','एक','One'],['2️⃣','दो','Two'],['3️⃣','तीन','Three']],Family:[['👩','माँ','Mother'],['👨','पिता','Father'],['👧','बहन','Sister']]};
const packList=['Santali · Grade 1','Santali · Grade 2','Ho · Grade 1','Mundari · Grade 1'];
const sizes=[18,22,16,17];
function nav(){return '<nav class="nav" aria-label="Main navigation">'+pages.map(p=>'<button class="nav-item '+(state.page===p?'active':'')+'" data-go="'+p+'" '+(state.page===p?'aria-current="page"':'')+'>'+icon(p,21)+'<span>'+labels[p]+'</span></button>').join('')+'</nav>'}
function brand(){return '<div class="brand"><span class="badge">'+icon('book',21)+'</span>Learner’s Club</div>'}
function button(label,action,cls='btn',ico=''){return '<button class="'+cls+'" data-action="'+action+'">'+(ico?icon(ico,19):'')+label+'</button>'}
function goButton(label,page,cls='btn',ico=''){return '<button class="'+cls+'" data-go="'+page+'">'+(ico?icon(ico,19):'')+label+'</button>'}
function chips(items,current,action){return '<div class="chips">'+items.map((x,i)=>'<button class="chip '+(String(current)===String(x)?'active':'')+'" data-action="'+action+'" data-value="'+esc(x)+'" aria-pressed="'+(String(current)===String(x))+'">'+esc(x)+'</button>').join('')+'</div>'}
function heading(k,t,sub=''){return '<div class="eyebrow">'+k+'</div><h1 class="title">'+t+'</h1>'+(sub?'<p class="subtitle">'+sub+'</p>':'')}
function voice(){return heading('02 / SPEAK','Voice')+
'<button class="chip active direction" data-action="direction">Hindi to '+esc(state.lang)+'</button>'+
'<section class="panel white" aria-live="polite"><p class="panel-label">YOU SAID (HINDI)</p><div class="source-text">'+esc(state.voiceSource)+'</div></section>'+
'<section class="panel mint" aria-live="polite"><p class="panel-label">STUDENTS HEAR ('+esc(state.lang.toUpperCase())+')</p><div class="result-text">'+esc(state.voiceResult)+'</div></section>'+
'<section class="panel pink talk-area"><button class="talk" id="talk" aria-label="Hold to talk">'+icon('voice',32)+'<span>Talk</span></button><span class="talk-caption" id="talk-caption">Hold to talk</span></section>'+
'<p class="section-label">QUICK PHRASES</p>'+chips(['Well done','Sit down','Repeat'],'','phrase')+
'<p class="section-label">STUDENT REPLY</p>'+chips(['Yes','No'],'','phrase')}
function home(){return '<div class="brand-row">'+brand()+'<div class="utilities">'+goButton('Packs','packs','btn secondary','pack')+'<button class="icon-btn" data-go="settings" aria-label="Settings">'+icon('settings')+'</button></div></div>'+
'<section class="panel purple"><p class="panel-label" style="color:#ded9ff">CLASSROOM WORKSPACE</p><h1 class="hero-title">Kiran!</h1><p>A workspace for multilingual learning.</p></section>'+
'<section class="panel white stack"><div class="eyebrow">LANGUAGE</div>'+chips(['Santali','Ho','Mundari'],state.lang,'lang')+'<div class="eyebrow">GRADE</div>'+chips([1,2,3],state.grade,'grade')+'</section>'+
'<p class="section-label">CHOOSE AN ACTIVITY</p><div class="activity-grid">'+[['translate','Translate','Words & scripts','lav'],['voice','Voice','Speak & listen','pink'],['sheets','Worksheet','Make a practice sheet','gold'],['cards','Flashcards','Practice vocabulary','mint']].map(([p,t,d,c])=>'<button class="activity panel '+c+'" data-go="'+p+'"><span class="activity-top">'+icon(p)+'<span class="arrow">'+icon('arrow',16)+'</span></span><strong>'+t+'</strong><small>'+d+'</small></button>').join('')+'</div>'+
'<section class="panel gold lesson"><div><p class="panel-label">TODAY’S LESSON</p><h3>Greetings in '+esc(state.lang)+'</h3><span class="muted">Grade '+state.grade+'</span></div>'+goButton('Open lesson','lesson','btn dark','arrow')+'</section><span class="muted">Pack: '+esc(state.lang)+', Grade '+state.grade+'</span>'}
function translate(){return heading('01 / WORDS','Translator')+chips(['Script','Activity','Prompt'],state.mode,'mode')+
'<section class="panel white"><label class="field-label" for="source">HINDI TEXT</label><textarea class="field" id="source" rows="2">'+esc(state.text)+'</textarea><p class="muted">Sample greeting</p></section>'+
button('Translate','translate','btn full primary','translate')+
'<section class="panel lav stack"><p class="section-label">'+esc(state.lang.toUpperCase())+' • TRANSLATION</p><h2 style="font-weight:500;margin:0">'+esc(state.translated?translation(state.text):'Translation preview')+'</h2>'+chips(['English','Hindi'],state.preview,'preview')+button('Play audio','audio','btn secondary full','sound')+'</section>'}
function sheet(){return heading('03 / MAKE','Worksheet','Make a bilingual practice sheet.')+
'<section class="panel white stack">'+selectRow('Grade','grade',[1,2,3],state.grade)+selectRow('Subject','subject',['Language','Math','Science'],state.subject)+selectRow('Learning outcome','outcome',['Match words','Fill blanks','Count'],state.outcome)+'</section>'+
chips(['Match','Fill blank','Count'],state.sheetMode,'sheetmode')+
'<section class="panel gold"><p class="panel-label">A4 PREVIEW • HINDI + '+esc(state.lang.toUpperCase())+'</p><div class="panel white"><h2>'+({Match:'Match the greetings','Fill blank':'Fill in the blank',Count:'Count the words'}[state.sheetMode])+'</h2><p class="muted">'+(state.sheetMode==='Match'?'Draw a line to connect the greeting.':'Complete the practice activity.')+'</p><p>1. नमस्ते &nbsp; <b style="color:var(--purple)">A. Johar</b></p>'+(state.generated?Array.from({length:state.count-1},(_,i)=>'<p>'+(i+2)+'. __________________</p>').join(''):'')+'</div></section>'+
button('Generate','generate','btn full primary','spark')+'<div class="two">'+button('Print','print','btn secondary','print')+button('Save PDF','print','btn secondary','down')+'</div>'}
function selectRow(label,key,opts,value){return '<label class="list-row"><span>'+label+'</span><select class="field" style="width:auto;min-height:38px;padding:6px;color:var(--purple)" data-select="'+key+'">'+opts.map(x=>'<option '+(String(x)===String(value)?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>'}
function cards(){let c=categories[state.category][state.card];return heading('04 / PLAY','Flashcards','Build vocabulary with bilingual picture cards.')+
chips(Object.keys(categories),state.category,'category')+
'<section class="panel lav card-art"><p class="section-label">CARD 0'+(state.card+1)+' / '+state.category.toUpperCase()+'</p><div class="emoji" role="img" aria-label="'+c[2]+'">'+c[0]+'</div><div class="source-text">'+c[1]+'</div><p class="panel-label">'+c[2].toUpperCase()+' • '+esc(state.lang.toUpperCase())+' + HINDI</p></section>'+
button('Play audio','audio','btn full primary','sound')+'<div class="two">'+button('Previous','previous','btn secondary','back')+button('Next','next','btn dark','arrow')+'</div><div class="two">'+button('Shuffle','shuffle','btn secondary')+button('Print sheet','print','btn secondary','print')+'</div>'}
function utilityHeading(k,t,sub){return '<div class="brand-row" style="justify-content:flex-start"><button class="icon-btn" data-go="home" aria-label="Back to home">'+icon('back',19)+'</button><span class="eyebrow">'+k+'</span></div><h1 class="title">'+t+'</h1><p class="subtitle">'+sub+'</p>'}
function packs(){return utilityHeading('OFFLINE LIBRARY','Language packs','Keep classroom activities ready offline.')+
'<section class="panel mint"><p class="panel-label">READY TO USE</p><b>Storage used · '+state.installed.reduce((a,p)=>a+(sizes[packList.indexOf(p)]||0),0)+' MB</b><div class="range-track" style="margin-top:10px"><i style="width:40%"></i></div></section><p class="section-label">AVAILABLE PACKS</p>'+
'<section class="panel white">'+packList.map((p,i)=>'<button class="list-row" data-action="pack" data-value="'+esc(p)+'" aria-pressed="'+(state.pack===p)+'" style="'+(state.pack===p?'background:var(--lav);border-radius:9px;padding:8px':'padding:8px')+'"><span>'+p+'</span><span>'+(state.installed.includes(p)?'✓':'+')+'　'+sizes[i]+' MB</span></button>').join('')+'</section>'+
button('Download selected','install','btn full primary','down')+button('Delete pack','delete','btn full secondary')+
'<section class="panel lav"><p class="section-label">SYNC HISTORY</p><p class="muted">Local library · Ready</p></section>'}
function settings(){return utilityHeading('YOUR SPACE','Settings','Manage accessibility, language and support.')+
'<p class="section-label">ACCESSIBILITY</p><section class="panel white stack">'+selectRow('Interface language','interface',['English','Hindi'],state.interface)+selectRow('Text size','size',['Standard','Large'],state.size)+
'<button class="list-row" data-action="contrast"><span>High contrast</span><span>'+(state.contrast?'On ●':'Off ○')+'</span></button></section>'+
'<p class="section-label">TRANSLATION SUPPORT</p><section class="panel white">'+button('Report a translation','report','list-row')+'<p class="muted">For native-speaker review</p></section>'+
'<p class="section-label">LEARNER’S CLUB</p><section class="panel white">'+button('Help and contact','help','list-row')+button('About','about','list-row')+'</section>'+
goButton('Sign out','welcome','btn full secondary','arrow')}
function lesson(){return '<div class="brand-row">'+brand()+goButton('Packs','packs','btn secondary','pack')+'</div>'+
'<section class="panel purple"><p class="panel-label" style="color:#ded9ff">TODAY’S LESSON</p><h2 class="hero-title">Greetings in '+esc(state.lang)+'</h2><p> '+esc(state.lang)+' · Grade '+state.grade+'</p></section>'+
'<section class="panel gold"><p class="panel-label">01 / SAY THE WORD</p><h2 class="hero-title">Johar!</h2><p>A greeting you can practice together.</p></section>'+
'<section class="panel white"><h2>Practice</h2><ol class="practice-list"><li>Say “Johar!” to a friend.</li><li>Compare it with the Hindi greeting.</li><li>Repeat the greeting in both languages.</li></ol></section>'+
goButton('Try in Translator','translate','btn full primary')+goButton('Back to Home','home','btn full secondary')}
function welcome(){return brand()+'<section class="welcome-feature"><div class="eyebrow">LANGUAGE SPOTLIGHT　 ·　01 / 03</div><hr><div><h2>Johar</h2><span class="eyebrow">JOHAR / HELLO</span></div><div class="language-tags"><span>SANTALI</span><span>HO</span><span>MUNDARI</span></div><span class="eyebrow">BUILT FOR MULTILINGUAL CLASSROOMS</span></section>'+
'<div class="eyebrow">MULTILINGUAL LEARNING</div><h1 class="welcome-title">Learn in your own language.</h1><p class="subtitle">Classroom tools to translate, practice and learn in any language.</p>'+
button('Continue with Google','google','btn full')+goButton('Sign in with email','signin','btn full primary','mail')}
function signin(){return goButton('Back','welcome','btn back','back')+heading('ACCOUNT','Sign in','Sign in to access your classroom tools.')+
'<form id="signin-form" class="stack"><label><span class="field-label">Email address</span><input class="field" type="email" placeholder="you@gmail.com" required></label><label><span class="field-label">Password</span><input class="field" type="password" minlength="6" required></label><button class="btn full primary" type="submit">'+icon('arrow',19)+' Sign in</button></form><p class="muted">This local prototype opens a guest workspace. No account is created.</p>'}
function translation(s){let t=s.trim().toLowerCase().replace(/[!।.]/g,'');return state.lang==='Santali'&&['नमस्ते','namaste','hello','johar','hi'].includes(t)?'Johar!':'No translation available in the sample pack.'}
function render(){
 document.documentElement.classList.toggle('high-contrast',state.contrast);document.documentElement.style.setProperty('--ink',state.contrast?'#101423':'#17243a');document.documentElement.lang='en';
 document.documentElement.style.fontSize=state.size==='Large'?'16px':'15px';
 let auth=['welcome','signin'].includes(state.page);
 let view={home,voice,translate,sheets:sheet,cards,packs,settings,lesson,welcome,signin}[state.page];
 document.getElementById('app').innerHTML='<div class="shell '+(auth?'auth':'')+'"><div class="status" aria-hidden="true"><span>9:41</span><span class="island"></span><span class="status-icons"><span class="bars"><i></i><i></i><i></i><i></i></span><svg width="18" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 5a12 12 0 0 1 16 0M5 8a8 8 0 0 1 10 0m-7 3a3 3 0 0 1 4 0"/><circle cx="10" cy="14" r="1" fill="currentColor"/></svg><span class="battery"></span></span></div>'+
 '<aside class="sidebar">'+brand()+'<div class="eyebrow">WORKSPACE</div>'+nav()+'<div class="spacer"></div><div class="side-tools">'+goButton('Language packs','packs','btn','pack')+goButton('Settings','settings','btn','settings')+'</div></aside>'+
 '<main class="main"><div class="desktop-heading">Learner’s Club / '+esc(labels[state.page])+'</div>'+view()+
 (state.notice?'<div class="notice" role="status">'+esc(state.notice)+'</div>':'')+'</main>'+
 (!auth?'<footer class="bottom">'+nav()+'<div class="indicator"></div></footer>':'<div class="bottom"><div class="indicator"></div></div>')+'</div>'+
 (state.dialog?dialogHTML():'');
 bindTalk();
 if(state.interface==='Hindi')localizeHindi();
}
function dialogHTML(){let d=state.dialog;return '<div class="dialog-backdrop"><section class="dialog" role="dialog" aria-modal="true" aria-label="'+esc(d.title)+'"><h2>'+esc(d.title)+'</h2><p>'+esc(d.message)+'</p>'+
 (d.input?'<form id="dialog-form"><label class="field-label" for="dialog-input">'+esc(d.input)+'</label><textarea id="dialog-input" class="field" required></textarea><button type="submit" class="btn full primary" style="margin:10px 0">Submit</button></form>':'')+
 (d.title==='Continue to workspace'?button('Continue as guest','guest','btn full primary'):'')+button('Close','close','btn secondary')+'</section></div>'}
function navigate(p){if(!labels[p])return;state.page=p;state.notice='';state.dialog=null;if(location.hash!=='#'+p)location.hash=p;render();window.scrollTo(0,0)}
window.addEventListener('hashchange',()=>{let p=location.hash.slice(1);if(labels[p]&&p!==state.page){state.page=p;state.notice='';state.dialog=null;render();window.scrollTo(0,0)}});
function showDialog(title,message,input){state.dialog={title,message,input};render();document.querySelector('.dialog textarea,.dialog button')?.focus()}
function phrase(p){state.voiceSource=p;state.voiceResult=(['Yes','No'].includes(p)?'Student reply: ':'Quick phrase selected: ')+p;state.notice='Sample response · not recorded';render()}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 if(b.dataset.go){navigate(b.dataset.go);return}
 let a=b.dataset.action,v=b.dataset.value;if(!a)return;
 state.notice='';
 switch(a){
 case 'phrase':phrase(v);return;
 case 'direction':showDialog('Translation direction','Voice practice translates Hindi into the language selected on Home.');return;
 case 'lang':state.lang=v;save('lang',v);break;
 case 'grade':state.grade=Number(v);save('grade',state.grade);break;
 case 'mode':state.mode=v;break;
 case 'preview':state.preview=v;break;
 case 'translate':state.text=document.getElementById('source').value;state.translated=true;break;
 case 'sheetmode':state.sheetMode=v;state.outcome={'Match':'Match words','Fill blank':'Fill blanks','Count':'Count'}[v];state.generated=false;break;
 case 'generate':state.generated=true;state.notice='Practice sheet generated.';break;
 case 'print':window.print();return;
 case 'category':state.category=v;state.card=0;break;
 case 'previous':state.card=(state.card+2)%3;break;
 case 'next':state.card=(state.card+1)%3;break;
 case 'shuffle':state.card=(state.card+1+Math.floor(Math.random()*2))%3;break;
 case 'audio':{let t=state.page==='cards'?categories[state.category][state.card][1]:state.translated?translation(state.text):'Johar!';if('speechSynthesis'in window&&!t.startsWith('No translation')){let u=new SpeechSynthesisUtterance(t);u.lang=state.page==='cards'?'hi-IN':'en-IN';speechSynthesis.cancel();speechSynthesis.speak(u)}else state.notice='Audio is unavailable for this text.';break}
 case 'pack':state.pack=v;break;
 case 'install':if(!state.installed.includes(state.pack)){state.installed.push(state.pack);save('installed',state.installed)}state.notice='Selected pack added to the local library.';break;
 case 'delete':state.installed=state.installed.filter(p=>p!==state.pack);save('installed',state.installed);state.notice='Selected pack removed from the local library.';break;
 case 'contrast':state.contrast=!state.contrast;save('contrast',state.contrast);break;
 case 'report':showDialog('Report a translation','Save a note for native-speaker review on this device.','Review note');return;
 case 'help':showDialog('Help and contact','Choose an activity from the workspace navigation. Voice practice requires microphone permission and a supported browser.');return;
 case 'about':showDialog('About Learner’s Club','Version 0.1 · Multilingual classroom workspace.');return;
 case 'google':showDialog('Continue to workspace','Google sign-in is not configured for this local prototype. You can continue as a guest.');return;
 case 'guest':navigate('home');return;
 case 'close':state.dialog=null;break;
 default:return
 }render()
});
document.addEventListener('change',e=>{let k=e.target.dataset.select;if(!k)return;state[k]=k==='grade'?Number(e.target.value):e.target.value;if(['grade','interface','size'].includes(k))save(k,state[k]);if(k==='outcome'){state.sheetMode={'Match words':'Match','Fill blanks':'Fill blank','Count':'Count'}[state.outcome];state.generated=false}render()});
document.addEventListener('input',e=>{if(e.target.id==='source')state.text=e.target.value});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='signin-form'){navigate('home');state.notice='Guest workspace opened.';render()}else if(e.target.id==='dialog-form'){let value=document.getElementById('dialog-input').value;if(state.dialog.title==='Enter Hindi text'){state.voiceSource=value;state.voiceResult=translation(value);state.dialog=null;render();return}let notes=read('reports',[]);notes.push(value);save('reports',notes);state.dialog=null;state.notice='Review note saved on this device.';render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.dialog){state.dialog=null;render()}});
function localizeHindi(){
 const words={'Home':'होम','Translate':'अनुवाद','Voice':'आवाज़','Sheets':'अभ्यास पत्रक','Cards':'कार्ड','Settings':'सेटिंग्स','Language packs':'भाषा पैक','Learner’s Club':'शिक्षार्थी क्लब','Ready to listen':'सुनने के लिए तैयार','Your translation appears here.':'आपका अनुवाद यहाँ दिखाई देगा।','Hold to talk':'बोलने के लिए दबाएँ','Talk':'बोलें','Well done':'बहुत अच्छा','Sit down':'बैठिए','Repeat':'दोहराएँ','Yes':'हाँ','No':'नहीं','QUICK PHRASES':'त्वरित वाक्य','STUDENT REPLY':'विद्यार्थी का उत्तर','YOU SAID (HINDI)':'आपने कहा (हिंदी)','Translator':'अनुवादक','Worksheet':'अभ्यास पत्रक','Flashcards':'फ्लैशकार्ड','Play audio':'ऑडियो चलाएँ','Sign in':'साइन इन'};
 const root=document.getElementById('app'),walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let n;while(n=walker.nextNode()){let t=n.textContent.trim();if(words[t])n.textContent=n.textContent.replace(t,words[t]);else if(t.startsWith('Hindi to '))n.textContent=n.textContent.replace('Hindi to ','हिंदी से ')}
 document.documentElement.lang='hi';
}
let recognition=null,holding=false;
function bindTalk(){
 let b=document.getElementById('talk');if(!b)return;
 function start(){
  if(holding)return;holding=true;
  let Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Speech){holding=false;state.voiceSource='नमस्ते';state.voiceResult='Johar!';state.notice='Sample response · not recorded. Speech recognition is unavailable in this browser.';render();return}
  try{
   recognition=new Speech();recognition.lang='hi-IN';recognition.interimResults=true;
   b.classList.add('listening');document.getElementById('talk-caption').textContent='Listening…';
   recognition.onresult=e=>{let s=Array.from(e.results).map(r=>r[0].transcript).join(' ');state.voiceSource=s;state.voiceResult=translation(s);let panels=document.querySelectorAll('main section[aria-live]');if(panels[0])panels[0].querySelector('.source-text').textContent=s;if(panels[1])panels[1].querySelector('.result-text').textContent=state.voiceResult};
   recognition.onerror=()=>{state.notice='Microphone access was unavailable. Check your browser permissions or use the translator.'};
   recognition.onend=()=>{holding=false;recognition=null;if(document.getElementById('talk'))render()};
   recognition.start()
  }catch{holding=false;state.notice='Could not start microphone. Please check browser permissions.';render()}
 }
 function stop(){holding=false;if(recognition){try{recognition.stop()}catch{}}}
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);start()});
 b.addEventListener('pointerup',stop);b.addEventListener('pointercancel',stop);
 b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)start()}});
 b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();stop()}});
}
render();

