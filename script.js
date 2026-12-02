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
// ACCORDION FUNCTIONALITY
document.querySelectorAll('.panchj-accordion button')
.forEach(button => {

    button.addEventListener('click', function() {

        const currentDetails = this.nextElementSibling;
        const isOpen = this.getAttribute('aria-expanded') === 'true';

        // Close all other accordions
        document.querySelectorAll('.panchj-accordion button')
        .forEach(otherButton => {

            otherButton.setAttribute('aria-expanded', 'false');

            otherButton.nextElementSibling.classList.remove('open');

        });

        // Toggle clicked accordion
        if (!isOpen) {

            this.setAttribute('aria-expanded', 'true');

            currentDetails.classList.add('open');

        }

    });

});


// SCROLL REVEAL ANIMATION
const cards = document.querySelectorAll('.panchj-card');

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                obs.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    cards.forEach(card => observer.observe(card));

} else {

    cards.forEach(card => card.classList.add('visible'));

}
</script>
