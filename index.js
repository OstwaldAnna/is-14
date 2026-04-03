// Функция: создаёт 12 кнопок для перехода к заданиям
function createNavButtons() {
    // Находим контейнер для кнопок в HTML (с id="taskNav")
    const nav = document.getElementById('taskNav');
    // Создаём 12 кнопок в цикле
    for (let i = 1; i <= 12; i++) {
        // Создаём новый элемент <button>
        const btn = document.createElement('button');
        // Добавляем класс для стилизации
        btn.className = 'task-btn';
        // Устанавливаем текст кнопки: "Задание 1", "Задание 2" и т.д.
        btn.textContent = `Задание ${i}`;
        // При клике на кнопку вызывается функция showTask с номером задания
        btn.onclick = () => showTask(i);
        // Добавляем кнопку внутрь контейнера на странице
        nav.appendChild(btn);
    }
    // Сразу показываем первое задание при загрузке страницы
    showTask(1);
}

// Функция: показывает одно задание и скрывает все остальные
function showTask(taskNumber) {
    // Находим все блоки с классом "task" (все задания)
    const allTask = document.querySelectorAll('.task');
    // Перебираем каждый блок и убираем у него класс "active" (скрываем)
    allTask.forEach(task => {
        task.classList.remove('active');
    })
    // Находим нужное задание по id 
    const currentTask = document.getElementById(`task${taskNumber}`);
    // Добавляем ему класс "active", чтобы оно стало видимым (см. style.css)
    currentTask.classList.add('active');
}

// ============ ЗАДАНИЕ 1: СТАТИЧЕСКАЯ ВИЗИТКА ============
// Когда пользователь нажимает кнопку "Показать контакт"...
document.getElementById('showContactBtn').addEventListener('click', () => {
    // ...находим элемент с контактом и убираем у него класс "hidden"
    document.getElementById('contact').classList.remove('hidden');
})

// ============ ЗАДАНИЕ 2: СЧЁТЧИК КЛИКОВ ============
// Переменная для хранения количества кликов
let clickCount = 0;
// При клике на кнопку "Нажми меня"
document.getElementById('clickBtn').addEventListener('click', () => {
    // Увеличиваем счётчик на 1
    clickCount++;
    // Обновляем текст в элементе с id="counter"
    document.getElementById('counter').textContent = clickCount;
});


// При клике на кнопку "Сброс"
document.getElementById('resetBtn').addEventListener('click', () => {
    // Возвращаем счётчик к нулю
    clickCount = 0;
    // Обновляем отображение
    document.getElementById('counter').textContent = clickCount;
});

// ============ ЗАДАНИЕ 3: ГЕНЕРАТОР ЦИТАТ ============
// Массив с цитатами (каждая цитата — строка)
const quotes = [
    "Жизнь — это то, что происходит, пока вы строите планы. — Джон Леннон",
    "Успех — это идти от неудачи к неудаче без потери энтузиазма. — Черчилль",
    "Мечтать не вредно. Вредно не мечтать. — Макс Фрай"
];
// При нажатии кнопки "Новая цитата"
document.getElementById('newQuoteBtn').addEventListener('click', () => {
    // Генерируем случайное целое число от 0 до длины массива (не включая длину)
    const randomIndex = Math.floor(Math.random() * quotes.length);
    // Берём цитату по этому индексу
    const randomQuote = quotes[randomIndex];
    // Выводим её в элемент с id="quote"
    document.getElementById('quote').textContent = randomQuote;
});


// ============ ЗАДАНИЕ 4: TO-DO LIST (ТОЛЬКО ДОБАВЛЕНИЕ) ============
// При клике на кнопку "Добавить"
document.getElementById('addTaskBtn').addEventListener('click', () => {
    // Находим поле ввода
    const input = document.getElementById('taskInput');
    // Получаем текст, убираем пробелы в начале и конце
    const text = input.value.trim();

    // Если текст не пустой...
    if (text) {
        // Создаём новый элемент <li> (пункт списка)
        const li = document.createElement('li');
        // Записываем в него текст задачи
        li.textContent = text;
        // Добавляем этот элемент в список с id="taskList"
        document.getElementById('taskList').appendChild(li);
        // Очищаем поле ввода
        input.value = '';
    }
});

// ============ ЗАДАНИЕ 5: TO-DO LIST (С УДАЛЕНИЕМ) ============
document.getElementById('addTaskBtn5').addEventListener('click', () => {
    const input = document.getElementById('taskInput5');
    const text = input.value.trim();

    if (text) {
        const li = document.createElement('li');
        li.textContent = text + ' ';

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Удалить';
        delBtn.style.marginLeft = '10px';
        delBtn.style.background = '#e74c3c'
        // При клике на кнопку "Удалить" — удаляем всю задачу (родительский <li>)
        delBtn.onclick = () => li.remove();
        li.appendChild(delBtn);

        document.getElementById('taskList5').appendChild(li);
        input.value = '';
    }
});


// ============ ЗАДАНИЕ 6: КАЛЬКУЛЯТОР ============
document.getElementById('calcBtn').addEventListener('click', () => {
    const a = parseFloat(document.getElementById('num1').value);
    const b = parseFloat(document.getElementById('num2').value);
    const op = document.getElementById('operator').value;
    let result;

    // Проверяем, что оба значения — числа
    if (isNaN(a) || isNaN(b)) {
        document.getElementById('calcResult').textContent = 'Введите числа!';
        return;
    }

    // Выполняем операцию в зависимости от выбора
    switch (op) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/':
            if (b !== 0) {
                result = a / b;
            } else {
                result = 'Ошибка: деление на 0';
            }
            break;
    }
    document.getElementById('calcResult').textContent = `Результат: ${result}`;
});



createNavButtons();