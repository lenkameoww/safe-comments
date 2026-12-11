// 1. ЭЛЕМЕНТЫ
const form = document.getElementById("comment-form");
const nameInput = document.getElementById("name-input");
const commentInput = document.getElementById("comment-input");
const errorBox = document.getElementById("error-box");
const commentsList = document.getElementById("comments-list");
const counter = document.getElementById("counter");
const emptyText = document.getElementById("empty-text");

// Вспомогательные функции
const showError = (message) => {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
};

const hideError = () => {
  errorBox.classList.add("hidden");
};

const updateCounter = () => {
  const count = document.querySelectorAll(".comment-item").length;
  counter.textContent = count;
  
  if (count === 0) {
    emptyText.classList.remove("hidden");
  } else {
    emptyText.classList.add("hidden");
  }
};

// 2. ДОБАВЛЕНИЕ КОММЕНТАРИЯ
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Отменяем перезагрузку страницы

  // Получаем значения и убираем пробелы по краям
  const nameValue = nameInput.value.trim();
  const commentValue = commentInput.value.trim();

  // ВАЛИДАЦИЯ
  if (nameValue.length < 2 || nameValue.length > 30) {
    showError("Имя должно содержать от 2 до 30 символов.");
    return;
  }

  if (commentValue.length < 1 || commentValue.length > 200) {
    showError("Комментарий должен содержать от 1 до 200 символов.");
    return;
  }

  hideError(); // Прячем ошибку, если всё ок

  // 3. БЕЗОПАСНОЕ СОЗДАНИЕ DOM-ЭЛЕМЕНТОВ
  const item = document.createElement("div");
  item.className = "comment-item";

  const header = document.createElement("div");
  header.className = "comment-header";

  const author = document.createElement("span");
  author.className = "comment-author";
  author.textContent = nameValue; // БЕЗОПАСНО! (не innerHTML)

  const time = document.createElement("span");
  time.className = "comment-time";
  // Текущее время в формате ЧЧ:ММ
  time.textContent = new Date().toLocaleTimeString("ru-RU", { hour: '2-digit', minute: '2-digit' });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn delete";
  deleteBtn.textContent = "Удалить";
  
  // Обработчик удаления
  deleteBtn.addEventListener("click", () => {
    item.remove();
    updateCounter();
  });

  // Собираем шапку: [Имя] [Время] -------- [Кнопка Удалить]
  const headerLeft = document.createElement("div");
  headerLeft.append(author, time);
  header.append(headerLeft, deleteBtn);

  const text = document.createElement("p");
  text.className = "comment-text";
  text.textContent = commentValue; // БЕЗОПАСНО! (не innerHTML)

  // Собираем карточку
  item.append(header, text);
  
  // Добавляем в список
  commentsList.appendChild(item);

  // Очищаем поля и обновляем счетчик
  form.reset();
  updateCounter();
});

// Начальная инициализация счетчика
updateCounter();