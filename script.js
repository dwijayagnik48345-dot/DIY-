/* ===== SCRIPT ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Loading screen
addEventListener('load',()=>{const l=$('#load');l.style.opacity=0;setTimeout(()=>l.remove(),500)});
// Theme toggle (remembered; safe if storage blocked)
const root=document.documentElement;try{root.dataset.theme=localStorage.t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}
$('#th').onclick=()=>{const d=root.dataset.theme=='dark'?'light':'dark';root.dataset.theme=d;try{localStorage.t=d}catch(e){}};
// Typing animation
const ph=['Assistant Professor, Faculty of Physiotherapy','PhD Scholar · Musculoskeletal Conditions','Fellowship in Critical Care Physiotherapy'];let pi=0,ci=0,del=0;
(function t(){const w=ph[pi];ci+=del?-1:1;$('.typ').textContent=w.slice(0,ci);let s=del?30:60;if(!del&&ci==w.length){del=1;s=1600}else if(del&&!ci){del=0;pi=(pi+1)%ph.length;s=300}setTimeout(t,s)})();
// Scroll progress, back-to-top, active menu
addEventListener('scroll',()=>{const h=root.scrollHeight-innerHeight;$('#prog').style.width=scrollY/h*100+'%';$('#top').classList.toggle('v',scrollY>600);
let c='';$$('main section').forEach(s=>{if(scrollY>=s.offsetTop-120)c=s.id});$$('nav a.l').forEach(a=>a.classList.toggle('on',a.hash=='#'+c))},{passive:true});
$('#top').onclick=()=>scrollTo({top:0});
// Reveal on scroll
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});$$('.reveal').forEach(e=>io.observe(e));
// Animated counters
const co=new IntersectionObserver(e=>e.forEach(x=>{if(!x.isIntersecting)return;co.unobserve(x.target);const n=+x.target.dataset.n;let i=0;const k=setInterval(()=>{i+=Math.max(1,n/40|0);if(i>=n){i=n;clearInterval(k)}x.target.textContent=i+(x.target.dataset.s||'')},35)}),{threshold:.5});$$('[data-n]').forEach(e=>co.observe(e));
// Ripple effect
$$('button,.btn').forEach(b=>b.addEventListener('click',e=>{const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rip';const d=Math.max(r.width,r.height);s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),600)}));
// Contact form -> opens visitor's mail app (no backend needed)
$('form').onsubmit=e=>{e.preventDefault();const f=e.target;location.href='mailto:dwija2988@gmail.com?subject='+encodeURIComponent('Website enquiry from '+f.n.value)+'&body='+encodeURIComponent(f.m.value+'\n\n'+f.e.value)};
