const screens=[...document.querySelectorAll('.screen')];
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
document.getElementById('giftBox').addEventListener('click',e=>{e.currentTarget.classList.add('open');setTimeout(()=>show('flowers'),650)});
document.getElementById('envelope').addEventListener('click',()=>document.getElementById('letterCard').classList.toggle('open'));
document.getElementById('restart').addEventListener('click',()=>show('welcome'));
const music=document.getElementById('bgMusic'), musicBtn=document.getElementById('musicBtn');
const musicPath='music/song.mp3';
music.src=musicPath;
musicBtn.addEventListener('click',async()=>{try{if(music.paused){await music.play();musicBtn.textContent='♫ গান চলছে'}else{music.pause();musicBtn.textContent='♫ গান'}}catch(e){alert('আগে music/song.mp3 ফাইলে তোমার গানটি রাখো।')}});
const voice=document.getElementById('voicePlayer');voice.src='voice/note.mp3';
async function loadPhotos(){const names=['photo1.jpg','photo2.jpg','photo3.jpg','photo4.jpg'];const gallery=document.getElementById('gallery');for(let i=0;i<names.length;i++){const img=new Image();img.src='photos/'+names[i];img.alt='Memory '+(i+1);img.onload=()=>{const old=gallery.children[i];if(old)old.replaceWith(img)};}}
loadPhotos();
const petals=document.querySelector('.petals');setInterval(()=>{const p=document.createElement('span');p.className='petal';p.textContent=['♥','✿','♡'][Math.floor(Math.random()*3)];p.style.left=Math.random()*100+'vw';p.style.fontSize=(10+Math.random()*16)+'px';p.style.animationDuration=(7+Math.random()*7)+'s';petals.appendChild(p);setTimeout(()=>p.remove(),14500)},650);
