const $ = (id) => document.getElementById(id);
const welcomeScreen = $("welcomeScreen"), menuScreen = $("menuScreen"), contentScreen = $("contentScreen");
const giftButton = $("giftButton"), music = $("backgroundMusic"), musicToggle = $("musicToggle");
$("welcomeTitle").textContent = GIFT_CONTENT.title;
$("welcomeText").textContent = GIFT_CONTENT.welcome;
function startMusic() { music.play().then(() => musicToggle.textContent = "♫ Pause music").catch(() => musicToggle.textContent = "♫ Tap to play music"); }
giftButton.addEventListener("click", () => {
  if (giftButton.classList.contains("opening")) return;
  giftButton.classList.add("opening"); startMusic();
  window.setTimeout(() => { welcomeScreen.classList.add("hidden"); menuScreen.classList.remove("hidden"); }, 950);
});
musicToggle.addEventListener("click", () => { if (music.paused) startMusic(); else { music.pause(); musicToggle.textContent = "♫ Play music"; } });

function showContent(type) {
  const area = $("contentArea"); let html = "";
  if (type === "memories") html = `<div class="content-card"><h2>${GIFT_CONTENT.memoriesTitle}</h2><p class="memory-hint">Tap a little gift to unwrap a memory ♡</p><div class="memory-gift-grid">${GIFT_CONTENT.photos.map((p,i) => `<button class="memory-package" data-memory-photo="${i}" type="button"><span class="package-bow">🎀</span><span class="package-box">🎁</span><span class="package-label">Open memory</span></button>`).join("")}</div><p class="memory-note">We may not have many photos together, but the little moments we shared still mean a lot to me. I hope we can make many new memories one day. ♡</p></div>`;
  else if (type === "places") html = `<div class="content-card places-card"><h2>${GIFT_CONTENT.placesTitle}</h2><div class="place-grid">${GIFT_CONTENT.places.map(p => `<article class="place-card"><img src="${p.image}" alt="${p.name}, Japan" loading="lazy"><div class="place-copy"><h3>${p.name}</h3><p>${p.detail}</p></div></article>`).join("")}</div><p class="place-note">One day, let's explore these beautiful places together and make new memories. ♡</p></div>`;
  else if (type === "music") html = `<h3 class="title-m">ဘယ်သူတေဘာပဲပြော‌" မမဘေးမှ သားရှိတယ်🫵🙂‍↕️🫶</h3><p>fighting<p>
  <div class="music-box"><video src="NIKI_-_You_ll_Be_in_My_Heart__Lyrics__ft._Phil_Collins(144p).mp4" controls></div>
  <p class="t">သတိ: နောက်ခံသီချင်းအရင့်ပိတ်ပေးပါ🫵😎</p>`
  else if (type === "letter") html = `<div class="content-card letter-card"><h2>${GIFT_CONTENT.letterTitle}</h2><button id="openLetter" class="letter-envelope" type="button" aria-label="Open the letter"><img src="75bc74bc3934f331f04b5e63b7cb4b65.gif"></button><div id="letterReveal" class="letter-reveal hidden"><p class="letter" id="letterBody"></p><p class="letter" id="letterSignature"></p></div></div>`;
  else if (type === "quiz") { renderQuiz("q1"); menuScreen.classList.add("hidden"); contentScreen.classList.remove("hidden"); return; }
  area.innerHTML = html; menuScreen.classList.add("hidden"); contentScreen.classList.remove("hidden");
  if (type === "memories") area.querySelectorAll("[data-memory-photo]").forEach(btn => btn.addEventListener("click", () => unwrapMemoryPhoto(Number(btn.dataset.memoryPhoto), btn)));
  if (type === "letter") setupLetterReveal();
}
document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => showContent(b.dataset.open)));
$("backButton").addEventListener("click", () => { contentScreen.classList.add("hidden"); menuScreen.classList.remove("hidden"); });
const snowLayer = $("snowLayer");
for (
  let i = 0; i < 150; i++) { const f = document.createElement("span"); f.className = "snowflake"; f.textContent = Math.random() > .45 ? "❄" : "•"; f.style.left = `${Math.random()*100}%`; f.style.fontSize = `${8+Math.random()*14}px`; f.style.animationDuration = `${7+Math.random()*10}s`; f.style.animationDelay = `${Math.random()*-16}s`; f.style.setProperty("--drift", `${-55+Math.random()*110}px`); snowLayer.appendChild(f); }

