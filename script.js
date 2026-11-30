var V=[].slice.call(document.querySelectorAll('.view')),A=[].slice.call(document.querySelectorAll('nav a')),N=document.getElementById('nav');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');A.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{threshold:.15});
V.forEach(function(v){io.observe(v)});
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){N.classList.remove('open')})});
document.getElementById('mb').onclick=function(){N.classList.toggle('open')};
document.getElementById('s').onclick=function(){var n=document.getElementById('n').value.trim();
document.getElementById('ok').textContent=n?'धन्यवाद '+n+'! आपला संदेश प्राप्त झाला.':'कृपया आपले नाव लिहा.'};