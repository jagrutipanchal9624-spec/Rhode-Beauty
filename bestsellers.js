// Fade-in scroll animation
  const faders = document.querySelectorAll('.fade-in');
  const appearOptions = {
    threshold: 0.2,
  };

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach(fader => appearOnScroll.observe(fader));

  const scrollArea = document.querySelector('.ingredients-scroll');
  document.querySelector('.left-btn').addEventListener('click', () => {
    scrollArea.scrollBy({ left: -350, behavior: 'smooth' });
  });
  document.querySelector('.right-btn').addEventListener('click', () => {
    scrollArea.scrollBy({ left: 350, behavior: 'smooth' });
  });

  const testimonials = document.querySelectorAll('.testimonial');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
let currentIndex = 0;

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.remove('active');
        if(i === index) t.classList.add('active');
    });
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentIndex);
});

// Auto-slide every 5 seconds
setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
}, 5000);

// Smooth fade-in on scroll
const contentCard = document.querySelector('.content-card');

function checkScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    const cardTop = contentCard.getBoundingClientRect().top;

    if(cardTop < triggerBottom) {
        contentCard.classList.add('show');
    }
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
