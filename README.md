# VV — The Experience

Готовая статическая версия сайта VV (работающая опубликованная версия 1).
Нет внешних API, обязательного npm build или ключей.

## Vercel
1. Распакуйте архив.
2. Загрузите содержимое корня в собственный GitHub-репозиторий; папка public должна сохраниться.
3. Импортируйте репозиторий на https://vercel.com/new.
4. Framework Preset: Other. Output Directory: public. Build Command: пусто.
5. Нажмите Deploy и проверьте адрес vercel.app.

Или на компьютере с Node.js:
    npm install -g vercel
    vercel --prod

Запускайте команды в каталоге с vercel.json.

## Домен
Сначала проверьте deployment на vercel.app, потом добавьте thegrapht.org в Settings > Domains, используйте именно те DNS-записи, которые покажет Vercel. Не удаляйте существующие MX и почтовые TXT-записи. Не отключайте прежний сайт до проверки новой версии.
