const SECRET_DOB="25/06/2007";
const BIRTH_YEAR=2007;
let unlockedName="My Love";
let particleRunning=false;
 
/* STARS */
(function(){
  const layer=document.getElementById('starsLayer');
  for(let i=0;i<150;i++){
    const s=document.createElement('div');s.className='star';
    const sz=Math.random()*2.5+0.4;
    s.style.cssText=`width:${sz}px;height:${sz}px;top:${Math.random()*100}%;left:${Math.random()*100}%;animation-delay:${Math.random()*4}s;animation-duration:${1.5+Math.random()*2.5}s;opacity:${Math.random()*.6}`;
    layer.appendChild(s);
  }
})();
 
/* PARTICLES */
function startParticles(){
  if(particleRunning)return;particleRunning=true;
  const emojis=['💗','💝','💖','🌹','✨','💕','🌸','💫','🌷','💞'];
  const colors=['#ff6b9d','#ffb6d9','#e91e8c','#ff9ec4','#ffcce0'];
  setInterval(()=>{const h=document.createElement('div');h.className='fp';h.textContent=emojis[Math.floor(Math.random()*emojis.length)];h.style.left=Math.random()*100+'vw';h.style.fontSize=(12+Math.random()*16)+'px';h.style.animationDuration=(4+Math.random()*5)+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),9000);},800);
  setInterval(()=>{const p=document.createElement('div');p.className='petal';p.style.left=Math.random()*100+'vw';p.style.background=colors[Math.floor(Math.random()*colors.length)];p.style.animationDuration=(5+Math.random()*5)+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),10000);},500);
}
 
/* DOB INPUT */
document.getElementById('dobField').addEventListener('input',function(e){
  let v=e.target.value.replace(/\D/g,'');if(v.length>8)v=v.slice(0,8);
  let out=v;if(v.length>=3)out=v.slice(0,2)+'/'+v.slice(2);if(v.length>=5)out=v.slice(0,2)+'/'+v.slice(2,4)+'/'+v.slice(4);
  e.target.value=out;
});
 
/* UNLOCK */
function tryUnlock(){
  const name=document.getElementById('nameField').value.trim();
  const dob=document.getElementById('dobField').value.trim();
  const err=document.getElementById('errMsg');
  if(!name){err.style.opacity=1;err.textContent='💕 Please enter your name!';setTimeout(()=>err.style.opacity=0,2000);return;}
  if(dob!==SECRET_DOB){
    err.style.opacity=1;err.textContent='❌ Check your date of birth and try again 💕';
    document.getElementById('dobField').style.animation='shake .4s';
    setTimeout(()=>{document.getElementById('dobField').style.animation='';err.style.opacity=0;},2200);return;
  }
  unlockedName=name;
  document.getElementById('herNameWish').textContent=unlockedName;
  document.getElementById('herNameP4').textContent=unlockedName;
  document.getElementById('herNameP4sub').textContent='you are my everything, '+unlockedName;
  goPage(2);startParticles();calcAge();startCountdown();
}
 
/* PAGE NAV */
function goPage(n){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page'+n).classList.add('active');
  document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i===n-1));
  window.scrollTo(0,0);
}
 
/* AGE */
function calcAge(){
  const now=new Date();let age=now.getFullYear()-BIRTH_YEAR;
  if(now.getMonth()<5||(now.getMonth()===5&&now.getDate()<25))age--;
  document.getElementById('ageTag').textContent=`✨ Turning ${age+1} on June 25 ✨`;
}
 
/* COUNTDOWN */
function startCountdown(){
  function tick(){
    const now=new Date();let year=now.getFullYear();
    if(now.getMonth()>5||(now.getMonth()===5&&now.getDate()>=25))year++;
    const diff=new Date(year,5,25,0,0,0)-now;
    if(diff<=0){document.querySelector('.cd-title').textContent='🎉 TODAY IS YOUR BIRTHDAY! 🎉';['cdDays','cdHours','cdMins','cdSecs'].forEach(id=>document.getElementById(id).textContent='00');return;}
    document.getElementById('cdDays').textContent=String(Math.floor(diff/86400000)).padStart(2,'0');
    document.getElementById('cdHours').textContent=String(Math.floor((diff%86400000)/3600000)).padStart(2,'0');
    document.getElementById('cdMins').textContent=String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
    document.getElementById('cdSecs').textContent=String(Math.floor((diff%60000)/1000)).padStart(2,'0');
  }
  tick();setInterval(tick,1000);
}
 
/* LIGHTBOX */
function openLightbox(src){
  document.getElementById('lightboxImg').src=src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox(){document.getElementById('lightbox').classList.remove('open');}