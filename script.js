document.getElementById("openInvite").addEventListener("click",()=>document.getElementById("invitation").scrollIntoView({behavior:"smooth"}));

const openingScreen=document.getElementById("openingScreen");
const openCard=document.getElementById("openCard");
const backgroundMusic=document.getElementById("backgroundMusic");
const musicToggle=document.getElementById("musicToggle");
function setMusicButtonState(isPlaying){
  musicToggle.hidden=false;
  musicToggle.disabled=false;
  musicToggle.textContent=isPlaying?"Music On":"Music Off";
  musicToggle.setAttribute("aria-label",isPlaying?"Pause background music":"Play background music");
  musicToggle.setAttribute("aria-pressed",String(isPlaying));
}
function showMusicError(){
  musicToggle.hidden=false;
  musicToggle.disabled=true;
  musicToggle.textContent="Music unavailable";
  musicToggle.setAttribute("aria-label","Background music unavailable");
  musicToggle.setAttribute("aria-pressed","false");
}
function startBackgroundMusic(delay){
  backgroundMusic.muted=true;
  const playback=backgroundMusic.play();
  if(playback&&typeof playback.then==="function"){
    playback.then(()=>{
      window.setTimeout(()=>{
        if(backgroundMusic.paused)return;
        backgroundMusic.currentTime=0;
        backgroundMusic.muted=false;
        setMusicButtonState(true);
      },delay);
    }).catch(showMusicError);
  }else{
    window.setTimeout(()=>{
      if(backgroundMusic.paused)return;
      backgroundMusic.currentTime=0;
      backgroundMusic.muted=false;
      setMusicButtonState(true);
    },delay);
  }
}
backgroundMusic.addEventListener("error",showMusicError);
musicToggle.addEventListener("click",()=>{
  if(!backgroundMusic.paused){
    backgroundMusic.pause();
    backgroundMusic.muted=false;
    setMusicButtonState(false);
    return;
  }
  const playback=backgroundMusic.play();
  if(playback&&typeof playback.then==="function"){
    playback.then(()=>{
      backgroundMusic.muted=false;
      setMusicButtonState(true);
    }).catch(showMusicError);
  }else{
    setMusicButtonState(true);
  }
});
function animateEntryWords(){
  const targets=document.querySelectorAll(".hero-inner .overline,.hero-inner .anniversary,.hero-inner h1,.hero-inner .tagline,.hero-inner .hero-event,.hero-inner .open-btn");
  let wordIndex=0;
  targets.forEach(target=>{
    const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);
    const textNodes=[];
    while(walker.nextNode())textNodes.push(walker.currentNode);
    textNodes.forEach(textNode=>{
      const fragment=document.createDocumentFragment();
      const parts=(textNode.nodeValue||"").match(/\s+|\S+/g)||[];
      parts.forEach(part=>{
        if(/^\s+$/.test(part)){
          fragment.appendChild(document.createTextNode(part));
        }else{
          const word=document.createElement("span");
          word.className="entry-word";
          word.style.setProperty("--word-delay",`${wordIndex*250}ms`);
          word.textContent=part;
          fragment.appendChild(word);
          wordIndex++;
        }
      });
      textNode.parentNode.replaceChild(fragment,textNode);
    });
  });
  document.body.classList.add("entry-words-active");
}
function openInvitation(){
  if(openCard.disabled)return;
  openCard.disabled=true;
  const delay=window.matchMedia("(prefers-reduced-motion: reduce)").matches?250:3700;
  startBackgroundMusic(delay);
  openingScreen.classList.add("is-opening");
  window.setTimeout(()=>{
    document.documentElement.classList.add("opening-jump");
    window.history.replaceState(null,"","#top");
    window.scrollTo(0,0);
    openingScreen.remove();
    animateEntryWords();
    document.getElementById("openInvite").focus({preventScroll:true});
    window.requestAnimationFrame(()=>document.documentElement.classList.remove("opening-jump"));
  },delay);
}
openCard.addEventListener("click",openInvitation);
openingScreen.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    openInvitation();
  }else if(event.key==="Tab"){
    event.preventDefault();
    openCard.focus();
  }
});

