'use strict';

const restaurants = [
  {
    name: 'Піца плюс',
    image: 'img/pizza-plus/preview.jpg',
    time: '50 хвилин',
    rating: '4.5',
    price: 'від 200 ₴',
    category: 'Піца',
    menu: [
      { image: 'img/pizza-plus/pizza-vesuvius.jpg', name: 'Піца Везувій', ingredients: 'Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіньо», соус «Тобаско», томати.', price: 545 },
      { image: 'img/pizza-plus/pizza-girls.jpg', name: 'Піца BBQ', ingredients: 'Соус томатний, пісне тісто, нежирний сир, кукурудза, цибуля, маслини, гриби, помідори, болгарський перець.', price: 150 },
      { image: 'img/pizza-plus/pizza-oleole.jpg', name: 'Піца Оле-Оле', ingredients: 'Соус томатний, сир «Моцарелла», черрі, маслини, зелень, майонез.', price: 440 },
      { image: 'img/pizza-plus/pizza-plus.jpg', name: 'Піца Плюс', ingredients: 'Соус томатний, сир «Моцарелла», сир «Чеддер», томат, пепероні, телятина, гриби, бекон, болгарський перець.', price: 405 },
      { image: 'img/pizza-plus/pizza-hawaiian.jpg', name: 'Піца Гавайська', ingredients: 'Соус томатний, сир «Моцарелла», шинка, ананаси.', price: 340 },
      { image: 'img/pizza-plus/pizza-classic.jpg', name: 'Піца Класика', ingredients: 'Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салямі, гриби.', price: 310 }
    ]
  },
  {
    name: 'Танукі',
    image: 'img/tanuki/preview.jpg',
    time: '60 хвилин',
    rating: '4.5',
    price: 'від 1 200 ₴',
    category: 'Суші, роли',
    menu: [
      { image: 'img/tanuki/azhi.jpg', name: 'Рол Аджі', ingredients: 'Рис, норі, лосось, авокадо, огірок, кунжут.', price: 250 },
      { image: 'img/tanuki/black.jpg', name: 'Рол Чорний', ingredients: 'Чорний рис, норі, вугор, авокадо, сир «Філадельфія».', price: 280 },
      { image: 'img/tanuki/fresh.jpg', name: 'Рол Фреш', ingredients: 'Рис, лосось, креветка, огірок, соус унагі.', price: 260 },
      { image: 'img/tanuki/nisuaz.jpg', name: 'Рол Нісуаз', ingredients: 'Рис, норі, курка, соус теріякі, кунжут.', price: 230 },
      { image: 'img/tanuki/smoke.jpg', name: 'Рол Копчений', ingredients: 'Рис, копчений лосось, ікра масаго, сир, огірок.', price: 270 },
      { image: 'img/tanuki/tanuki.jpg', name: 'Рол Танукі', ingredients: 'Рис, лосось, авокадо, ікра тобіко, водорості.', price: 290 }
    ]
  },
  {
    name: 'FoodBand',
    image: 'img/food-band/preview.jpg',
    time: '40 хвилин',
    rating: '4.5',
    price: 'від 150 ₴',
    category: 'Піца',
    menu: [
      { image: 'img/food-band/margarita.jpg', name: 'Піца Маргарита', ingredients: 'Соус томатний, сир «Моцарелла», томати, базилік.', price: 150 },
      { image: 'img/food-band/meet.jpg', name: 'Піца М’ясна', ingredients: 'Соус томатний, сир «Моцарелла», шинка, бекон, курка, перець.', price: 210 },
      { image: 'img/food-band/norwegian.jpg', name: 'Піца Норвезька', ingredients: 'Вершковий соус, сир «Моцарелла», лосось, салат, лимон.', price: 240 },
      { image: 'img/food-band/pepperoni.jpg', name: 'Піца Пепероні', ingredients: 'Соус томатний, сир «Моцарелла», пепероні.', price: 190 },
      { image: 'img/food-band/seven-cheeses.jpg', name: 'Піца Сім сирів', ingredients: 'Вершковий соус, сир «Моцарелла», «Чеддер», «Пармезан», «Дорблю», «Гауда», «Едам», бринза.', price: 230 },
      { image: 'img/food-band/tom-yam.jpg', name: 'Піца Том Ям', ingredients: 'Соус том ям, сир «Моцарелла», креветки, кальмари, перець чилі.', price: 260 }
    ]
  },
  {
    name: 'Ikigai',
    image: 'img/palki-skalki/preview.jpg',
    time: '55 хвилин',
    rating: '4.5',
    price: 'від 250 ₴',
    category: 'Піца',
    menu: [
      { image: 'img/palki-skalki/burrito.jpg', name: 'Буріто', ingredients: 'Лаваш, курка, квасоля, кукурудза, сир, томатний соус.', price: 250 },
      { image: 'img/palki-skalki/cheeseburger.jpg', name: 'Чізбургер', ingredients: 'Булочка, яловичина, сир «Чеддер», томат, салат, соус.', price: 270 },
      { image: 'img/palki-skalki/combo.jpg', name: 'Піца Комбо', ingredients: 'Набір із трьох піц: пепероні, овочева, сирна.', price: 620 },
      { image: 'img/palki-skalki/fusion.jpg', name: 'Піца Ф’южн', ingredients: 'Соус томатний, сир «Моцарелла», курка, ананас, соус теріякі.', price: 340 },
      { image: 'img/palki-skalki/rome.jpg', name: 'Піца Рим', ingredients: 'Соус томатний, сир «Моцарелла», шинка, салямі, томати, зелень.', price: 330 },
      { image: 'img/palki-skalki/udon.jpg', name: 'Суп Удон', ingredients: 'Локшина удон, гриби, яйце, зелена цибуля, бульйон.', price: 250 }
    ]
  },
  {
    name: 'Пузата хата',
    image: 'img/gusi-lebedi/preview.jpg',
    time: '75 хвилин',
    rating: '4.5',
    price: 'від 300 ₴',
    category: 'Українські страви',
    menu: [
      { image: 'img/gusi-lebedi/calf-sauce.jpg', name: 'Телятина під соусом', ingredients: 'Телятина, картопляне пюре, соус, свіжі овочі.', price: 380 },
      { image: 'img/gusi-lebedi/chick.jpg', name: 'Курчата на грилі', ingredients: 'Курча, спеції, зелень, свіжі овочі.', price: 340 },
      { image: 'img/gusi-lebedi/chicken-soup.jpg', name: 'Курячий бульйон', ingredients: 'Курка, локшина, яйце, зелень.', price: 300 },
      { image: 'img/gusi-lebedi/dumplings.jpg', name: 'Вареники', ingredients: 'Тісто, начинка, сметана, зелень.', price: 310 },
      { image: 'img/gusi-lebedi/ear.jpg', name: 'Юшка', ingredients: 'Риба, картопля, морква, цибуля, зелень.', price: 320 },
      { image: 'img/gusi-lebedi/pig-chop.jpg', name: 'Свиняча відбивна', ingredients: 'Свинина, сир, томати, спеції.', price: 360 },
      { image: 'img/gusi-lebedi/plov.jpg', name: 'Плов', ingredients: 'Рис, м’ясо, морква, цибуля, часник, спеції.', price: 350 },
      { image: 'img/gusi-lebedi/squid.jpg', name: 'Кальмар на грилі', ingredients: 'Кальмар, лимон, спеції, зелень.', price: 390 },
      { image: 'img/gusi-lebedi/zander.jpg', name: 'Судак запечений', ingredients: 'Судак, лимон, вершки, зелень, спеції.', price: 410 }
    ]
  },
  {
    name: 'PizzaBurger',
    image: 'img/pizza-burger/preview.jpg',
    time: '45 хвилин',
    rating: '4.5',
    price: 'від 700 ₴',
    category: 'Піца',
    menu: [
      { image: 'img/pizza-burger/pizza-caesar.jpg', name: 'Піца Цезар', ingredients: 'Соус цезар, сир «Моцарелла», курка, салат, томати.', price: 720 },
      { image: 'img/pizza-burger/pizza-chef.jpg', name: 'Піца Шеф', ingredients: 'Соус томатний, сир «Моцарелла», салямі, шинка, гриби.', price: 760 },
      { image: 'img/pizza-burger/pizza-dacha.jpg', name: 'Піца Дача', ingredients: 'Соус томатний, сир «Моцарелла», бекон, ковбаски, перець.', price: 740 },
      { image: 'img/pizza-burger/pizza-meat.jpg', name: 'Піца М’ясна', ingredients: 'Соус томатний, сир «Моцарелла», яловичина, свинина, бекон.', price: 800 },
      { image: 'img/pizza-burger/pizza-pepperoni.jpg', name: 'Піца Пепероні', ingredients: 'Соус томатний, сир «Моцарелла», пепероні, оливки.', price: 700 },
      { image: 'img/pizza-burger/pizza-village.jpg', name: 'Піца Сільська', ingredients: 'Соус томатний, сир «Моцарелла», шинка, гриби, зелень.', price: 730 }
    ]
  }
];
