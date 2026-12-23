const text='Learning a little every day can build skills that once seemed difficult. Stay calm, focus on each word, and let accuracy guide your speed.';const prompt=document.querySelector('#prompt'),entry=document.querySelector('#entry'),timeEl=document.querySelector('#time'),wpmEl=document.querySelector('#wpm'),accEl=document.querySelector('#accuracy'),msg=document.querySelector('#message');let remaining=30,timer=null,started=false,finished=false;function draw(value=''){prompt.innerHTML=[...text].map((ch,i)=>'<span class="'+(i<value.length?(value[i]===ch?'correct':'wrong'):'')+'">'+(ch===' '?'&nbsp;':ch)+'</span>').join('')}function stats(){const typed=entry.value,correct=[...typed].filter((c,i)=>c===text[i]).length,elapsed=30-remaining;wpmEl.textContent=elapsed?Math.round(correct/5/(elapsed/60)):0;accEl.textContent=(typed.length?Math.round(correct/typed.length*100):100)+'%';draw(typed)}function finish(){clearInterval(timer);finished=true;entry.disabled=true;msg.textContent='Test complete! Your final speed is '+wpmEl.textContent+' WPM.'}function start(){if(started)return;started=true;entry.disabled=false;entry.focus();msg.textContent='Go! Keep typing.';timer=setInterval(()=>{remaining--;timeEl.textContent=remaining;stats();if(remaining<=0)finish()},1000)}function reset(){clearInterval(timer);remaining=30;started=false;finished=false;entry.value='';entry.disabled=true;timeEl.textContent='30';wpmEl.textContent='0';accEl.textContent='100%';msg.textContent='Press Start when you are ready.';draw()}entry.addEventListener('input',()=>{if(!started||finished)return;stats();if(entry.value.length>=text.length)finish()});document.querySelector('#start').addEventListener('click',start);document.querySelector('#reset').addEventListener('click',reset);draw();
// Keep a personal best on this browser and let the user copy a result.
(function(){
  const bestKey='typing-test-best-wpm',bestBox=document.createElement('div');bestBox.className='best-score';bestBox.innerHTML='Personal best: <strong id="best-wpm">0 WPM</strong>';
  document.querySelector('.stats').insertAdjacentElement('afterend',bestBox);
  const copy=document.createElement('button');copy.type='button';copy.className='secondary';copy.textContent='Copy result';copy.disabled=true;document.querySelector('#reset').insertAdjacentElement('afterend',copy);
  const style=document.createElement('style');style.textContent='.best-score{margin:-12px 0 16px;color:#657394}.best-score strong{color:#435bc1}.best-score button:disabled{opacity:.5}';document.head.append(style);
  const bestEl=document.querySelector('#best-wpm');let best=Number(localStorage.getItem(bestKey)||0);bestEl.textContent=best+' WPM';
  const originalFinish=finish;
  finish=function(){originalFinish();const score=Number(wpmEl.textContent)||0;if(score>best){best=score;localStorage.setItem(bestKey,String(best));bestEl.textContent=best+' WPM';msg.textContent+=' New personal best!';}copy.disabled=false;};
  copy.addEventListener('click',async()=>{const result='Typing Speed Test: '+wpmEl.textContent+' WPM, accuracy '+accEl.textContent+'. Personal best: '+best+' WPM.';try{await navigator.clipboard.writeText(result);msg.textContent='Result copied to clipboard.';}catch{msg.textContent=result;}});
  const originalReset=reset;reset=function(){originalReset();copy.disabled=true;};
})();
(function(){
 const key='typing-test-history',history=JSON.parse(localStorage.getItem(key)||'[]');
 const box=document.createElement('section');box.className='attempt-history';box.innerHTML='<h3>Recent attempts</h3><ol id="attempts"></ol>';document.querySelector('.panel').append(box);
 const css=document.createElement('style');css.textContent='.attempt-history{margin-top:24px;padding:16px;background:#f7f8ff;border-radius:12px}.attempt-history h3{margin-top:0}.attempt-history ol{padding-left:22px;color:#657394}';document.head.append(css);
 function draw(){document.querySelector('#attempts').innerHTML=history.length?history.map(x=>'<li>'+x.wpm+' WPM · '+x.accuracy+' accuracy</li>').join(''):'<li>No completed attempts yet.</li>';}
 const oldFinish=finish;finish=function(){oldFinish();const item={wpm:wpmEl.textContent,accuracy:accEl.textContent,date:new Date().toISOString()};history.unshift(item);history.splice(5);localStorage.setItem(key,JSON.stringify(history));draw();};
 draw();
})();

(function(){
 const key='typing-test-dark-theme',button=document.createElement('button');button.type='button';button.className='theme-toggle';button.textContent='Toggle dark theme';document.querySelector('#reset').insertAdjacentElement('afterend',button);
 const css=document.createElement('style');css.textContent='body.typing-dark{background:#111827;color:#e5e7eb}body.typing-dark .panel,body.typing-dark .attempt-history,body.typing-dark .best-score{background:#1f2937;color:#e5e7eb}body.typing-dark #prompt{color:#e5e7eb}body.typing-dark input{background:#111827;color:#fff;border-color:#4b5563}.theme-toggle{margin:8px;padding:9px 12px;border-radius:8px;cursor:pointer}';document.head.append(css);
 function apply(){const enabled=localStorage.getItem(key)==='true';document.body.classList.toggle('typing-dark',enabled);button.setAttribute('aria-pressed',String(enabled));}
 button.addEventListener('click',()=>{localStorage.setItem(key,String(localStorage.getItem(key)!=='true'));apply();});apply();
})();