'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const logo = document.querySelector('.logo');
const containerPromo = document.querySelector('.container-promo');
const restaurantsSection = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const cardsMenu = document.querySelector('.cards-menu');
const restaurantTitle = document.querySelector('.restaurant-title');
const restaurantRating = document.querySelector('.restaurant-rating');
const restaurantPrice = document.querySelector('.restaurant-price');
const restaurantCategory = document.querySelector('.restaurant-category');

let login = localStorage.getItem('login');
let pendingRestaurant = null;

window.disableScroll = function () {
  document.body.dbScrollY = window.scrollY;
  document.body.style.cssText = `
    position: fixed;
    top: ${-window.scrollY}px;
    left: 0;
    width: 100%;
    overflow: hidden;
    height: 100vh;
  `;
};

window.enableScroll = function () {
  document.body.style.cssText = '';
  window.scroll({ top: document.body.dbScrollY });
};

function toggleModalAuth() {
  modalAuth.classList.toggle('is-open');
  clearError();
  if (modalAuth.classList.contains('is-open')) {
    disableScroll();
    loginInput.focus();
  } else {
    enableScroll();
    pendingRestaurant = null;
  }
}

function showError(input) {
  input.classList.add('is-error');
}

function clearError() {
  loginInput.classList.remove('is-error');
  passwordInput.classList.remove('is-error');
}

modalAuth.addEventListener('click', function (event) {
  if (event.target === modalAuth) {
    toggleModalAuth();
  }
});

loginInput.addEventListener('input', function () {
  loginInput.classList.remove('is-error');
});

passwordInput.addEventListener('input', function () {
  passwordInput.classList.remove('is-error');
});

function authorized() {
  function logOut() {
    login = null;
    localStorage.removeItem('login');

    buttonAuth.style.display = '';
    userName.style.display = '';
    buttonOut.style.display = '';
    userName.textContent = '';

    buttonOut.removeEventListener('click', logOut);
    showMain();
    checkAuth();
  }

  userName.textContent = login;

  buttonAuth.style.display = 'none';
  userName.style.display = 'inline';
  buttonOut.style.display = 'flex';

  buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
  function logIn(event) {
    event.preventDefault();

    const loginValue = loginInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    clearError();

    if (!loginValue) {
      showError(loginInput);
    }
    if (!passwordValue) {
      showError(passwordInput);
    }
    if (!loginValue || !passwordValue) {
      (loginValue ? passwordInput : loginInput).focus();
      return;
    }

    login = loginValue;
    localStorage.setItem('login', login);

    const restaurantToOpen = pendingRestaurant;

    toggleModalAuth();
    buttonAuth.removeEventListener('click', toggleModalAuth);
    closeAuth.removeEventListener('click', toggleModalAuth);
    logInForm.removeEventListener('submit', logIn);
    logInForm.reset();
    checkAuth();

    if (restaurantToOpen !== null) {
      openRestaurant(restaurantToOpen);
    }
  }

  buttonAuth.addEventListener('click', toggleModalAuth);
  closeAuth.addEventListener('click', toggleModalAuth);
  logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

function createCardRestaurant(restaurant, index) {
  const card = document.createElement('a');
  card.className = 'card card-restaurant';
  card.dataset.index = index;

  card.insertAdjacentHTML('beforeend', `
    <img src="${restaurant.image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title">${restaurant.name}</h3>
        <span class="card-tag tag">${restaurant.time}</span>
      </div>
      <div class="card-info">
        <div class="rating">${restaurant.rating}</div>
        <div class="price">${restaurant.price}</div>
        <div class="category">${restaurant.category}</div>
      </div>
    </div>
  `);

  cardsRestaurants.insertAdjacentElement('beforeend', card);
}

function createCardGood(good) {
  const card = document.createElement('div');
  card.className = 'card';

  card.insertAdjacentHTML('beforeend', `
    <img src="${good.image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">${good.name}</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">${good.ingredients}</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price-bold">${good.price} ₴</strong>
      </div>
    </div>
  `);

  cardsMenu.insertAdjacentElement('beforeend', card);
}

function openRestaurant(index) {
  const restaurant = restaurants[index];

  cardsMenu.textContent = '';
  restaurantTitle.textContent = restaurant.name;
  restaurantRating.textContent = restaurant.rating;
  restaurantPrice.textContent = restaurant.price;
  restaurantCategory.textContent = restaurant.category;

  restaurant.menu.forEach(createCardGood);

  containerPromo.classList.add('hide');
  restaurantsSection.classList.add('hide');
  menu.classList.remove('hide');
  window.scrollTo(0, 0);
}

function showMain() {
  containerPromo.classList.remove('hide');
  if (window.promoSwiper) window.promoSwiper.update();
  restaurantsSection.classList.remove('hide');
  menu.classList.add('hide');
  cardsMenu.textContent = '';
  window.scrollTo(0, 0);
}

function openGoods(event) {
  const target = event.target;
  const restaurant = target.closest('.card-restaurant');

  if (!restaurant) {
    return;
  }

  if (!login) {
    pendingRestaurant = restaurant.dataset.index;
    toggleModalAuth();
    return;
  }

  openRestaurant(restaurant.dataset.index);
}

function init() {
  cardsRestaurants.textContent = '';
  restaurants.forEach(createCardRestaurant);

  cardsRestaurants.addEventListener('click', openGoods);
  logo.addEventListener('click', showMain);
}

init();
checkAuth();