function card(inner, progress="") { $("contentArea").innerHTML = `<div class="quiz-card">${progress ? `<p class="quiz-progress">${progress}</p>` : ""}${inner}</div>`; }
function addContinue(label, fn) { const b = document.createElement("button"); b.className = "quiz-next"; b.textContent = label; b.addEventListener("click", fn); $("contentArea").querySelector(".quiz-card").appendChild(b); }
function renderQuiz(step) {
  const area = $("contentArea");
  if (step === "q1" || step === "q2") { renderMultipleChoice(step); return; }
  if (["q3a","q3b","q3c","q3branch"].includes(step)) { renderOldFlow(step); return; }
  if (step === "q4") { renderQ4(); return; }
  if (step === "q5") { renderQ5(); return; }
  if (step === "done") { card(`<div class="quiz-result-emoji">/crying-bear.gif</div><h2>Dear Sister ♡</h2><p class="quiz-question">Thank you for sharing this memory with me. ♡</p>`); addContinue("Play again ♡", () => renderQuiz("q1")); }
}
function renderMultipleChoice(step) {
  const item = GIFT_CONTENT[step];
  let remaining = item.choices.map((_,i)=>i), mistakes = 0;
  function draw(message="") {
    const gif = step === "q1" ? "for-you-cat.gif" : "ff8600bb9ad669dc71d10f5a6d98afee.gif";
    card(`<img class="quiz-gif" src="${gif}" alt="Cute animated sticker"><div class="quiz-question">${item.question}</div><div class="quiz-choices">${remaining.map(i=>`<button class="quiz-choice" data-choice="${i}" type="button">${i+1}. ${item.choices[i]}</button>`).join("")}</div><p class="quiz-feedback">${message}</p>`);
    $("contentArea").querySelectorAll("[data-choice]").forEach(b=>b.addEventListener("click",()=>{
      const chosen=Number(b.dataset.choice);
      if(chosen===item.correct){
        if(step==="q1"){ card(`<img class="quiz-gif" src="ba49672351ba981dca8f9623c16f06bd.gif"><p class="quiz-question">မှန်တယ် 😉👍</p>`); addContinue("Continue →",()=>renderQuiz("q2")); }
        else { card(`<img class="quiz-gif" src="ba6831318992e8ad10554a21f59086d6.gif" alt="Cute sticker"><p class="quiz-question">${item.correctMessage}</p>`); addContinue("Continue →",()=>renderQuiz("q3a")); }
      } else {
        mistakes++;
        b.classList.add("answer-fading"); b.disabled=true;
        const msg=item.wrongMessages[Math.min(mistakes-1,3)];
        const feedback=$("contentArea").querySelector(".quiz-feedback"); if(feedback) feedback.textContent=msg;
        window.setTimeout(()=>{
          remaining=remaining.filter(i=>i!==chosen);
          if(remaining.length===0){
            card(`<img class="quiz-gif" src="assets/gifs/crying-bear.gif" alt="Crying cute bear"><p class="quiz-question">${msg}</p>`);
            addContinue("Continue →",()=>step==="q1"?renderQuiz("q2"):renderQuiz("q3a"));
          } else draw(msg);
        },650);
      }
    }));
  }
  draw();
}
function renderOldFlow(step) {
  const f=GIFT_CONTENT.q3Flow;
  if(step==="q3a") drawOld(f.first,"Question 3",0,()=>renderQuiz("q3b"),()=>renderQuiz("q3branch"));
  if(step==="q3b") drawOld(f.second,"Question 3 · 2",0,()=>renderQuiz("q3c"),()=>renderQuiz("q3branch"));
  if(step==="q3c") drawOld(f.third,"Question 3 · 3",0,()=>showOldResult(f.happy),()=>renderQuiz("q3branch"));
  if(step==="q3branch") drawOld(f.branch,"One more question",0,()=>showOldResult(f.branchA),()=>showOldResult(f.branchB));
}
function drawOld(item,label,unused,onA,onB){
  card(`<p class="quiz-progress">${label}</p><img class="quiz-gif" src="ff8600bb9ad669dc71d10f5a6d98afee.gif" alt="Cute animated GIF"><div class="quiz-question">${item.question}</div><div class="quiz-choices">${item.choices.map((c,i)=>`<button class="quiz-choice" data-a="${i}">${c}</button>`).join("")}</div>`);
  $("contentArea").querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{ $("contentArea").querySelectorAll("[data-a]").forEach(x=>x.disabled=true); addContinue("Continue →",Number(b.dataset.a)===0?onA:onB); }));
}
function showOldResult(message){ card(`<div class="quiz-result-emoji">💌</div><p class="quiz-question">${message}</p>`); addContinue("Continue →",()=>renderQuiz("q4")); }
function renderQ4(){
  const q=GIFT_CONTENT.q4;
  card(`<p class="quiz-progress">Question 4</p><img class="quiz-gif" src="images.jpeg" alt="Cute sticker"><div class="quiz-question">${q.question}</div><div class="quiz-choices q4-choices"><button class="quiz-choice" id="q4yes" type="button">A. ${q.choices[0]}</button><button class="quiz-choice dodge-button" id="q4no" type="button">B. ${q.choices[1]}</button></div><p class="quiz-feedback" id="q4feedback"></p>`);
  $("q4yes").addEventListener("click",()=>{ card(`<img class="quiz-gif" src="a3c0b7155db8492710be781882bdea9e.gif" alt="Cute sticker"><p class="quiz-question">${q.yes}</p>`); addContinue("Continue →",()=>renderQuiz("q5")); });
  const no=$("q4no"), zone=$("contentArea").querySelector(".quiz-card");
  no.addEventListener("pointerenter",moveDodgeButton); no.addEventListener("click",moveDodgeButton);
  function moveDodgeButton(){
    no.classList.add("dodging"); no.style.position="absolute";
    const maxX=Math.max(8,zone.clientWidth-no.offsetWidth-24), maxY=Math.max(120,zone.clientHeight-no.offsetHeight-24);
    no.style.left=`${8+Math.random()*Math.max(0,maxX-8)}px`;
    no.style.top=`${120+Math.random()*Math.max(0,maxY-120)}px`;
    $("q4feedback").textContent="ဟင်… ဖမ်းလို့မရဘူးလား 😝";
  }
}
function renderQ5(){
  const q=GIFT_CONTENT.q5;
  card(`<p class="quiz-progress">Question 5</p><img class="quiz-gif" src="sseeyall-bubu-dudu.gif"><div class="quiz-question">${q.question}</div><textarea id="memoryAnswer" class="memory-input" placeholder="Write your memory here..."></textarea><button class="quiz-next" id="memorySubmit" type="button">Submit ♡</button><p class="quiz-feedback" id="memoryFeedback"></p>`);
  $("memorySubmit").addEventListener("click",()=>{
    const answer=$("memoryAnswer").value.trim();
    if(!answer){ $("memoryFeedback").textContent="Memory လေးတစ်ခု ရေးပေးပါဦး ♡"; return; }
    card(`<img class="quiz-gif" src="images.png"><p class="memory-thanks">${escapeHTML(q.thank)}</p><p class="quiz-question">Thank you for sharing your memory with me. ♡</p>`);
    addContinue("Finish ♡",()=>{ card(`<img class="quiz-gif" src="crying-bear.gif"><p class="memory-thanks">${escapeHTML(q.finalMessage)}</p>`); addContinue("Back to gifts",()=>{contentScreen.classList.add("hidden");menuScreen.classList.remove("hidden");}); });
  });
}
function unwrapMemoryPhoto(index, button){
  const p=GIFT_CONTENT.photos[index]; button.disabled=true; button.classList.add("unwrap");
  window.setTimeout(()=>{
    const figure=document.createElement("figure"); figure.className="revealed-memory";
    const img=document.createElement("img"); img.src=p.src; img.alt="A memory with Dear Sister";
    img.addEventListener("error",()=>{
      img.remove();
      const placeholder=document.createElement("div");
      placeholder.className="photo-placeholder";
      placeholder.innerHTML="<span>♡</span><small>Add photo</small>";
      figure.insertBefore(placeholder, figure.firstChild);
    },{once:true});
    const caption=document.createElement("figcaption"); caption.textContent=p.caption;
    img.addEventListener("click",()=>openPhotoLightbox(p.src,p.caption));
    figure.append(img,caption); button.replaceWith(figure);
  },700);
}
function setupLetterReveal(){
  $("openLetter").addEventListener("click",()=>{
    const reveal=$("letterReveal"); reveal.classList.remove("hidden"); $("openLetter").classList.add("envelope-opened"); $("openLetter").disabled=true;
    const body=$("letterBody"), sign=$("letterSignature");
    const fullBody=GIFT_CONTENT.letter, fullSign=GIFT_CONTENT.signature;
    let part=0, line=0, char=0;
    const bodyLines=fullBody.split("\n"), signLines=fullSign.split("\n");
    function typeNext(){
      const lines=part===0?bodyLines:signLines;
      const target=part===0?body:sign;
      if(line>=lines.length){ if(part===0){part=1;line=0;char=0;window.setTimeout(typeNext,380);} return; }
      const current=lines[line];
      if(char===0 && line>0) target.append(document.createTextNode("\n"));
      target.append(document.createTextNode(current.charAt(char)));
      char++;
      if(char>=current.length){line++;char=0;window.setTimeout(typeNext,360);} else window.setTimeout(typeNext,42);
    }
    typeNext();
  });
}
function openPhotoLightbox(src, caption){
  const overlay=document.createElement("div"); overlay.className="photo-lightbox"; overlay.setAttribute("role","dialog"); overlay.setAttribute("aria-label",caption||"Photo preview");
  const img=document.createElement("img"); img.src=src; img.alt=caption||"Enlarged memory photo";
  const close=document.createElement("button"); close.type="button"; close.textContent="×"; close.setAttribute("aria-label","Close photo");
  close.addEventListener("click",()=>overlay.remove()); overlay.addEventListener("click",e=>{if(e.target===overlay)overlay.remove();});
  overlay.append(img,close); document.body.appendChild(overlay);
}

function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
