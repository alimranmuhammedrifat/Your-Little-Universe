(()=>{
  const cfg=window.SITE_CONFIG||{};
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const backgroundAudio=$('#background-music');
  backgroundAudio.src=cfg.audio?.main||'resources/audio/background-music.mp3';
  let T={}, currentQuiz=0, quizAnswers=[], quizStage='answer', popped=new Set(), chosenGift='';
  const questions=()=>[T.quiz?.q1,T.quiz?.q2,T.quiz?.q3,T.quiz?.q4,T.quiz?.q5];
  function parseIni(raw){const out={};let section='';raw.split(/\r?\n/).forEach(line=>{line=line.trim();if(!line||line.startsWith(';')||line.startsWith('#'))return;if(line.startsWith('[')&&line.endsWith(']')){section=line.slice(1,-1);out[section]={};return}const i=line.indexOf('=');if(i>0&&section)out[section][line.slice(0,i).trim()]=line.slice(i+1).replace(/\\n/g,'\n').trim()});return out}
  function fallback(){return {opening:{heading:'A Little Universe of You',subtitle:'A universe for the person I fixed for my life journey,,,,,',button:'Explore',background_names:'Trisha, Trishu, Jantu, Cutie'},suspense:{heading:'Someone special have a birthday today',subtitle:'👀👀👀👀',button:'Want to know who?'},birthday:{heading:"It's Your Birthday, ma'am😁",subtitle:'Today is all about you!',button:'???'},balloons:{heading:'Pop the balloons!',subtitle:'Tap each balloon and discover something special 💗',message1:"You've most beautiful eyes in the world😍",message2:'Every time you smile, I lose my mind😵‍💫',message3:'Your words heal my heart like magic. Are you a magician?🤔',message4:'Whether near or far, wherever you may be, the final line will always be: "Love you dear🥰"'},quiz:{heading:'A little quiz made just for you 💗',q1:'Do you know how much I love you?',q1_feedback:'There is no scale to measure this🤕🤕',q2:"What's your favorite gift?",q3:'Do you remember our first conversation date?',q3_answer:'1 December 2025',q3_feedback:'The beautiful day',q4:'Do you remember the day our journey began?',q4_answer:'31 August 2026',q4_feedback:"That's not good☹️",q5:'When do you feel the happiest?',all_correct:"ok dear let's get to the next"},gifts:{heading:'What gift do you want from me?',subtitle:'Choose wisely! 🤭',option1:'Unlimited Chocolate 🍫',option2:'Unlimited Ice Cream 🍦',reveal:'Congratulations! You won unlimited chocolate and ice cream for a lifetime!',saree:'And one saree is still due for you! 😁'},addiction:{heading:"Do you know I'm addicted?",button:'What?'},confession:{heading:'A little confession 💗',message:"I'm addicted to you, your eyes, your voice and soooooo many more,,,,"},letter:{heading:'Happy birthday my love',subtitle:'A little secret letter for you 💗',open_button:'Tap to open',letter_body:'YOUR LETTER GOES HERE'},final:{message:'Love you sooooo much jantush and missing you on this special day.',reply_placeholder:'Write your reply here...',reply_button:'Send Reply 💌'}}}
  async function loadText(){try{const r=await fetch(cfg.textFile||'resources/content/texts.txt');if(!r.ok)throw Error();T=parseIni(await r.text())}catch(e){T=fallback();showToast('Could not load texts.txt — using built-in fallback.')}}
  function applyText(){
    $$('[data-text]').forEach(el=>{const [s,k]=el.dataset.text.split('.');if(T[s]?.[k]!=null)el.textContent=T[s][k]});
    $$('[data-placeholder]').forEach(el=>{const [s,k]=el.dataset.placeholder.split('.');if(T[s]?.[k]!=null)el.placeholder=T[s][k]});
    $('#ghost-names').innerHTML=(T.opening?.background_names||'Trisha, Trishu, Jantu, Cutie').split(',').map((n,i)=>`<span style="left:${8+i*23}%;top:${18+(i%2)*55}%;--r:${i%2?12:-12}deg">${esc(n.trim())}</span>`).join('');
    $('#cake-image').src=cfg.images?.birthdayCake||'resources/images/birthday-cake.svg';$('#quiz-memory').src=cfg.images?.quizMemory||'resources/images/quiz-memory.png';$('#chocolate-image').src=cfg.images?.giftChocolate||'resources/images/gift-chocolate.svg';$('#icecream-image').src=cfg.images?.giftIcecream||'resources/images/gift-icecream.svg';
    (cfg.images?.heart||[]).forEach((src,i)=>{const el=$('#heart-img-'+(i+1));if(el)el.src=src});$('#letter-copy').textContent=T.letter?.letter_body||'YOUR LETTER GOES HERE';
  }
  function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function showToast(m){const el=$('#toast');el.textContent=m;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
  function go(name){$$('.scene').forEach(x=>x.classList.remove('active'));const target=$('#scene-'+name);if(target){target.classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}$('#music-player').classList.toggle('player-hidden',name==='final');if(name==='quiz')startQuiz();if(name==='birthday')celebrate();if(name==='letter'){$('#letter-next').classList.add('hidden');$('#envelope').classList.remove('open');$('#envelope').classList.remove('letter-revealed');$('#open-letter').classList.remove('hidden')} }
  $$('[data-next]').forEach(b=>b.addEventListener('click',()=>{
    // Scene 02 starts only the short celebration sound; Scene 03 starts only the BGM.
    if(b.closest('#scene-suspense')) playCelebration();
    if(b.closest('#scene-birthday')) startBackgroundMusic();
    go(b.dataset.next);
  }));
  function celebrate(){const box=$('#confetti');box.innerHTML='';for(let i=0;i<56;i++){const p=document.createElement('i');p.className='confetti-piece';p.style.left=Math.random()*100+'%';p.style.animationDelay=Math.random()*1.2+'s';p.style.background=['#e7a5c8','#b8a8ed','#f7d4a8','#fff'][i%4];box.append(p)}}
  function playTone(kind){
    try{
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      const c=new C(),now=c.currentTime;
      if(kind==='pop'){
        const len=Math.floor(c.sampleRate*.11),buf=c.createBuffer(1,len,c.sampleRate),data=buf.getChannelData(0);
        for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/len,2);
        const src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain();
        src.buffer=buf;filter.type='highpass';filter.frequency.value=520;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.20,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+.12);
        src.connect(filter).connect(gain).connect(c.destination);src.start(now);src.stop(now+.12);
      }else{
        const notes=kind==='gift'?[784,988,1175]:[587,784];
        notes.forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f,now+i*.09);g.gain.setValueAtTime(.0001,now+i*.09);g.gain.exponentialRampToValueAtTime(kind==='gift'?.10:.065,now+i*.09+.025);g.gain.exponentialRampToValueAtTime(.0001,now+i*.09+.42);o.connect(g).connect(c.destination);o.start(now+i*.09);o.stop(now+i*.09+.44)});
      }
      setTimeout(()=>c.close(),1000);
    }catch(e){}
  }
  function playCelebration(){
    const a=$('#celebration-audio');if(!a)return;
    a.src=cfg.audio?.celebration||'resources/audio/celebration.mp3';
    a.volume=.52;a.currentTime=0;
    const p=a.play();if(p&&p.catch)p.catch(()=>showToast('Your browser blocked the celebration sound. Tap the button again to retry.'));
  }
  function startBackgroundMusic(){
    if(!backgroundAudio)return;
    // Do not reset or touch the independent celebration audio.
    backgroundAudio.volume=.38;
    const p=backgroundAudio.play();
    if(p&&p.then)p.then(()=>{ $('#music-toggle').textContent='Ⅱ'; $('#music-state').textContent='Now playing'; }).catch(()=>{ $('#music-state').textContent='Tap play to start'; showToast('Your browser blocked background music. Use the music player to start it.'); });
  }
  $$('.balloon-card').forEach(card=>card.addEventListener('click',()=>{const n=Number(card.dataset.balloon);if(popped.has(n))return;popped.add(n);card.classList.add('popped');playTone('pop');card.querySelector('.balloon-message').textContent=T.balloons?.['message'+n]||'';setTimeout(()=>{card.querySelector('.balloon').style.display='none';card.querySelector('.balloon-message').classList.add('revealed')},220);$('#balloon-progress').textContent=`${popped.size} / 4 popped`;if(popped.size===4){$('#to-quiz').classList.remove('hidden');showToast('All four little messages are yours 💗')}}));$('#to-quiz').addEventListener('click',()=>go('quiz'));
  function startQuiz(){currentQuiz=0;quizAnswers=[];quizStage='answer';renderQuestion()}
  function renderQuestion(){const card=$('.quiz-card');if(card){card.classList.remove('question-swap');void card.offsetWidth;card.classList.add('question-swap')}const qs=questions();$('#question-count').textContent=`Question ${currentQuiz+1} of 5`;$('#quiz-progress').style.width=((currentQuiz+1)*20)+'%';$('#question-label').textContent=qs[currentQuiz]||'';$('#quiz-answer').value='';$('#quiz-answer').disabled=false;$('#quiz-feedback').textContent='';$('#quiz-memory').classList.add('hidden');$('#quiz-next').disabled=false;$('#quiz-next').textContent='Submit answer';quizStage='answer';$('#quiz-answer').focus({preventScroll:true})}
  function norm(s){return s.toLowerCase().replace(/[.,]/g,'').replace(/\s+/g,' ').trim()}
  async function sendQuiz(){const payload={_subject:'Birthday website — quiz answers',q1:quizAnswers[0],q2:quizAnswers[1],q3:quizAnswers[2],q4:quizAnswers[3],q5:quizAnswers[4]};const btn=$('#quiz-next');btn.disabled=true;btn.textContent='Sending...';try{const r=await fetch(cfg.formspreeEndpoint,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify(payload)});if(!r.ok)throw Error('submission failed');showToast(T.quiz?.all_correct||'Thank you for answering 💗');setTimeout(()=>go('gifts'),700)}catch(e){showToast('Could not send answers. Check your connection and Formspree settings.');btn.disabled=false;btn.textContent='Try sending again';}}
  $('#quiz-form').addEventListener('submit',async e=>{e.preventDefault();const btn=$('#quiz-next');if(quizStage==='next'){if(currentQuiz===4){await sendQuiz();return}currentQuiz++;renderQuestion();return}
    const val=$('#quiz-answer').value.trim();if(!val){$('#quiz-feedback').textContent='Please write an answer first.';return}const i=currentQuiz;quizAnswers[i]=val;let ok=true,fb='';
    if(i===0){fb=T.quiz?.q1_feedback||'There is no scale to measure this🤕🤕'}
    else if(i===2){ok=norm(val)===norm(T.quiz?.q3_answer||'1 December 2025');fb=ok?'You remembered the beautiful day! 💗':(T.quiz?.q3_feedback||'The beautiful day');if(!ok)$('#quiz-memory').classList.remove('hidden')}
    else if(i===3){ok=norm(val)===norm(T.quiz?.q4_answer||'31 August 2026');fb=ok?'You remembered it! 💗':(T.quiz?.q4_feedback||"That's not good☹️")}
    else fb=(i===1?'ooo🫠':'Okkkk🙂');
    $('#quiz-feedback').classList.remove('feedback-pop');void $('#quiz-feedback').offsetWidth;$('#quiz-feedback').classList.add('feedback-pop');$('#quiz-feedback').textContent=fb;$('#quiz-feedback').style.color=(i===2||i===3)?(ok?'#7e9d87':'#a56f91'):'#a56f91';$('#quiz-answer').disabled=true;quizStage='next';btn.textContent=currentQuiz===4?'Finish quiz 💌':'Next →';
  });
  $$('.gift-card').forEach(b=>b.addEventListener('click',()=>{if(chosenGift)return;chosenGift=b.dataset.gift;b.classList.add('selected');$$('.gift-card').forEach(x=>x.disabled=true);$('#gift-reveal').classList.remove('hidden');playTone('gift')}));
  $('#open-letter').addEventListener('click',()=>{const env=$('#envelope');if(!env.classList.contains('open')){env.classList.add('open');playTone('gift');$('#open-letter').classList.add('hidden');setTimeout(()=>env.classList.add('letter-revealed'),620);setTimeout(()=>$('#letter-next').classList.remove('hidden'),2200)}});$('#letter-next').addEventListener('click',()=>go('final'));
  $('#reply-form').addEventListener('submit',async e=>{e.preventDefault();const btn=e.currentTarget.querySelector('button'),status=$('#reply-status');if(!$('#reply-text').value.trim()){status.textContent='Write a little reply first.';return}btn.disabled=true;status.textContent='Sending...';const data=new FormData(e.currentTarget);try{const r=await fetch(cfg.formspreeEndpoint,{method:'POST',body:data,headers:{'Accept':'application/json'}});if(!r.ok)throw Error();status.textContent='Your reply has been sent 💗';e.currentTarget.reset()}catch(err){status.textContent='Could not send right now. Please try again.';btn.disabled=false}});

  const scene11Video=$('#scene11-video'),videoReveal=$('#video-reveal'),videoPlay=$('#scene11-play');
  if(scene11Video){scene11Video.src=cfg.video?.scene11||'resources/videos/trishu-gift-video.mp4';scene11Video.poster=cfg.video?.poster||'resources/images/gift-chocolate.jpg';}
  $('#scene11-entry').addEventListener('click',()=>go('video-gift'));
  $('#video-gift-open').addEventListener('click',()=>{
    const gift=$('#video-gift-open');if(gift.classList.contains('opened'))return;
    gift.classList.add('opened');playTone('gift');videoReveal.classList.remove('hidden');
    if(scene11Video){
      const p=scene11Video.play();
      if(p&&p.then)p.then(()=>videoPlay.classList.add('hidden')).catch(()=>videoPlay.classList.remove('hidden'));
      else videoPlay.classList.remove('hidden');
    }
  });
  videoPlay.addEventListener('click',()=>{scene11Video.play().then(()=>videoPlay.classList.add('hidden')).catch(()=>showToast('Please tap Play again to start the video.'))});
  scene11Video.addEventListener('play',()=>videoPlay.classList.add('hidden'));
  const audio=backgroundAudio,toggle=$('#music-toggle'),state=$('#music-state');async function toggleMusic(){if(audio.paused){try{await audio.play();toggle.textContent='Ⅱ';state.textContent='Now playing'}catch(e){state.textContent='Tap again to play';showToast('Your browser blocked playback. Tap play once more.')}}else{audio.pause();toggle.textContent='▶';state.textContent='Paused'}}toggle.addEventListener('click',toggleMusic);$('#music-volume').addEventListener('click',()=>{audio.muted=!audio.muted;$('#music-volume').textContent=audio.muted?'×':'♫'});
  audio.addEventListener('pause',()=>{toggle.textContent='▶';if(!audio.ended)state.textContent='Paused'});audio.addEventListener('play',()=>{toggle.textContent='Ⅱ';state.textContent='Now playing'});
  const starBox=$('#stars');for(let i=0;i<58;i++){const s=document.createElement('span');s.className='star';s.textContent=['✦','✧','·','⋆','♡'][i%5];s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.setProperty('--s',(8+Math.random()*17)+'px');s.style.setProperty('--d',(2+Math.random()*4)+'s');starBox.append(s)}
  const decor=$('#cute-decor');const motifs=['♡','୨୧','✿','✧','⋆','ღ','❀','♥'];for(let i=0;i<26;i++){const d=document.createElement('span');d.className='decor-piece';d.textContent=motifs[i%motifs.length];d.style.left=(Math.random()*96+2)+'%';d.style.top=(Math.random()*94+3)+'%';d.style.setProperty('--delay',(-Math.random()*12)+'s');d.style.setProperty('--size',(14+Math.random()*20)+'px');d.style.setProperty('--tilt',(Math.random()*50-25)+'deg');decor.append(d)}
  const glitter=$('#cursor-glitter');document.addEventListener('pointermove',e=>{if(matchMedia('(pointer:coarse)').matches)return;glitter.style.opacity='.9';glitter.style.left=e.clientX+'px';glitter.style.top=e.clientY+'px'});document.addEventListener('pointerleave',()=>glitter.style.opacity='0');
  loadText().then(applyText);
})();
