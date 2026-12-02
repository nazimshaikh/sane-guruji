
// Mobile navigation
const menuToggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
menuToggle.addEventListener('click',()=>{
 const open=navLinks.classList.toggle('open');
 menuToggle.setAttribute('aria-expanded',String(open));
 menuToggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';
});
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
 navLinks.classList.remove('open');
 menuToggle.setAttribute('aria-expanded','false');
 menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>';
}));

// Hero slider: autoplay, arrows and dots
const slides=[...document.querySelectorAll('.hero-slide')];
const dots=[...document.querySelectorAll('.hero-dot')];
let slideIndex=0,sliderTimer;
function showSlide(index){
 slideIndex=(index+slides.length)%slides.length;
 slides.forEach((slide,i)=>slide.classList.toggle('active',i===slideIndex));
 dots.forEach((dot,i)=>dot.classList.toggle('active',i===slideIndex));
}
function startSlider(){clearInterval(sliderTimer);sliderTimer=setInterval(()=>showSlide(slideIndex+1),6000)}
document.getElementById('prevSlide').addEventListener('click',()=>{showSlide(slideIndex-1);startSlider()});
document.getElementById('nextSlide').addEventListener('click',()=>{showSlide(slideIndex+1);startSlider()});
dots.forEach((dot,i)=>dot.addEventListener('click',()=>{showSlide(i);startSlider()}));
startSlider();

// Accessible single-open accordion
document.querySelectorAll('.accordion-btn').forEach(button=>{
 button.addEventListener('click',()=>{
  const panel=button.nextElementSibling;
  const willOpen=button.getAttribute('aria-expanded')!=='true';
  document.querySelectorAll('.accordion-btn').forEach(other=>{
   other.setAttribute('aria-expanded','false');
   other.nextElementSibling.classList.remove('open');
  });
  if(willOpen){button.setAttribute('aria-expanded','true');panel.classList.add('open')}
 });
});

// Scroll reveal
const revealEls=document.querySelectorAll('.reveal,.panch-card');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver((entries,obs)=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add(entry.target.classList.contains('panch-card')?'revealed':'visible');
    obs.unobserve(entry.target);
   }
  });
 },{threshold:.12});
 revealEls.forEach(el=>observer.observe(el));
}else{revealEls.forEach(el=>el.classList.add('visible','revealed'))}

// Back to top
const backTop=document.getElementById('backTop');
window.addEventListener('scroll',()=>backTop.classList.toggle('show',window.scrollY>450),{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Contact form demo: opens user's email app; replace with a real form endpoint for production.
document.getElementById('contactForm').addEventListener('submit',function(e){
 e.preventDefault();
 if(!this.reportValidity())return;
 const data=new FormData(this);
 const subject=encodeURIComponent(data.get('subject')||'वेबसाइटवरून संपर्क');
 const body=encodeURIComponent(
  'नाव: '+data.get('name')+'\nमोबाईल: '+data.get('phone')+
  '\nई-मेल: '+(data.get('email')||'दिलेला नाही')+
  '\nसंदेश: '+data.get('message')
 );
 // Update this email address to the organization's real email.
 window.location.href='mailto:sanegurujisansta@example.com?subject='+subject+'&body='+body;
});
document.getElementById('year').textContent=new Date().getFullYear();




var V=[].slice.call(document.querySelectorAll('.view')),A=[].slice.call(document.querySelectorAll('nav a')),N=document.getElementById('nav');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');A.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{threshold:.15});
V.forEach(function(v){io.observe(v)});
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){N.classList.remove('open')})});
document.getElementById('mb').onclick=function(){N.classList.toggle('open')};
var S=[].slice.call(document.querySelectorAll('.s')),D=document.getElementById('dots'),c=0,t,x0=0;
S.forEach(function(_,i){var d=document.createElement('i');d.onclick=function(){show(i)};D.appendChild(d)});
function show(i){c=(i+S.length)%S.length;S.forEach(function(s,k){s.classList.toggle('a',k===c)});[].forEach.call(D.children,function(d,k){d.classList.toggle('a',k===c)});clearInterval(t);t=setInterval(function(){show(c+1)},5500)}
document.getElementById('pv').onclick=function(){show(c-1)};document.getElementById('nx').onclick=function(){show(c+1)};
var H=document.querySelector('.hero');H.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});H.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(c+(d<0?1:-1))});
show(0);
document.getElementById('s').onclick=function(){var n=document.getElementById('n').value.trim();
document.getElementById('ok').textContent=n?'धन्यवाद '+n+'! आपला संदेश प्राप्त झाला.':'कृपया आपले नाव लिहा.'};



