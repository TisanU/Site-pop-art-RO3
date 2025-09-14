let slider = document.querySelector('.hero-slider');
let slides = document.querySelectorAll('.slide');
let current = 0;

const showSlide = (index) => {
  slider.style.transform = `translateX(-${index * 100}%)`;
};

document.getElementById('next')?.addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});
document.getElementById('prev')?.addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});
