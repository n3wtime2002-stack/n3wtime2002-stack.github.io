# Подключение домена REG.RU + SEO/GEO + Безопасность (БайкХаб)

## 1. Привязка домена REG.RU к GitHub Pages
1. Создайте отдельный публичный репозиторий на GitHub (например `bikehub-krd`) и залейте содержимое папки `bikehub-krd/` в корень ветки `main`.
2. Добавьте в корень файл `CNAME` с одной строкой — доменом клиента (например `bikehub93.ru`).
3. В панели **REG.RU → Домены → DNS-серверы и управление зоной** добавьте записи:
   - `A` для `@`: `185.199.108.153`
   - `A` для `@`: `185.199.109.153`
   - `A` для `@`: `185.199.110.153`
   - `A` для `@`: `185.199.111.153`
   - `CNAME` для `www`: `<ваш-логин>.github.io.`
4. В настройках GitHub Pages включите **Enforce HTTPS**.
5. Замените временный URL `https://n3wtime2002-stack.github.io/pitches/bikehub-krd/` на боевой `https://<домен-клиента>/` в 4 местах:
   - `index.html` (`canonical`, `og:url`, `og:image`, `JSON-LD`)
   - `robots.txt` (`Sitemap:`)
   - `sitemap.xml` (`<loc>`)

## 2. Запуск SEO и GEO в Яндексе, Google и ИИ-поисковиках
1. **Яндекс.Вебмастер** (`webmaster.yandex.ru`): подтвердите домен → загрузите `sitemap.xml` → привяжите организацию **БайкХаб** (ID `142391344700` на Яндекс Картах).
2. **Google Search Console** (`search.google.com/search-console`): подтвердите домен → отправьте `sitemap.xml` → запросите индексацию главной.
3. **Яндекс.Метрика**: добавьте счётчик и цели на клики `t.me/BikeXab93`, `tel:+79385555752`, `tel:+79385555857`.
4. **Карточка Яндекс Карт / 2ГИС**: обязательно замените старую ссылку `velochka.ru` и старый TG в карточке Яндекс Карт на новый домен БайкХаб и `@BikeXab93` — это критический сигнал для Яндекса, Алисы и ChatGPT!

## 3. Пройденный аудит безопасности
- Статическая архитектура: нет серверной БД, нет открытых API-ключей и секретов в клиентском коде.
- Нет `innerHTML` с пользовательским вводом (все DOM-обновления через `textContent` / `setAttribute`).
- Форма заявки защищена honeypot-полем, проверкой длины/формата телефона, санитизацией (`< >`) и передаёт данные напрямую через `encodeURIComponent` в `https://t.me/BikeXab93?text=...`.
- Все внешние ссылки с `target="_blank"` защищены `rel="noopener noreferrer"`.
- Установлен `<meta name="referrer" content="strict-origin-when-cross-origin">`.
- Рекомендация при подключении Cloudflare (бесплатный тариф перед GitHub Pages): включить security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Strict-Transport-Security`), НЕ включать агрессивный JS-challenge для Googlebot/Yandex/OAI-SearchBot.
