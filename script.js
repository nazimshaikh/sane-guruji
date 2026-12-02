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

<script>

