
const q=document.getElementById('search');
if(q){q.addEventListener('input',()=>{const v=q.value.toLowerCase();document.querySelectorAll('.nav a').forEach(a=>{a.style.display=a.textContent.toLowerCase().includes(v)?'block':'none'})})}
const btn=document.querySelector('.mobile-toggle'), side=document.querySelector('.sidebar');
if(btn){btn.addEventListener('click',()=>side.classList.toggle('open'))}
