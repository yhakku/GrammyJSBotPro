# GrammyJSBotPro

Учебный Telegram-бот на [grammY](https://grammy.dev/), Node.js и TypeScript.

## Что умеет

- Отвечает на команду `/start`.
- Повторяет присланное текстовое сообщение (эхо).
- Выводит в консоль ошибки, возникшие при обработке обновлений.

## Запуск

Понадобятся Node.js 24 или новее и токен бота от [@BotFather](https://t.me/BotFather).

```bash
git clone https://github.com/yhakku/GrammyJSBotPro.git
cd GrammyJSBotPro
npm install
cp .env.example .env
```

Заполни .env:

```Bash
BOT_TOKEN=токен_от_BotFather
MONGO_PASSWORD=придуманный_пароль
```

MONGO_PASSWORD нужен только для запуска через Docker.

## Запуск через Docker

Нужен Docker Desktop (он должен быть запущен). Node.js на компьютере для этого способа не нужен.

```bash
docker compose up -d --build
```

Команда соберёт образ бота и запустит в фоне два контейнера: бота и базу MongoDB. Бот пока не подключается к базе.

| Команда                      | Что делает                           |
| ---------------------------- | ------------------------------------ |
| `docker compose ps`          | показывает запущенные контейнеры     |
| `docker compose logs -f bot` | показывает логи бота (выход: Ctrl+C) |
| `docker compose down`        | останавливает и удаляет контейнеры   |

После изменения кода снова выполни `docker compose up -d --build`.

## Запуск без Docker

Нужен Node.js 20 или новее.

```bash
npm install
npm run dev
```

`npm run dev` перезапускает бота при изменении кода. Сборка и запуск собранной версии:
Сборка и запуск собранной версии:

```bash
npm run build
npm run start:prod
```

## Планы

- [x] Настроить Docker Compose для локального запуска
- [ ] Подключить MongoDB к боту
- [ ] Добавить регистрацию пользователей
- [ ] Сделать интерактивное меню
- [ ] Задеплоить на сервер
