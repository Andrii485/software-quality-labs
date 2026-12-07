# Лабораторна робота №7

## Статичний аналіз коду та автоматизація перевірок якості за допомогою GitHub Actions

**Виконав:** Бондаренко Андрій\
**Група:** 6.1213-пі-2\
**Дата виконання:** 06.12.2026


## Середовище тестування
- Node.js: v24.15.0
- npm: 11.12.1
- ESLint: v10.16.0
- Vitest: 5.0.3
- Репозиторій: https://github.com/Andrii485/software-quality-labs/tree/main/lab_7
- Гілка: lab_7

## Статичний аналіз
Файл: src/order-utils.js
| Правило | Проблема | Виправлення |
|---|---|---|
| no-unused-vars | У функції calculateOrderTotal оголошено змінну temporaryDiscount = 10 яка не використовується  | Зміну temporaryDiscount = 10 треба було прибрати с функції calculateOrderTotal  |
| no-unused-vars | У функції calculateOrderWithDelivery є параметр функції shippingCost але він не використовується а замість нього викиристовується  deliveryCost  | Використано параметр shippingCost у виразі повернення total + shippingCost |
| no-undef | У функції calculateOrderWithDelivery використано неоголошену змінну deliveryCost | Замінено deliveryCost на переданий параметр shippingCost |

| Етап | Errors | Warnings |
|---|---|---|
| До виправлення | 3 | 0 |
| Після виправлення | 0 | 0 |

## Результати тестування
| Функція | Test Data | Expected | Actual | Result |
|---|---|---|---|---|
| calculateOrderTotal | 100, 3 | 300 | 300 | Passed |
| calculateOrderWithDelivery | 300, 100 | 400 | 400 | Passed |

## Continuous Integration
Workflow: Code Quality (.github/workflows/quality.yml)
| Етап | Expected | Actual | Workflow Run (URL) |
|---|---|---|---|
| Початковий запуск | Success | Success | [link](https://github.com/Andrii485/software-quality-labs/actions/runs/47692142084) |
| Контрольоване порушення | Failure | Failure | [link](https://github.com/Andrii485/software-quality-labs/actions/runs/47692713427) |
| Після виправлення | Success | Success | [link](https://github.com/Andrii485/software-quality-labs/actions/runs/47693154187) |

## Аналіз невдалого запуску
 - Step, що завершився невдало: Run ESLint (npm run lint)
 - Правило ESLint: no-unused-vars
 - Причина порушення: У функцію calculateOrderTotal файлу src/order-utils.js було спеціально внесено невикористану змінну const unusedValue = 100;. Під час виконання команди eslint src --max-warnings 0 ESLint виявив одне порушення ('unusedValue' is assigned a value but never used) та завершив перевірку з кодом помилки 1.
 - Чому наступний Step не виконався: У GitHub Actions, якщо один із кроків завершується помилкою, усі наступні кроки за замовчуванням не запускаються. Через це крок Run Unit and Component Integration Tests отримав статус Skipped і не був виконаний.
 - Спосіб виправлення: З файлу src/order-utils.js прибрано рядок const unusedValue = 100;. Після цього локально повторно запущено перевірки npm run lint та npm run test:ci. Переконавшись у їх успішному виконанні, виправлення було збережено окремим комітом і відправлено до гілки lab7.

## Pull Request
Посилання: https://github.com/Andrii485/software-quality-labs/actions/runs/47693157864

Результат Checks: Перевірки Code Quality (on: push та on: pull_request) завершилися статусом Success, після чого гілку lab7 успішно об'єднано з main

## Висновок
У ході лабораторної роботи було організовано перевірку якості JavaScript-коду за допомогою ESLint у папці `lab_7`. У файлі `src/order-utils.js` знайдено й виправлено помилки, пов’язані з правилами `no-unused-vars` та `no-undef`, з урахуванням вимог Test Basis. Додатково за допомогою unit-тестів у Vitest перевірено правильність роботи функцій. Також створено CI-процес `Code Quality` на платформі GitHub Actions і протестовано його виконання за трьома сценаріями: успішне проходження, виявлення помилки та повторне успішне виконання. Після того як усі перевірки завершилися без помилок, зміни було об’єднано з гілкою `main` через Pull Request.