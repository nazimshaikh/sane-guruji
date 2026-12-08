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
 window.location.href='mailto:sgksbmandal@gmail?subject='+subject+'&body='+body;
});
document.getElementById('year').textContent=new Date().getFullYear();

// Galllery Script

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================
     COMMON SLIDER FUNCTION
  ===================================== */

  function createSlider(track, prevButton, nextButton, getItems) {

    let currentIndex = 0;

    function getVisibleItems() {
      return getItems();
    }

    function getCardsPerView() {
      if (window.innerWidth <= 600) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }

    function updateSlider() {

      const items = getVisibleItems();
      const perView = getCardsPerView();

      const maxIndex = Math.max(0, items.length - perView);

      currentIndex = Math.min(currentIndex, maxIndex);

      if (items.length === 0) {
        track.style.transform = "translateX(0)";
        prevButton.disabled = true;
        nextButton.disabled = true;
        return;
      }

      const firstItem = items[0];
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const step = firstItem.getBoundingClientRect().width + gap;

      track.style.transform =
        "translateX(-" + (currentIndex * step) + "px)";

      prevButton.disabled = currentIndex <= 0;
      nextButton.disabled = currentIndex >= maxIndex;
    }

    nextButton.addEventListener("click", function () {
      const items = getVisibleItems();
      const maxIndex = Math.max(0, items.length - getCardsPerView());

      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      }
    });

    prevButton.addEventListener("click", function () {

      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    function reset() {
      currentIndex = 0;
      updateSlider();
    }

    window.addEventListener("resize", updateSlider);

    updateSlider();

    return {
      update: updateSlider,
      reset: reset
    };
  }


  /* =====================================
     GALLERY SLIDER
  ===================================== */

  const galleryTrack = document.querySelector(".sg-gallery-track");
  const galleryPrev = document.querySelector(".sg-gallery-prev");
  const galleryNext = document.querySelector(".sg-gallery-next");

  const galleryCards = Array.from(
    document.querySelectorAll(".sg-album-card")
  );

  const galleryTabs = document.querySelectorAll(".sg-album-tab");

  function getVisibleGalleryCards() {
    return galleryCards.filter(function (card) {
      return !card.classList.contains("is-hidden");
    });
  }

  const gallerySlider = createSlider(
    galleryTrack,
    galleryPrev,
    galleryNext,
    getVisibleGalleryCards
  );


  /* =====================================
     GALLERY CATEGORY FILTER
  ===================================== */

  galleryTabs.forEach(function (tab) {

    tab.addEventListener("click", function () {

      galleryTabs.forEach(function (item) {
        item.classList.remove("active");
      });

      tab.classList.add("active");

      const filter = tab.dataset.filter;

      galleryCards.forEach(function (card) {

        const category = card.dataset.category;

        if (filter === "all" || category === filter) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }

      });

      gallerySlider.reset();

    });

  });


  /* =====================================
     TEAM SLIDER
  ===================================== */

  const teamTrack = document.querySelector(".sg-team-track");
  const teamPrev = document.querySelector(".sg-team-prev");
  const teamNext = document.querySelector(".sg-team-next");

  const teamCards = Array.from(
    document.querySelectorAll(".sg-team-track .team-card")
  );

  createSlider(
    teamTrack,
    teamPrev,
    teamNext,
    function () {
      return teamCards;
    }
  );


  /* =====================================
     PHOTO ALBUM LIGHTBOX
  ===================================== */

  const lightbox = document.getElementById("sgAlbumLightbox");
  const photoWrap = document.getElementById("sgAlbumPhotoWrap");
  const mainImage = document.getElementById("sgAlbumMainImage");
  const caption = document.getElementById("sgAlbumCaption");
  const counter = document.getElementById("sgAlbumCounter");

  const closeBtn = document.getElementById("sgAlbumClose");
  const prevBtn = document.getElementById("sgAlbumPrev");
  const nextBtn = document.getElementById("sgAlbumNext");

  let visiblePhotos = [];
  let currentIndex = 0;
  let isAnimating = false;

  function getCurrentGalleryPhotos() {
    return getVisibleGalleryCards();
  }

  function showPhoto(index) {

    const card = visiblePhotos[index];

    if (!card) return;

    const img = card.querySelector("img");
    const heading = card.querySelector("h3");

    mainImage.src = img.src;
    mainImage.alt = img.alt;
    caption.textContent = heading.textContent;

    counter.textContent =
      String(index + 1).padStart(2, "0") +
      " / " +
      String(visiblePhotos.length).padStart(2, "0");

    currentIndex = index;
  }

  function openAlbum(card) {

    visiblePhotos = getCurrentGalleryPhotos();

    currentIndex = visiblePhotos.indexOf(card);

    if (currentIndex < 0) return;

    showPhoto(currentIndex);

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
  }

  function changePhoto(direction) {

    if (isAnimating || visiblePhotos.length < 2) return;

    isAnimating = true;

    const animationClass =
      direction === "next" ? "flip-next" : "flip-prev";

    photoWrap.classList.add(animationClass);

    setTimeout(function () {

      let nextIndex;

      if (direction === "next") {
        nextIndex = (currentIndex + 1) % visiblePhotos.length;
      } else {
        nextIndex =
          (currentIndex - 1 + visiblePhotos.length) %
          visiblePhotos.length;
      }

      showPhoto(nextIndex);

    }, 260);

    setTimeout(function () {

      photoWrap.classList.remove(animationClass);
      isAnimating = false;

    }, 560);
  }

  galleryCards.forEach(function (card) {

    card.addEventListener("click", function () {
      openAlbum(card);
    });

  });

  nextBtn.addEventListener("click", function () {
    changePhoto("next");
  });

  prevBtn.addEventListener("click", function () {
    changePhoto("prev");
  });

  function closeAlbum() {

    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeAlbum);

  lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
      closeAlbum();
    }

  });

  document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("is-open")) return;

    if (event.key === "Escape") closeAlbum();

    if (event.key === "ArrowRight") changePhoto("next");

    if (event.key === "ArrowLeft") changePhoto("prev");

  });

});



// actiity script

document.addEventListener("DOMContentLoaded", function () {

  const activityLists = document.querySelectorAll(
    ".sg-activity-list"
  );

  activityLists.forEach(function (list) {

    list.addEventListener("click", function (event) {

      const button = event.target.closest(
        ".sg-activity-toggle"
      );

      if (!button || !list.contains(button)) return;

      const currentItem = button.closest(
        ".sg-activity-item"
      );

      const wasOpen = currentItem.classList.contains(
        "is-open"
      );

      // Close all items
      list.querySelectorAll(
        ".sg-activity-item"
      ).forEach(function (item) {

        item.classList.remove("is-open");

        const toggle = item.querySelector(
          ".sg-activity-toggle"
        );

        toggle.setAttribute("aria-expanded", "false");

        toggle.querySelector("span").textContent =
          "अधिक माहिती";

      });

      // Open selected item
      if (!wasOpen) {

        currentItem.classList.add("is-open");

        button.setAttribute("aria-expanded", "true");

        button.querySelector("span").textContent =
          "कमी माहिती";

      }

    });

  });

});




