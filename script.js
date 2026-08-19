const q=document.getElementById('question'), messages=document.getElementById('messages');
function setQuestion(t){q.value=t;q.focus()}
function add(cls,name,text){const d=document.createElement('div');d.className='msg '+cls;d.innerHTML=`<b>${name}</b><p>${text}</p>`;messages.appendChild(d);messages.scrollTop=messages.scrollHeight}
function ask(){
 const text=q.value.trim(); if(!text)return;
 add('user','You',text); q.value='';
 const lang=document.getElementById('language').value, level=document.getElementById('level').value;
 setTimeout(()=>{
   let answer, gap;
   const lower=text.toLowerCase();
   if(lower.includes('algebra')||lower.includes('2x')||lower.includes('variable')||lower.includes('equation')){
     gap='Algebra → variables / linear equations';
     answer=lang==='Hindi'?'Learning gap: linear equations. Step 1: 2x + 3 = 7 me pehle 3 ko dono sides se subtract karo. 2x = 4. Step 2: dono sides ko 2 se divide karo. x = 2.':'Learning gap: linear equations. Step 1: subtract 3 from both sides → 2x = 4. Step 2: divide both sides by 2 → x = 2. The key idea is to keep both sides balanced.';
   } else if(lower.includes('photosynthesis')){
     gap='Biology → photosynthesis basics';
     answer='Learning gap: the role of sunlight, water and carbon dioxide. Simple idea: plants use sunlight as energy to turn water + carbon dioxide into glucose (food), releasing oxygen. Think of it as the plant’s food-making process.';
   } else {
     gap='Concept understanding → needs clarification';
     answer=`I detected a likely concept-understanding gap. At ${level} level, let’s break your question into smaller steps. First identify what is known, then what must be found, then connect the two with the simplest rule or example.`;
   }
   add('ai','EduBridge AI',`<strong>Detected gap:</strong> ${gap}<br><br>${answer}<br><br><strong>Next practice:</strong> Try one similar problem without looking at the explanation. If you get stuck, ask “give me a hint”.`);
   document.getElementById('bar').style.width='42%';document.getElementById('progressText').textContent='Learning progress: 42%';
 },450);
}