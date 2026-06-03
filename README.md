# Playwright UI Automation Project

## Описание

Этот проект содержит автоматизированные UI тесты, написанные с использованием **Playwright**.

Тесты покрывают основные сценарии взаимодействия пользователя с веб-приложением и демонстрируют работу с:

- формами ввода
- чекбоксами
- клавиатурными событиями
- автозаполнением (autocomplete)
- валидацией email

---

## Технологии

- Node.js
- Playwright
- JavaScript (ES6)
- Page Object Model (POM)

##
---

##  Установка и запуск

### 1. Установить зависимости

``bash
npm install


### 2. Запустить все тесты

npx playwright test


### 3. Запустить конкретный тест

npx playwright test tests/inputs.spec.js --headed


### 4. Открыть HTML отчет

npx playwright show-report

---

Тестовые сценарии

---

Inputs Page

 https://practice.expandtesting.com/inputs

Проверяется:

ввод строк, чисел и смешанных данных
отображение данных в блоке Output
очистка полей после заполнения

---

Forgot Password Page

 https://practice.expandtesting.com/forgot-password

Проверяется:

отправка валидного email
email без @
email без домена
пустое поле email

---

Checkboxes Page

 https://practice.expandtesting.com/checkboxes

Проверяется:

установка и снятие чекбоксов
работа с несколькими чекбоксами
состояние после перезагрузки страницы

---

Key Presses Page

 https://practice.expandtesting.com/key-presses

Проверяется:

обработка нажатий клавиш:
Escape
Enter
Control
Backspace
корректное отображение на экране

---

Autocomplete Page

 https://practice.expandtesting.com/autocomplete

Проверяется:

появление dropdown при вводе текста
выбор значения (например, Canada)
обновление input после выбора