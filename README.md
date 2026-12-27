# GrammyJSBotPro

Учебный Telegram-бот на [grammY](https://grammy.dev/), Node.js и TypeScript.

## Что умеет

- Отвечает на команду `/start`.
- Повторяет присланное текстовое сообщение (эхо).
- Выводит в консоль ошибки, возникшие при обработке обновлений.

## Запуск

Понадобятся Node.js 20 или новее и токен бота от [@BotFather](https://t.me/BotFather).

```bash
git clone https://github.com/yhakku/GrammyJSBotPro.git
cd GrammyJSBotPro
npm install
cp .env.example .env
```

Впиши токен в `.env`:

```
BOT_TOKEN=токен_от_BotFather
```

Режим разработки (перезапуск при изменении кода):

```bash
npm run dev
```

Сборка и запуск собранной версии:

```bash
npm run build
npm run start:prod
```

## Планы

- [ ] Подключить MongoDB
- [ ] Добавить регистрацию пользователей
- [ ] Сделать интерактивное меню
- [ ] Настроить Docker Compose для деплоя
