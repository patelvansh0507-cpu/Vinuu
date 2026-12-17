const NS = "http://www.w3.org/2000/svg";
const languages = [
  ["હું તને પ્રેમ કરું છું","Gujarati"], ["मैं तुमसे प्यार करता हूँ","Hindi"],
  ["Te amo","Spanish"], ["Je t’aime","French"], ["愛してる","Japanese"],
  ["사랑해","Korean"], ["أحبك","Arabic"], ["Ti amo","Italian"],
  ["Ich liebe dich","German"], ["Eu te amo","Portuguese"],
  ["我爱你","Chinese"], ["আমি তোমাকে ভালোবাসি","Bengali"],
  ["Я тебя люблю","Russian"], ["Seni seviyorum","Turkish"],
  ["Mahal kita","Filipino"], ["Kocham cię","Polish"],
  ["Σ’ αγαπώ","Greek"], ["Nakupenda","Swahili"],
  ["আমি তোমায় ভালোবাসি","Bengali"], ["愛してるよ","Japanese"],
  ["હું તને ચાહું છું","Gujarati"], ["Te quiero","Spanish"],
  ["Ik hou van jou","Dutch"], ["Volim te","Croatian"],
  ["Aishiteru","Japanese"], ["我愛你","Chinese"],
  ["אני אוהב אותך","Hebrew"], ["Jeg elsker deg","Norwegian"],
  ["Szeretlek","Hungarian"], ["Saya cinta kamu","Indonesian"]
];

const questions = [
  { language:"Gujarati", prompt:"How do you say “I love you” in Gujarati?", correct:"હું તને પ્રેમ કરું છું", options:["હું તને પ્રેમ કરું છું","હું તને યાદ કરું છું","શુભ સવાર","કેમ છો?"], flower:"🌹", name:"Rose", note:"A rose, made from the words closest to home." },
  { language:"Hindi", prompt:"How do you say “I love you” in Hindi?", correct:"मैं तुमसे प्यार करता हूँ", options:["धन्यवाद","मैं तुमसे प्यार करता हूँ","नमस्ते","शुभ रात्रि"], flower:"🪷", name:"Lotus", note:"A lotus blooms from a language full of warmth." },
  { language:"Spanish", prompt:"How do you say “I love you” in Spanish?", correct:"Te amo", options:["Hola","Gracias","Te amo","Buenas noches"], flower:"🌷", name:"Tulip", note:"A tulip unfolds, one little word at a time." },
  { language:"Japanese", prompt:"How do you say “I love you” in Japanese?", correct:"愛してる", options:["こんにちは","ありがとう","さようなら","愛してる"], flower:"🌸", name:"Cherry blossom", note:"A cherry blossom, delicate and beautiful." },
  { language:"French", prompt:"How do you say “I love you” in French?", correct:"Je t’aime", options:["Je t’aime","Bonjour","Merci","Mon ami"], flower:"🤍", name:"Lily", note:"A lily for the words that say it all." }
];

const petalsGroup = document.getElementById("petals");
const centerSeeds = document.getElementById("centerSeeds");
const centerWords = document.getElementById("centerWords");
const flowerWrap = document.getElementById("flowerWrap");
const statusText = document.getElementById("gardenStatus");
const touchHint = document.getElementById("touchHint");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const progressFill = document.getElementById("progressFill");
const questionCount = document.getElementById("questionCount");
const progressLabel = document.getElementById("progressLabel");
const collectionFlowers = document.getElementById("collectionFlowers");
const collectionCaption = document.getElementById("collectionCaption");
const ending = document.getElementById("ending");
let current = 0, locked = false, soundOn = false, audioContext = null, activePetal = null;

