'use strict';
<<<<<<< HEAD

>>>>>>> d109b2cb85023a4cba5d2ba48d6eea21d1144f72
function initPromoSlider() {
  if (typeof Swiper === 'undefined') {
    console.warn('Swiper.js не завантажено');
    return null;
  }

  return new Swiper('.promo-swiper', {
    loop: true,
    speed: 600,
    grabCursor: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    keyboard: {
      enabled: true,
    },
  });
}

window.promoSwiper = initPromoSlider();
