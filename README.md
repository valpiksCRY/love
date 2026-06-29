# Love.gov

Статический сайт-заявление на брак для GitHub Pages.

## Как поменять под себя

1. В `script.js` замени `PASTE_YOUR_TELEGRAM_USERNAME` на свой Telegram username без `@`, если хочешь, чтобы он подставлялся в готовое сообщение.
2. Чтобы ответ реально отправлялся сам после подписи, создай форму на Formspree и замени `PASTE_YOUR_FORMSPREE_ENDPOINT` в `script.js` на URL вида `https://formspree.io/f/xxxxxxx`.
3. В `index.html` поменяй тексты под ваши имена.
4. Загрузи файлы в репозиторий GitHub и включи Pages: `Settings -> Pages -> Deploy from a branch -> main -> /root`.

Сайт не использует скрытый трекинг. Если Formspree не подключен, ответ сохранится в браузере, но автоматической отправки не будет.
