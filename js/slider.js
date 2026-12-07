'use strict';

// Слайдер акцій (блок promo) на основі бібліотеки Swiper.js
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
