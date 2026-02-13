/* ======================================
   SCROLL VALENTINE ENGINE
====================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* =============================
     BUTTON → SCROLL
  ============================= */
  const nextButtons = document.querySelectorAll(".next");

  function goToScene(id){
    const target = document.getElementById(id);
    if(target){
      target.scrollIntoView({
        behavior:"smooth"
      });
    }
  }

  nextButtons.forEach(btn=>{
    btn.addEventListener("click",()=>{
      const next = btn.getAttribute("data-next");
      if(next){
        goToScene(next);
      }
    });
  });



  /* =============================
     PHOTO REVEAL
  ============================= */
  const revealBtn = document.getElementById("photoReveal");
  const popup = document.getElementById("photoPopup");
  const music = document.getElementById("bgMusic");

  if(revealBtn){
    revealBtn.addEventListener("click",()=>{
      if(popup) popup.classList.add("show");
      if(music) music.play().catch(()=>{});
    });
  }

  if(popup){
    popup.addEventListener("click",()=>{
      popup.classList.remove("show");
      if(music) music.pause();
    });
  }



  /* =============================
     FLOATING HEARTS
  ============================= */
  const heartsLayer = document.getElementById("hearts");

  function createHeart(){
    if(!heartsLayer) return;

    const heart = document.createElement("div");
    heart.innerText = "❤️";

    heart.style.position = "absolute";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.fontSize = (16 + Math.random()*18) + "px";
    heart.style.opacity = .7;
    heart.style.transition = "transform linear, opacity linear";

    heartsLayer.appendChild(heart);

    const duration = 6 + Math.random()*4;

    setTimeout(()=>{
      heart.style.transform = `translateY(-110vh)`;
      heart.style.opacity = 0;
      heart.style.transitionDuration = duration + "s";
    },50);

    setTimeout(()=>{
      heart.remove();
    }, duration*1000);
  }

  setInterval(createHeart, 900);



  /* =============================
     SPARKLES
  ============================= */
  const sparkleLayer = document.getElementById("sparkles");

  function createSparkle(){
    if(!sparkleLayer) return;

    const s = document.createElement("div");
    s.style.position="absolute";
    s.style.left=Math.random()*100+"vw";
    s.style.top=Math.random()*100+"vh";
    s.style.width="3px";
    s.style.height="3px";
    s.style.background="white";
    s.style.borderRadius="50%";
    s.style.opacity=Math.random();

    sparkleLayer.appendChild(s);

    setTimeout(()=>s.remove(),2000);
  }

  setInterval(createSparkle,350);

});
/* =============================
   LOVE RAIN ON FINAL
============================= */

let rainInterval;

function startLoveRain(){
  rainInterval = setInterval(()=>{
    const heart = document.createElement("div");
    heart.innerText = "❤️";
    heart.className = "loveRainHeart";

    heart.style.left = Math.random()*100 + "vw";
    heart.style.bottom = "-20px";
    heart.style.animationDuration = (4 + Math.random()*3) + "s";

    document.body.appendChild(heart);

    setTimeout(()=>heart.remove(),7000);
  },300);
}

function stopLoveRain(){
  clearInterval(rainInterval);
}


/* connect with popup */
const popupRain = document.getElementById("photoPopup");

if(popupRain){
  const observer = new MutationObserver(()=>{
    if(popupRain.classList.contains("show")){
      startLoveRain();
    } else {
      stopLoveRain();
    }
  });

  observer.observe(popupRain,{attributes:true});
}
/* MORE HEARTS */
function startLoveRain(){
  rainInterval = setInterval(()=>{
    for(let i=0;i<3;i++){   // ek baar me 3 hearts
      const heart = document.createElement("div");
      heart.innerText = "❤️";
      heart.className = "loveRainHeart";

      heart.style.left = Math.random()*100 + "vw";
      heart.style.bottom = "-20px";
      heart.style.fontSize = (24 + Math.random()*30) + "px";
      heart.style.animationDuration = (3 + Math.random()*3) + "s";

      document.body.appendChild(heart);

      setTimeout(()=>heart.remove(),7000);
    }
  },200);  // faster spawn
}