const stars=document.getElementById('stars');
for(let i=0;i<42;i++){
  const s=document.createElement('span');
  s.className='star';s.textContent=i%4===0?'✦':'·';
  s.style.left=(Math.random()*100)+'%';s.style.top=(Math.random()*100)+'%';
  s.style.fontSize=(8+Math.random()*16)+'px';s.style.animationDelay=(Math.random()*4)+'s';
  stars.appendChild(s);
}
document.getElementById('openLetter').addEventListener('click',()=>{
  const card=document.getElementById('letterCard');
  card.classList.add('open');
  card.scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('surpriseBtn').addEventListener('click',()=>{
  document.getElementById('finalNote').hidden=false;
  for(let i=0;i<24;i++)setTimeout(addEmoji,i*55);
});
function addEmoji(){
  const e=document.createElement('span');e.className='float-emoji';
  e.textContent=['💗','🌸','✨','🦋','💕','🎀'][Math.floor(Math.random()*6)];
  e.style.left=(Math.random()*100)+'vw';e.style.fontSize=(15+Math.random()*22)+'px';
  e.style.animationDuration=(6+Math.random()*6)+'s';document.body.appendChild(e);
  e.addEventListener('animationend',()=>e.remove());
}
setInterval(addEmoji,950);
