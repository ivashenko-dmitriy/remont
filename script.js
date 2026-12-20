// Укажите личную ссылку Дмитрия, когда она появится. Пока все кнопки ведут к боту.
const TELEGRAM = "https://t.me/master_ivashe_bot";
// Вставьте публичный адрес обработчика из worker.js. Секреты BOT_TOKEN и CHAT_ID
// задаются только в настройках Worker, иначе их увидит любой посетитель сайта.
const API_URL = "";

const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];

// Встроенные SVG не требуют подключения библиотек.
const paths = {
  house: "M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7",
  tools:
    "M14 6a5 5 0 0 0-.2 4L4 19.5A2 2 0 0 0 7 22l9-10a5 5 0 0 0 6-6l-3 3-3-3 3-3a5 5 0 0 0-5 3ZM3 3l4 2v2l4 4M14 15l6 6 2-2-6-6",
  logo: "M2 20V10L12 2l10 8v11h-9M5 22l5-6a4 4 0 0 1 4-6l-2 2 2 2 2-2a4 4 0 0 1-4 5l-4 5",
  list: "M9 5H5v17h14V5h-4M9 3h6v4H9zM8 13l2 2 6-5M9 18h6",
  menu: "M2 5h20M2 12h20M2 19h20",
  arrow: "M3 12h17m-7-7 7 7-7 7",
  phone: "M5 3h4l1 5-3 2q2 5 7 7l2-3 5 1v4q0 3-4 2Q5 18 3 7q-1-4 2-4Z",
  shield: "M12 2 3 6v5q1 8 9 11 8-3 9-11V6Z M8 12l3 3 5-6",
  ruler: "M2 16 16 2l6 6L8 22ZM6 12l3 3m0-6 2 2m1-5 3 3",
  spark: "M10 3Q10 12 2 13q8 1 8 9 1-8 9-9-8-1-9-10ZM19 2v6m-3-3h6",
  chat: "M3 4h18v13H9l-6 5ZM8 9h8m-8 4h5",
  bolt: "M14 2 4 14h7l-1 8 10-13h-7Z",
  water: "M12 2Q5 11 5 15a7 7 0 0 0 14 0q0-4-7-13Z M9 15q0 2 2 3",
  tg: "M2 11 22 3l-4 18-7-5-4 3v-5l11-8-13 7Z",
};
function icon(key) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${key === "tg" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${key === "logo" ? 2.2 : 1.75}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`;
}
all("[data-icon]").forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
all(".tg").forEach((el) => {
  el.href = TELEGRAM;
  el.insertAdjacentHTML("afterbegin", icon("tg"));
});
$("#burger").onclick = () =>
  $("#burger").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = () => {
  $("nav").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
};

// Прайс Авито. Каждая строка в items содержит название и цену.
// Для фиксированных цен не добавляйте «от». Порядок разделов можно менять.
const priceGroups = [
  { title: "Мелкий бытовой ремонт", key: "ruler", items: [
    ["Установка карнизов", "от 1 000 ₽"],
    ["Навеска зеркал", "от 700 ₽"],
    ["Установка кронштейнов", "700 ₽"],
    ["Навес полок", "от 700 ₽"],
    ["Установка турников", "1 000 ₽"],
    ["Установка жалюзи", "от 700 ₽"],
    ["Монтаж сушилок для белья", "от 1 000 ₽"],
    ["Установка рулонных штор на окна", "от 700 ₽"],
    ["Навеска штор", "от 700 ₽"],
    ["Сверление отверстий", "от 500 ₽"],
  ] },
  { title: "Сантехнические работы", key: "water", items: [
    ["Установка душевых штанг", "от 1 000 ₽"],
    ["Устранение засоров", "от 1 000 ₽"],
    ["Прочистка труб", "от 1 000 ₽"],
    ["Монтаж сантехнических труб", "от 700 ₽"],
    ["Прочистка канализации", "от 1 000 ₽"],
    ["Устранение протечек", "от 1 000 ₽"],
    ["Установка радиаторов отопления", "от 1 500 ₽"],
    ["Чистка смесителей, сифонов", "от 700 ₽"],
    ["Демонтаж радиаторов отопления", "от 1 000 ₽"],
    ["Установка фильтров очистки воды", "от 1 000 ₽"],
    ["Установка и замена смесителей", "от 1 000 ₽"],
    ["Установка унитазов", "от 2 000 ₽"],
    ["Установка раковин", "от 1 500 ₽"],
    ["Установка водосчётчиков", "1 000 ₽"],
    ["Замена сифонов", "1 000 ₽"],
    ["Установка ванн", "от 2 500 ₽"],
    ["Установка водонагревателей", "от 1 000 ₽"],
    ["Установка душевых кабин", "от 3 000 ₽"],
    ["Разводка труб", "от 1 500 ₽"],
    ["Монтаж гибкой подводки", "от 1 000 ₽"],
    ["Герметизация ванн", "2 000 ₽"],
    ["Установка душевых поддонов", "от 2 000 ₽"],
  ] },
  { title: "Сборка и ремонт мебели", key: "tools", items: [
    ["Сборка шкафов", "от 1 000 ₽"],
    ["Сборка кроватей", "от 1 000 ₽"],
    ["Сборка мебели для ванной", "от 700 ₽"],
    ["Сборка столов", "от 700 ₽"],
    ["Сборка тумб", "от 700 ₽"],
    ["Сборка кухонных гарнитуров", "от 1 500 ₽"],
    ["Сборка офисной мебели", "от 700 ₽"],
    ["Сборка стеллажей", "от 1 000 ₽"],
  ] },
  { title: "Электромонтажные работы", key: "bolt", items: [
    ["Установка распределительных щитов", "от 1 500 ₽"],
  ] },
  { title: "Подключение бытовой техники", key: "house", items: [
    ["Подключение бытовой техники", "от 700 ₽"],
    ["Подключение стиральных машин", "от 1 000 ₽"],
    ["Подключение посудомоечных машин", "от 1 000 ₽"],
  ] },
  { title: "Ещё услуги", key: "tools", items: [
    ["Ремонт замков", "от 700 ₽"],
    ["Установка замков", "от 700 ₽"],
  ] },
];

// Вторая и третья вкладки содержат также название значка.
const services = [
  priceGroups.flatMap(section => section.items),
  [
    ["Ванная под ключ", "По запросу", "water"],
    ["Ремонт квартиры", "По запросу", "house"],
    ["Укладка плитки", "По запросу", "ruler"],
  ],
  [
    [
      "Проверка качества",
      "Сверю работу бригады с проектом. Проверю уровни стен, уклоны, стыки плитки и монтаж сантехники.",
      "list",
    ],
    [
      "Поиск скрытых дефектов",
      "До закрытия стен и пола проверю гидроизоляцию, разводку труб и кабелей. Отмечу риски и объясню, как их устранить.",
      "shield",
    ],
    [
      "Аудит сметы",
      "Сопоставлю объёмы с замерами, найду повторяющиеся позиции и завышенные расценки. Подготовлю вопросы для бригады.",
      "ruler",
    ],
  ],
];
function switcher(selector, render) {
  const buttons = all(selector);
  buttons.forEach(
    (button, index) =>
      (button.onclick = () => {
        buttons.forEach((item) =>
          item.setAttribute("aria-pressed", item === button),
        );
        render(index);
      }),
  );
  buttons[0].click();
}
switcher(".tabs button", (group) => {
  $("#measure").hidden = group !== 1;
  const cards = $("#cards");
  cards.classList.toggle("price-list", group === 0);
  if (group === 0) {
    cards.innerHTML = priceGroups.map(({title, key, items}, i) => {
      const rows = items.map(([name, price]) =>
        `<a class="price-row" href="#quiz"><span>${name}</span><b>${price}</b></a>`
      ).join("");
      return `<details class="card" ${i === 0 ? "open" : ""}>
        <summary><i>${icon(key)}</i>${title}</summary>${rows}
      </details>`;
    }).join("");
  } else cards.innerHTML = services[group]
    .map(
      ([title, price, key]) =>
        `<a href="#quiz" class="card"><i>${icon(key)}</i>${title}<span>${price}</span></a>`,
    )
    .join("");
  all("#cards a").forEach(
    (card, index) =>
      (card.onclick = () => {
        all("[name=job]")[group].checked = true;
        const [title, price] = services[group][index];
        selectService(group === 0 ? title + " · " + price : title);
        showStep(1);
      }),
  );
});

// Услуга сохраняется отдельно, чтобы не перезаписывать комментарий клиента.
function selectService(value) {
  $("#selection span").textContent = value;
  $("#selection").hidden = !value;
}
$("#selection button").onclick = () => {
  selectService("");
  showStep(0);
};
// На сенсорном экране рамка выравнивается, когда видна половина текста.
if (matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entry]) => {
      entry.target.classList.toggle("fixed", entry.intersectionRatio >= 0.5);
    },
    { threshold: 0.5 },
  ).observe($(".repair"));
}

// Для каждой карточки укажите фильтры (1 ванная, 2 коммуникации, 3 квартира),
// подпись и номера снимков images/work-N.jpg. Первый снимок — обложка.
// Ноль — портрет Дмитрия. Он появляется только в общей подборке.
const works = [
  [[], "Дмитрий · Частный мастер в Иваново", [0]],
  [[1, 2], "Душевая со стеклянным ограждением и верхним душем", [1, 6]],
  [[3], "Поклейка обоев под мрамор и укладка напольного покрытия", [2]],
  [[1, 2], "Подсветка по периметру потолка в душевой", [9]],
  [[3, 2], "Обои с растительным рисунком и подвесной светильник в обеденной зоне", [10]],
  [[1, 2], "Раковина над стиральной машиной и полотенцесушитель", [11]],
  [[3], "Отделка мансарды деревом и монтаж решётчатого потолка", [8]],
  [[1, 2], "Точечное освещение в ванной с мозаичной плиткой", [7]],
  [[1, 2], "Установка унитаза и шкафа с жалюзийными дверцами", [3]],
  [[1], "Облицовка душевого поддона мозаикой и монтаж линейного трапа", [4, 16]],
  [[3], "Поклейка обоев с геометрическим рисунком на кухне", [5]],
  [[2], "Розетка и терморегулятор в ванной", [12]],
  [[3], "Обновление стен и пола на кухне в процессе ремонта", [14, 13]],
  [[1, 2], "Двухстворчатый сантехнический шкаф над унитазом", [15]],
];
const modal = $("dialog");
const photoURL = number => number ? `images/work-${number}.jpg` : "images/master-photo.jpg";
let slides = [];
let current = 0;

// Список снимков следует за выбранным фильтром и включает все ракурсы.
function displaySlide(index) {
  current = (index + slides.length) % slides.length;
  const {number, title} = slides[current];
  $("dialog img").src = photoURL(number);
  $("dialog img").alt = title;
  $("dialog p").textContent = title;
  $(".controls span").textContent = `${current + 1} / ${slides.length}`;
}
works.forEach(([, title, photos]) => {
  const button = document.createElement("button");
  button.innerHTML = `<img loading="lazy" src="${photoURL(photos[0])}" alt="">
    <span>${title}</span>${photos.length > 1 ? `<b>${photos.length} фото</b>` : ""}`;
  button.onclick = () => {
    displaySlide(slides.findIndex(slide => slide.number === photos[0]));
    modal.showModal();
  };
  $("#photos").append(button);
});
switcher(".filters button", group => {
  slides = [];
  all("#photos button").forEach((button, i) => {
    const [categories, title, photos] = works[i];
    button.hidden = group !== 0 && !categories.includes(group);
    if (!button.hidden) {
      photos.forEach(number => slides.push({number, title}));
    }
  });
});
$(".close").onclick = () => modal.close();
modal.onclick = event => {
  if (event.target === modal) modal.close();
};
$(".prev").onclick = () => displaySlide(current - 1);
$(".forward").onclick = () => displaySlide(current + 1);
modal.onkeydown = event => {
  if (event.key === "ArrowRight") displaySlide(current + 1);
  if (event.key === "ArrowLeft") displaySlide(current - 1);
};
let touchStart;
modal.ontouchstart = event => { touchStart = event.touches[0]; };
modal.ontouchend = event => {
  if (!touchStart) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - touchStart.clientX;
  if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - touchStart.clientY))) {
    displaySlide(current - Math.sign(dx));
  }
  touchStart = null;
};

// Квиз собирает данные для индивидуальной оценки мастером.
const form = $("form");
const steps = all("fieldset");
let step = 0;
function choices(index, name, options) {
  for (const option of options) {
    steps[index].insertAdjacentHTML(
      "beforeend",
      `<label><input required type="radio" name="${name}" value="${option}">${option}</label>`,
    );
  }
}
choices(0, "job", [
  "Мелкий бытовой ремонт",
  "Ремонт ванной или квартиры",
  "Технадзор",
  "Другое",
]);
steps[0].onchange = () => selectService("");
choices(1, "place", ["Иваново", "Кохма", "Ново-Талицы", "Афанасово", "Другое"]);
function showStep(n) {
  step = n;
  steps.forEach((field, i) => (field.hidden = field.disabled = i !== step));
  $("output").textContent = `Шаг ${step + 1} из 4`;
  $("progress").value = step + 1;
  $("#back").hidden = step === 0;
  $("#next").textContent = step === 3 ? "Отправить заявку" : "Далее";
  $("#status").replaceChildren();
}
showStep(0);
$("#back").onclick = () => showStep(step - 1);
$("#supply").onclick = () => {
  $("#materials").checked = true;
  showStep(0);
};
const contact = form.elements.contact;
contact.oninput = () => {
  const value = contact.value.trim();
  const valid =
    /^@[a-zA-Z0-9_]{5,32}$/.test(value) ||
    (/^(?:[78])?\d{10}$/.test(value.replace(/[+()\s-]/g, "")) &&
      /^[+]?[0-9() -]+$/.test(value));
  contact.setCustomValidity(
    valid ? "" : "Укажите телефон с кодом города или ник с @",
  );
};
function manual(text) {
  $("#status").innerHTML =
    `Автоотправка недоступна. Скопируйте заявку и отправьте её в Telegram.<textarea readonly aria-label="Текст заявки"></textarea><a class="btn" target="_blank" rel="noopener" href="${TELEGRAM}">Открыть Telegram</a>`;
  $("#status textarea").value = text;
  $("#status textarea").select();
}
form.onsubmit = async (event) => {
  event.preventDefault();
  if (step < 3) return showStep(step + 1);
  const text = [
    "Заявка с сайта",
    $("#selection span").textContent || form.elements.job.value,
    form.elements.place.value,
    "Задача: " + ($("textarea").value.trim() || "Без комментария"),
    "Закупка: " + ($("#materials").checked ? "да" : "нет"),
    form.elements.client.value.trim(),
    contact.value.trim(),
  ].join("\n");
  if (!API_URL) return manual(text);
  $("#next").disabled = $("#back").disabled = true;
  $("#status").textContent = "Отправляю…";
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: text,
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok || !(await response.json()).ok) throw Error();
    form.reset();
    selectService("");
    showStep(0);
    $("#status").textContent =
      "Заявка отправлена! Свяжусь с вами для уточнения стоимости.";
  } catch {
    manual(text);
  } finally {
    $("#next").disabled = $("#back").disabled = false;
  }
};
