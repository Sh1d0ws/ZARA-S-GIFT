// stars
for(let i=0;i<30;i++){
    const s=document.createElement('div');
    s.classList.add('star');
    s.style.left=Math.random()*100+'vw';
    document.body.appendChild(s);
}

// emojis (FIXED — no broken characters)
const emojis=["💜","✨","🌙","💫"];

for(let i=0;i<20;i++){
    const e=document.createElement('div');
    e.classList.add('emoji-float');
    e.textContent=emojis[Math.floor(Math.random()*emojis.length)];
    e.style.left=Math.random()*100+"vw";
    e.style.fontSize=(16+Math.random()*20)+"px";
    e.style.animationDuration=(8+Math.random()*8)+"s";
    document.body.appendChild(e);
}
``