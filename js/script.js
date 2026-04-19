document.addEventListener('DOMContentLoaded', () => {
  // KLIZAČ ZA CITATE (QUOTE SLIDER)
  const quoteMask = document.getElementById('quote-mask');
  const quoteTrack = document.getElementById('quote-track');
  const slides = document.querySelectorAll('.quote-slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (prevBtn) {
    prevBtn.innerHTML = '<img src="images/arrow-left.png" alt="Previous" style="width:40px; height:40px;">';
  }
  if (nextBtn) {
    nextBtn.innerHTML = '<img src="images/arrow-right.png" alt="Next" style="width:40px; height:40px;">';
  }

  if (quoteMask && quoteTrack && slides.length > 0 && prevBtn && nextBtn) {
    let currentIndex = 0;

    function showSlide(index) {
      if (index < 0) {
        index = slides.length - 1;
      } else if (index >= slides.length) {
        index = 0;
      }
      currentIndex = index;
      const slideWidth = quoteMask.clientWidth;
      quoteTrack.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
    }

    prevBtn.addEventListener('click', () => {
      showSlide(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
      showSlide(currentIndex + 1);
    });

    window.addEventListener('resize', () => {
      showSlide(currentIndex);
    });

    showSlide(currentIndex);
  } else {
    console.log('Neki elementi nedostaju na stranici!');
  }

  // PARALLAX EFEKAT SLIKE NA NASLOVNOJ
  const homeImg = document.querySelector('.home-img');
  if (homeImg) {
    homeImg.addEventListener('mousemove', (e) => {
      const { width, height, left, top } = homeImg.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;

      const rotateX = ((y / height) - 0.5) * 15;
      const rotateY = ((x / width) - 0.5) * -15;

      homeImg.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    homeImg.addEventListener('mouseleave', () => {
      homeImg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  }

  // DROPDOWN ZA IZBOR JEZIKA
  const langToggle = document.getElementById('lang-toggle');
const langDropdown = document.getElementById('lang-dropdown');

if (langToggle && langDropdown) {

    // Toggle klik na ikonu globusa (prikaz/skrivanje menija)
    langToggle.addEventListener('click', function(event) {
        event.preventDefault();
        event.stopPropagation(); // Sprečava da se klik dalje propagira

        langDropdown.classList.toggle('open');
    });

    // Klik van menija zatvara meni
    document.addEventListener('click', function(event) {
        if (!langToggle.contains(event.target) && !langDropdown.contains(event.target)) {
            if (langDropdown.classList.contains('open')) {
                langDropdown.classList.remove('open');
            }
            
          }
        });
          }
        });

