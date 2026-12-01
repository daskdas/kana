'use strict';

{
 const {characters,words}=window.hibiKanji;
 const selectedKanji=new Set();
 const browser=byId('kanji-browser');
 const landing=byId('kanji-landing');
 let activeCollection;
 const groupPicker=byId('kanji-group');
 const list=byId('kanji-groups');
 const detail=byId('kanji-detail');
 const practice=byId('kanji-round');
 const wordIndex=new Map(words.map(word=>[word.id,word]));
 let session;
 const credit='<p class="kanji-credit"><a href="THIRD_PARTY_NOTICES.md#kanji-phase-1">KANJIDIC2 and JMdict · EDRDG · Sources and licences</a></p>';

 function updatePicker(){
  byId('kanji-count').textContent=selectedKanji.size+' selected';
  byId('kanji-start').disabled=!selectedKanji.size;
  byId('kanji-all').textContent=selectedKanji.size===characters.length?'Clear all':'Select all';
  for(const section of list.querySelectorAll('details')){
   const inputs=[...section.querySelectorAll('input')];
   for(const input of inputs)input.checked=selectedKanji.has(input.value);
   const count=inputs.filter(input=>input.checked).length;
   section.querySelector('.kanji-group-count').textContent=count+' selected';
   section.querySelector('.kanji-bulk').textContent=count===inputs.length?'Clear group':'Select group';
  }
 }

 function setSelected(items,checked){
  for(const id of items)checked?selectedKanji.add(id):selectedKanji.delete(id);
  updatePicker();
 }

 function showDetail(character){
  detail.hidden=false;
  detail.innerHTML='<div class="bar"><h2 id="kanji-detail-title" tabindex="-1" lang="ja"></h2><button type="button">Close</button></div><p></p><dl></dl><h3>Related words</h3><ul></ul>';
  detail.querySelector('h2').textContent=character.literal;
  detail.querySelector('p').textContent=character.meanings.join(' · ');
  const facts={
   'On’yomi':character.on.join(' · '),
   'Kun’yomi':character.kun.join(' · '),
   'Stroke count':character.strokes,
   'Classical radical':character.radical,
   'School grade':character.grade,
   'JLPT estimate':character.jlpt
  };
  for(const [label,value] of Object.entries(facts)){
   const term=document.createElement('dt'), description=document.createElement('dd');
   term.textContent=label;
   description.textContent=value||'Unavailable';
   if(label.endsWith('yomi'))description.lang='ja';
   detail.querySelector('dl').append(term,description);
  }
  for(const id of character.words){
   const word=wordIndex.get(id), item=document.createElement('li'), japanese=document.createElement('span');
   japanese.lang='ja';japanese.textContent=word.literal+' · '+word.reading;
   item.append(japanese,' · '+word.meaning);
   detail.querySelector('ul').append(item);
  }
  const returnTo=document.activeElement;
  detail.querySelector('button').onclick=()=>{detail.hidden=true;returnTo.focus()};
  detail.querySelector('h2').focus();
 }

 function renderGroups(){
  const grouping=groupPicker.value;
  const groups=new Map();
  const ordered=['frequency','grade'].includes(grouping)?[...characters].sort((a,b)=>(a[grouping]??Infinity)-(b[grouping]??Infinity)):characters;
  for(const character of ordered){
   const label=grouping==='theme'?character.theme:grouping==='grade'?character.grade?'Grade '+character.grade:'Grade unavailable':character.frequency?'Ranked by newspaper frequency':'Frequency unavailable';
   if(!groups.has(label))groups.set(label,[]);
   groups.get(label).push(character);
  }
  list.replaceChildren();
  for(const [label,items] of groups){
   const section=document.createElement('details');
   section.className='category-card';
   section.open=groups.size===1;
   section.innerHTML='<summary><span></span><small class="kanji-group-count"></small></summary><button class="kanji-bulk"></button><div class="rows"></div>';
   section.querySelector('summary span').textContent=label;
   section.querySelector('.kanji-bulk').onclick=()=>setSelected(items.map(item=>item.id),!items.every(item=>selectedKanji.has(item.id)));
   for(const character of items){
    const chip=document.createElement('div'), label=document.createElement('label'), box=document.createElement('input'), glyph=document.createElement('span'), info=document.createElement('button');
    chip.className='kanji-chip';label.className='row';box.type='checkbox';box.value=character.id;
    box.onchange=()=>setSelected([character.id],box.checked);
    glyph.lang='ja';glyph.textContent=character.literal;
    info.type='button';info.textContent='Details';info.setAttribute('aria-label','Details for '+character.literal);
    info.onclick=()=>showDetail(character);
    label.append(box,glyph);chip.append(label,info);section.querySelector('.rows').append(chip);
   }
   list.append(section);
  }
  updatePicker();
 }

 function choicesFor(prompt,kind){
  const pool=kind==='meaning'?characters.map(c=>c.meanings[0]):kind==='reading'?words.map(w=>w.reading):words.map(w=>w.meaning);
  const alternatives=new Set([prompt.solution.toLowerCase(),...prompt.alternatives.map(answer=>answer.toLowerCase())]);
  const distractors=[...new Set(pool)].filter(answer=>!alternatives.has(answer.toLowerCase()));
  return deckShuffle([prompt.solution,...deckShuffle(distractors).slice(0,3)]);
 }

 function deckShuffle(items){
  const shuffled=items.slice();
  for(let i=shuffled.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
  }
  return shuffled;
 }

 function drawPrompt(){
  const {items,index,correct,kind}=session;
  if(index===items.length){
   practice.innerHTML='<div class="stacked-response"><h2 tabindex="-1">Round complete</h2><p></p><button class="primary" data-kanji-resume>Back to selection</button>'+credit+'</div>';
   practice.querySelector('p').textContent=correct+' of '+items.length+' correct';
   practice.querySelector('h2').focus();
   return;
  }
  const prompt=items[index];
  practice.innerHTML='<div class="bar"><button data-kanji-resume>← Back</button><span></span></div><div class="glyph kanji-prompt" lang="ja"></div><div class="stacked-response"><h2 tabindex="-1"></h2><p class="kanji-context"></p><div class="kanji-choices"></div><p role="status"></p><button class="primary kanji-next" hidden>Next</button>'+credit+'</div>';
  practice.querySelector('.bar span').textContent=(index+1)+' of '+items.length;
  practice.querySelector('.kanji-prompt').textContent=prompt.literal;
  practice.querySelector('h2').textContent=kind==='reading'?'Choose the reading':'Choose the meaning';
  const context=practice.querySelector('.kanji-context');
  context.textContent=prompt.context||'';context.hidden=!prompt.context;
  const answers=choicesFor(prompt,kind);
  for(const answer of answers){
   const button=document.createElement('button');
   button.textContent=answer;
   if(kind==='reading')button.lang='ja';
   button.onclick=()=>{
    const ok=answer===prompt.solution;
    session.correct+=Number(ok);
    session.streak=ok?session.streak+1:0;
    if(comboMilestones.includes(session.streak))playComboChime(comboMilestones.indexOf(session.streak));
    for(const choice of practice.querySelectorAll('.kanji-choices button')){
     choice.disabled=true;
     if(choice.textContent===prompt.solution)choice.classList.add('kanji-correct');
    }
    const feedback=practice.querySelector('[role=status]');
    feedback.textContent=(ok?'Correct · ':'Answer · ')+prompt.solution+(prompt.feedback?' · '+prompt.feedback:'');
    const next=practice.querySelector('.kanji-next');
    next.hidden=false;
    next.textContent=index+1===items.length?'See results':'Next';
    next.onclick=()=>{session.index++;drawPrompt()};
    next.focus();
   };
   practice.querySelector('.kanji-choices').append(button);
  }
  practice.querySelector('h2').focus();
 }

 function openCollection(card){
  activeCollection=card;
  const collection=card.dataset.kanjiCollection;
  if(collection!=='custom')groupPicker.value=collection;
  byId('kanji-group-control').hidden=collection!=='custom';
  byId('kanji-collection-title').textContent=card.querySelector('strong').textContent;
  byId('kanji-collection-description').textContent=card.querySelector('.kanji-tile-copy>span').textContent;
  landing.hidden=true;
  browser.hidden=false;
  detail.hidden=true;
  renderGroups();
  byId('kanji-collection-title').focus();
  window.scrollTo(0,0);
 }

 function showLanding(){
  browser.hidden=true;
  landing.hidden=false;
 }

 for(const card of landing.querySelectorAll('[data-kanji-collection]')){
  card.onclick=()=>openCollection(card);
 }
 byId('Kanji').addEventListener('click',showLanding);
 byId('kanji-back').onclick=()=>{showLanding();activeCollection.focus()};
 practice.addEventListener('click',event=>{
  if(!event.target.closest('[data-kanji-resume]'))return;
  openPage('Kanji');
  openCollection(activeCollection);
 });
 groupPicker.onchange=()=>{detail.hidden=true;renderGroups()};
 byId('kanji-all').onclick=()=>setSelected(characters.map(c=>c.id),selectedKanji.size!==characters.length);
 byId('kanji-start').onclick=()=>{
  const kind=byId('kanji-task').value;
  const chosen=characters.filter(character=>selectedKanji.has(character.id));
  const vocabulary=[...new Set(chosen.flatMap(character=>character.words))].map(id=>wordIndex.get(id));
  const prompts=kind==='meaning'?chosen.map(c=>({literal:c.literal,solution:c.meanings[0],alternatives:c.meanings.slice(1),feedback:c.meanings.slice(1).join(' · ')})):vocabulary.map(w=>({
   literal:w.literal,
   solution:kind==='reading'?w.reading:w.meaning,
   context:kind==='reading'?w.meaning:w.reading,
   alternatives:kind==='reading'?w.otherReadings:w.otherMeanings,
   feedback:kind==='reading'?w.meaning:w.reading
  }));
  session={kind,items:deckShuffle(prompts).slice(0,10),index:0,correct:0,streak:0};
  prepareComboAudio();
  byId('setup').hidden=true;
  practice.hidden=false;
  window.scrollTo(0,0);
  drawPrompt();
 };
}