function svgEl(tag, attrs={}) {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k, v));
  return el;
}
function buildFlower() {
  // 24 individually touchable petals; each carries a repeated multilingual phrase.
  for (let i=0;i<24;i++) {
    const g = svgEl("g", {class:"petal", tabindex:"0", role:"button", "aria-label":`Petal ${i+1}`});
    const angle = i*15;
    g.setAttribute("transform", `translate(300 255) rotate(${angle}) translate(-300 -255)`);
    const path = svgEl("path", {d:"M300 166 C278 128 267 76 300 24 C333 76 322 128 300 166Z"});
    const text = svgEl("text", {x:"300", y:"92", "text-anchor":"middle"});
    text.textContent = languages[i % languages.length][0];
    g.append(path,text);
    g.addEventListener("pointerdown", () => touchPetal(g, languages[i % languages.length]));
    g.addEventListener("keydown", e => { if(e.key==="Enter" || e.key===" ") touchPetal(g,languages[i % languages.length]); });
    petalsGroup.appendChild(g);
  }
  // Seed texture, arranged as a Fibonacci-like spiral.
  for(let i=0;i<250;i++) {
    const r = 7.2*Math.sqrt(i), a = i*2.39996;
    const x=300+Math.cos(a)*r, y=255+Math.sin(a)*r;
    const c=svgEl("circle",{cx:x,cy:y,r:1.4+(i%3)*.25,class:"center-seed"});
    centerSeeds.appendChild(c);
  }
  const words = ["I love you","Te amo","Je t’aime","હું તને પ્રેમ કરું છું","愛してる"];
  words.forEach((w,i)=>{
    const t=svgEl("text",{x:300+Math.cos(i*1.256)*48,y:258+Math.sin(i*1.256)*48,class:"center-word"});
    t.textContent=w; centerWords.appendChild(t);
  });
}
function touchPetal(g, language) {
  if(activePetal) activePetal.classList.remove("selected");
  activePetal=g; g.classList.add("selected","bend");
  setTimeout(()=>g.classList.remove("bend"),750);
  statusText.textContent = `${language[0]} · ${language[1]}`;
  touchHint.textContent = "The flower felt that ♡";
  toast(`${language[0]} — ${language[1]}`);
  createRipple();
}
function createRipple() {
  const circle=svgEl("circle",{cx:300,cy:255,r:95,fill:"none",stroke:"#fff1bd","stroke-width":3,opacity:.8});
  document.getElementById("mainFlower").appendChild(circle);
  circle.animate([{r:95,opacity:.8},{r:150,opacity:0}],{duration:850,easing:"ease-out"});
  setTimeout(()=>circle.remove(),900);
}
function toast(message) {
  const t=document.getElementById("toast"); t.textContent=message; t.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>t.classList.remove("show"),1900);
}
function renderQuestion() {
  const q=questions[current]; locked=false;
  questionCount.textContent=`A LITTLE LOVE QUIZ · 0${current+1} / 05`;
  progressLabel.textContent=`${current} of 5 flowers found`;
  progressFill.style.width=`${current*20}%`;
  questionEl.textContent=q.prompt;
  feedbackEl.textContent="Choose the words you think are right.";
  answersEl.innerHTML="";
  q.options.forEach(option=>{
    const b=document.createElement("button"); b.className="answer"; b.textContent=option;
    b.addEventListener("click",()=>chooseAnswer(b,option)); answersEl.appendChild(b);
  });
}
function chooseAnswer(button, option) {
  if(locked) return;
  const q=questions[current];
  if(option!==q.correct) {
    button.classList.add("wrong");
    feedbackEl.textContent="Not quite. Have another little try.";
    return;
  }
  locked=true; button.classList.add("correct");
  [...answersEl.children].forEach(b=>b.disabled=true);
  feedbackEl.textContent="That's it. Watch your words bloom…";
  statusText.textContent=`A ${q.name.toLowerCase()} is beginning to bloom`;
  const petals=[...petalsGroup.children];
  const matchIndex=languages.findIndex(l=>l[1]===q.language);
  const selected=petals[(matchIndex<0?0:matchIndex)%petals.length];
  selected.classList.add("selected");
  flowerWrap.classList.remove("zooming"); void flowerWrap.offsetWidth; flowerWrap.classList.add("zooming");
  if(soundOn) playChime();
  setTimeout(()=>{
    flowerWrap.classList.remove("zooming");
    collectionFlowers.children[current].textContent=q.flower;
    collectionFlowers.children[current].classList.add("found");
    current++;
    progressFill.style.width=`${current*20}%`;
    progressLabel.textContent=`${current} of 5 flowers found`;
    collectionCaption.textContent=current===5?"Your garden is complete.":"Your garden is growing beautifully.";
    toast(q.note);
    if(current<5) {
      renderQuestion();
      statusText.textContent="The sunflower is swaying in the breeze";
    } else {
      document.getElementById("quizCard").classList.add("hidden");
      ending.classList.remove("hidden");
      statusText.textContent="A little garden, made with love";
      ending.scrollIntoView({behavior:"smooth",block:"center"});
    }
  },1450);
}
function playChime() {
  try {
    audioContext ||= new (window.AudioContext||window.webkitAudioContext)();
    const osc=audioContext.createOscillator(), gain=audioContext.createGain();
    osc.type="sine"; osc.frequency.setValueAtTime(660,audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(990,audioContext.currentTime+.18);
    gain.gain.setValueAtTime(.0001,audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.08,audioContext.currentTime+.03);
    gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+.55);
    osc.connect(gain); gain.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime+.56);
  } catch(e) { /* Audio is optional; the game still works without it. */ }
}
document.getElementById("soundToggle").addEventListener("click",()=>{
  soundOn=!soundOn;
  document.querySelector("#soundToggle span").textContent=soundOn?"Sound on":"Sound off";
  if(soundOn) playChime();
});
document.getElementById("restartButton").addEventListener("click",()=>{
  current=0; ending.classList.add("hidden"); document.getElementById("quizCard").classList.remove("hidden");
  [...collectionFlowers.children].forEach(s=>{s.textContent="✿";s.classList.remove("found")});
  renderQuestion(); statusText.textContent="The flower is swaying in the breeze";
  document.getElementById("quizCard").scrollIntoView({behavior:"smooth"});
});
// A gentle breeze reacts to pointer movement, including touch screens.
let lastX=null;
const stage=document.querySelector(".garden-stage");
stage.addEventListener("pointermove",e=>{
  if(lastX!==null) {
    const dx=e.clientX-lastX;
    const sway=Math.max(-7,Math.min(7,dx*.35));
    flowerWrap.style.setProperty("--touch-sway",`${sway}deg`);
    flowerWrap.animate([{rotate:`${sway}deg`},{rotate:"0deg"}],{duration:550,easing:"ease-out"});
  }
  lastX=e.clientX;
});
stage.addEventListener("pointerleave",()=>{lastX=null;});
buildFlower();
renderQuestion();
