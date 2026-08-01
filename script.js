// Loader

window.addEventListener("load",()=>{

    setTimeout(()=>{
    
    document.getElementById("loader").style.opacity="0";
    document.getElementById("loader").style.visibility="hidden";
    
    },2500);
    
    });
    
    // Surprise Button
    
    const btn=document.getElementById("surpriseBtn");
    const msg=document.getElementById("finalMessage");
    
    btn.addEventListener("click", () => {

        msg.classList.add("show");
    
        btn.innerHTML = "Thank You";
    
        confetti({
            particleCount: 180,
            spread: 90,
            origin: {
                y: 0.6
            }
        });
    
    });
    
    
    
    
    // Heart Button
    
    document.getElementById("heartBtn").addEventListener("click",()=>{
    
    window.scrollTo({
    
    top:window.innerHeight,
    
    behavior:"smooth"
    
    });
    
    });

    // ==========================
// MUSIC TOGGLE
// ==========================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (!isPlaying) {
        music.play();
        musicBtn.innerHTML = "❚❚";
        isPlaying = true;
    } else {
        music.pause();
        musicBtn.innerHTML = "♪";
        isPlaying = false;
    }

});