const sectionsToReveal=document.querySelectorAll("main .section, footer");
const photoGroups=document.querySelectorAll(".photo-pair, .portrait-grid");
if("IntersectionObserver" in window){
  const sectionObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.08});
  sectionsToReveal.forEach(section=>{
    section.classList.add("scroll-reveal");
    sectionObserver.observe(section);
  });

  const photoObserver=new IntersectionObserver((entries,observer)=>{
    const enteringByGroup=new Map();
    entries.filter(entry=>entry.isIntersecting).forEach(entry=>{
      const group=entry.target.closest(".photo-pair, .portrait-grid");
      if(!enteringByGroup.has(group))enteringByGroup.set(group,[]);
      enteringByGroup.get(group).push(entry);
    });
    enteringByGroup.forEach((entering,group)=>{
      const items=Array.from(group.querySelectorAll("img"));
      entering.sort((a,b)=>items.indexOf(a.target)-items.indexOf(b.target));
      entering.forEach((entry,index)=>{
        entry.target.style.setProperty("--photo-delay",`${index*700}ms`);
        window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>entry.target.classList.add("is-visible")));
        observer.unobserve(entry.target);
      });
    });
  },{threshold:.18});
  photoGroups.forEach(group=>{
    Array.from(group.querySelectorAll("img")).forEach((item,index)=>{
      item.classList.add("photo-reveal-item");
      item.style.setProperty("--photo-offset",index%2===0?"-64px":"64px");
      photoObserver.observe(item);
    });
  });
}else{
  sectionsToReveal.forEach(section=>section.classList.add("scroll-reveal","is-visible"));
  photoGroups.forEach(group=>Array.from(group.querySelectorAll("img")).forEach(item=>item.classList.add("photo-reveal-item","is-visible")));
}

const canvas=document.getElementById("scratch");
const ctx=canvas.getContext("2d");
let down=false, erased=0, last=null;

function setupScratch(){
  const r=canvas.getBoundingClientRect(), d=window.devicePixelRatio||1;
  if(!r.width || !r.height) return;
  canvas.width=r.width*d; canvas.height=r.height*d;
  ctx.setTransform(d,0,0,d,0,0);
  const g=ctx.createLinearGradient(0,0,r.width,r.height);
  g.addColorStop(0,"#f6d985"); g.addColorStop(.48,"#b88c3d"); g.addColorStop(1,"#f0d18a");
  ctx.globalCompositeOperation="source-over";
  ctx.fillStyle=g; ctx.fillRect(0,0,r.width,r.height);
  ctx.fillStyle="rgba(255,255,255,.32)";
  for(let i=0;i<120;i++){ctx.beginPath();ctx.arc((i*67)%r.width,(i*43)%r.height,1.2,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle="#26376f"; ctx.textAlign="center";
  ctx.font="700 14px DM Sans"; ctx.fillText("SCRATCH TO SEE THE MAP",r.width/2,r.height/2-4);
  ctx.font="500 10px DM Sans"; ctx.fillText("✦  REVEAL THE VENUE  ✦",r.width/2,r.height/2+18);
}
function pos(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};}
function erase(e){
  if(!down)return;
  const p=pos(e);
  ctx.globalCompositeOperation="destination-out";
  ctx.beginPath(); ctx.moveTo(last?last.x:p.x,last?last.y:p.y);
  ctx.lineTo(p.x,p.y); ctx.lineWidth=42; ctx.lineCap="round"; ctx.stroke();
  last=p;
  erased++;
  if(erased>42){canvas.style.opacity="0";canvas.style.pointerEvents="none";setTimeout(()=>canvas.remove(),350);}
}
canvas.addEventListener("pointerdown",e=>{down=true;last=pos(e);canvas.setPointerCapture(e.pointerId);erase(e);});
canvas.addEventListener("pointermove",erase);
["pointerup","pointercancel","lostpointercapture"].forEach(ev=>canvas.addEventListener(ev,()=>{down=false;last=null;}));
window.addEventListener("load",setupScratch);
window.addEventListener("resize",()=>{if(erased<42)setupScratch();});
