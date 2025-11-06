// Smooth scroll to consulta
document.getElementById('cta-saber-mais').addEventListener('click', function(){
  document.getElementById('consulta').scrollIntoView({behavior:'smooth', block:'start'});
});
document.getElementById('btn-consulta').addEventListener('click', function(){
  document.getElementById('consulta').scrollIntoView({behavior:'smooth', block:'start'});
});

// Carousel automático + manual
(function(){
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.querySelectorAll('.slide'));
  const prevBtn = document.querySelector('.carousel .prev');
  const nextBtn = document.querySelector('.carousel .next');
  let index = 0;
  let autoSlide;

  function update(){
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;
  }

  function startAuto(){
    autoSlide = setInterval(() => {
      index = (index + 1) % slides.length;
      update();
    }, 3000);
  }

  function stopAuto(){
    clearInterval(autoSlide);
  }

  prevBtn.addEventListener('click', function(){
    stopAuto();
    index = (index - 1 + slides.length) % slides.length;
    update();
    startAuto();
  });
  nextBtn.addEventListener('click', function(){
    stopAuto();
    index = (index + 1) % slides.length;
    update();
    startAuto();
  });

  startAuto();

  // Swipe support
  let startX = 0;
  track.addEventListener('touchstart', (e) => startX = e.touches[0].clientX);
  track.addEventListener('touchend', (e) => {
    const diff = startX - (e.changedTouches[0].clientX);
    if (Math.abs(diff) > 40) {
      stopAuto();
      if (diff > 0) index = (index + 1) % slides.length;
      else index = (index - 1 + slides.length) % slides.length;
      update();
      startAuto();
    }
  });
})();

// "Ver mais resultados" abre WhatsApp
document.getElementById('ver-mais').addEventListener('click', function(){
  window.open('https://wa.me/5516996192351?text=Olá%20Dra.%20Laryssa!%20Quero%20ver%20mais%20resultados%20e%20agendar%20uma%20consulta.', '_blank');
});

// Fade-in animado ao rolar
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

