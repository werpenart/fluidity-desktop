    /* ------------------------------------------------------------------ */
    /* Утилиты                                                             */
    /* ------------------------------------------------------------------ */

    var I18N = {
        ru: { oc: 'Обложка в онлайне', oc_descr: 'Что показывать наверху страницы онлайна', oc_cover: 'Кадр с логотипом', oc_full: 'Постер на всю ширину', oc_trailer: 'Трейлер', demo_prof: 'Тест: профили в меню', demo_prof_descr: 'Показывает 8 тестовых профилей в боковом меню, чтобы посмотреть ряд без плагина профилей', demo_prof_add: 'Тут плагин профилей откроет добавление профиля', profiles: 'Профили', profile_add: 'Добавить', hero: 'Слайдер на главной', hero_descr: 'Выключите, чтобы вернуть ряд Lampa «Сейчас смотрят»', all: 'Все', fav_empty_t: 'Ваше избранное', fav_empty_d: 'Добавляйте фильмы и сериалы в избранное, чтобы быстро находить их здесь.', fav_update: 'Обновить', ep_n: 'Серия {n}', interested: 'Вы интересовались', o_eps: 'Эпизоды', next_ep: 'Далее', o_season: 'Сезон', tap: 'Тап по карточке', tap_descr: 'Фильмы и сериалы на главной, в поиске и подборках', tap_watch: 'Как «Смотреть»', tap_card: 'Страница фильма Lampa', s_home: 'Главная', s_online: 'Онлайн', s_tests: 'Для тестов', watch_act: 'Кнопка «Смотреть»', watch_act_descr: 'Что открывается по нажатию на главной', w_online: 'Онлайн', w_torrents: 'Торренты', movie: 'Фильм', series: 'Сериал', watch: 'Смотреть', more: 'Ещё', edit_menu: 'Редактировать меню', reset: 'Сбросить', done: 'Готово', notifications: 'Уведомления', search_placeholder: 'Фильмы, сериалы, люди', profile_name: 'Имя в меню', profile_name_descr: 'Отображается в шапке бокового меню', quality: 'Качество на постерах', quality_descr: 'Alloha, затем торренты (JacRed)', feed_movie: 'Вышел в качестве', feed_series: 'Новый сериал в качестве', feed_episode: 'Новая серия', feed_episodes: 'Новые серии', feed_many: 'Новых уведомлений', feed_empty: 'Пока ничего нового', feed_continue: 'Продолжить', role_actor: 'Актёр', role_actress: 'Актриса', role_director: 'Режиссёр', role_producer: 'Продюсер', role_writer: 'Сценарист', less: 'Свернуть', o_reversed: 'Обратный', o_original: 'Прямой', o_seen: 'Просмотрено', o_budget: 'Бюджет', o_revenue: 'Сборы', o_cast: 'В ролях', o_related: 'Похожие фильмы', o_related_tv: 'Похожие сериалы', o_details: 'Подробнее', o_continue: 'Продолжить', fav_added: 'Добавлено в закладки', tl: 'Язык трейлера', tl_descr: 'На каком языке искать трейлер в онлайне. Если на нём нет — английский', tl_auto: 'Как в интерфейсе', rates: 'Рейтинги в онлайне', rates_descr: 'Какие показывать, не больше 4', rates_max: 'Не больше 4 рейтингов', rate_rtu: 'Rotten Tomatoes (зрители)', rate_kp: 'Кинопоиск', fav_removed: 'Удалено из закладок', o_left: 'осталось {n}', o_h: ' ч', o_director: 'Режиссёр', o_creator: 'Создатели', o_grid: 'Сетка', o_list: 'Список', o_voice: 'Озвучка', o_source: 'Источник', o_min: ' мин', o_episodes: 'Эпизодов: {n}', o_watched: 'Просмотрено {a} из {b} • осталось {c}', kino: 'Ключ Kino API', kino_descr: 'Необязательно. Рейтинги Кинопоиска и аниме (Shikimori, MyAnimeList), описания и кадры серий, пропуск заставок. Ключ: kinoapi.lampac.dev', kino_wait: 'Проверяем ключ…', kino_ok: 'Ключ работает', kino_bad: 'Ключ не подошёл', o_trailer_btn: 'Смотреть трейлер', tr_sound: 'Включить звук', o_pick: 'Точного совпадения нет. Возможно, вы искали', back: 'Назад', trailer: 'Трейлер' },
        uk: { oc: 'Обкладинка в онлайні', oc_descr: 'Що показувати вгорі сторінки онлайну', oc_cover: 'Кадр з логотипом', oc_full: 'Постер на всю ширину', oc_trailer: 'Трейлер', demo_prof: 'Тест: профілі в меню', demo_prof_descr: 'Показує 8 тестових профілів у бічному меню, щоб подивитися ряд без плагіна профілів', demo_prof_add: 'Тут плагін профілів відкриє додавання профілю', profiles: 'Профілі', profile_add: 'Додати', hero: 'Слайдер на головній', hero_descr: 'Вимкніть, щоб повернути ряд Lampa «Зараз дивляться»', all: 'Усі', fav_empty_t: 'Ваше обране', fav_empty_d: 'Додавайте фільми й серіали в обране, щоб швидко знаходити їх тут.', fav_update: 'Оновити', ep_n: 'Серія {n}', interested: 'Ви цікавились', o_eps: 'Епізоди', next_ep: 'Далі', o_season: 'Сезон', tap: 'Тап по картці', tap_descr: 'Фільми й серіали на головній, у пошуку та добірках', tap_watch: 'Як «Дивитися»', tap_card: 'Сторінка фільму Lampa', s_home: 'Головна', s_online: 'Онлайн', s_tests: 'Для тестів', watch_act: 'Кнопка «Дивитися»', watch_act_descr: 'Що відкривається після натискання на головній', w_online: 'Онлайн', w_torrents: 'Торренти', movie: 'Фільм', series: 'Серіал', watch: 'Дивитися', more: 'Ще', edit_menu: 'Редагувати меню', reset: 'Скинути', done: 'Готово', notifications: 'Сповіщення', search_placeholder: 'Фільми, серіали, люди', profile_name: "Ім'я в меню", profile_name_descr: 'Відображається у шапці бічного меню', quality: 'Якість на постерах', quality_descr: 'Alloha, потім торренти (JacRed)', feed_movie: 'Вийшов у якості', feed_series: 'Новий серіал у якості', feed_episode: 'Нова серія', feed_episodes: 'Нові серії', feed_many: 'Нових сповіщень', feed_empty: 'Поки нічого нового', feed_continue: 'Продовжити', role_actor: 'Актор', role_actress: 'Акторка', role_director: 'Режисер', role_producer: 'Продюсер', role_writer: 'Сценарист', less: 'Згорнути', o_reversed: 'Зворотний', o_original: 'Прямий', o_seen: 'Переглянуто', o_budget: 'Бюджет', o_revenue: 'Збори', o_cast: 'У ролях', o_related: 'Схожі фільми', o_related_tv: 'Схожі серіали', o_details: 'Детальніше', o_continue: 'Продовжити', fav_added: 'Додано до закладок', tl: 'Мова трейлера', tl_descr: 'Якою мовою шукати трейлер в онлайні. Якщо немає — англійською', tl_auto: 'Як в інтерфейсі', rates: 'Рейтинги в онлайні', rates_descr: 'Які показувати, не більше 4', rates_max: 'Не більше 4 рейтингів', rate_rtu: 'Rotten Tomatoes (глядачі)', rate_kp: 'Кінопошук', fav_removed: 'Видалено із закладок', o_left: 'лишилось {n}', o_h: ' год', o_director: 'Режисер', o_creator: 'Автори', o_grid: 'Сітка', o_list: 'Список', o_voice: 'Озвучення', o_source: 'Джерело', o_min: ' хв', o_episodes: 'Епізодів: {n}', o_watched: 'Переглянуто {a} з {b} • лишилось {c}', kino: 'Ключ Kino API', kino_descr: 'Необовʼязково. Рейтинги Кінопошуку та аніме (Shikimori, MyAnimeList), описи й кадри серій, пропуск заставок. Ключ: kinoapi.lampac.dev', kino_wait: 'Перевіряємо ключ…', kino_ok: 'Ключ працює', kino_bad: 'Ключ не підійшов', o_trailer_btn: 'Дивитися трейлер', tr_sound: 'Увімкнути звук', o_pick: 'Точного збігу немає. Можливо, ви шукали', back: 'Назад', trailer: 'Трейлер' },
        en: { oc: 'Online page cover', oc_descr: 'What to show at the top of the online page', oc_cover: 'Cover', oc_full: 'Full cover', oc_trailer: 'Trailer', demo_prof: 'Test: profiles in the menu', demo_prof_descr: 'Shows 8 test profiles in the side menu so you can see the row without a profiles plugin', demo_prof_add: 'A profiles plugin would open “add profile” here', profiles: 'Profiles', profile_add: 'Add', hero: 'Slider on Home', hero_descr: 'Turn off to bring back Lampa\'s Now watching row', all: 'All', fav_empty_t: 'Your favorites', fav_empty_d: 'Add movies and TV shows you like to favorites to quickly find them in this section.', fav_update: 'Update', ep_n: 'Episode {n}', interested: 'You checked out', o_eps: 'Episodes', next_ep: 'Next', o_season: 'Season', tap: 'Card tap', tap_descr: 'Movies and series on Home, in Search and lists', tap_watch: 'Same as Watch', tap_card: 'Lampa movie page', s_home: 'Home', s_online: 'Online', s_tests: 'For testing', watch_act: 'Watch button', watch_act_descr: 'What opens when you tap Watch on the home screen', w_online: 'Online', w_torrents: 'Torrents', movie: 'Movie', series: 'Series', watch: 'Watch', more: 'More', edit_menu: 'Edit Menu', reset: 'Reset', done: 'Done', notifications: 'Notifications', search_placeholder: 'Movies, series, people', profile_name: 'Menu name', profile_name_descr: 'Shown at the top of the side menu', quality: 'Quality on posters', quality_descr: 'Alloha, then torrents (JacRed)', feed_movie: 'Out in', feed_series: 'New series in', feed_episode: 'New episode', feed_episodes: 'New episodes', feed_many: 'New notifications', feed_empty: 'Nothing new yet', feed_continue: 'Continue', role_actor: 'Actor', role_actress: 'Actress', role_director: 'Director', role_producer: 'Producer', role_writer: 'Writer', less: 'Less', o_reversed: 'Reversed', o_original: 'Original', o_seen: 'Watched', o_budget: 'Budget', o_revenue: 'Box office', o_cast: 'Cast', o_related: 'Related Movies', o_related_tv: 'Related Shows', o_details: 'Details', o_continue: 'Continue', fav_added: 'Added to Favorites', tl: 'Trailer language', tl_descr: 'Which language to look for the trailer in. Falls back to English', tl_auto: 'Same as interface', rates: 'Ratings on the online page', rates_descr: 'Which to show, up to 4', rates_max: 'Up to 4 ratings', rate_rtu: 'Rotten Tomatoes (audience)', rate_kp: 'Kinopoisk', fav_removed: 'Removed from Favorites', o_left: '{n} left', o_h: 'h', o_director: 'Director', o_creator: 'Created by', o_grid: 'Grid', o_list: 'List', o_voice: 'Voice-over', o_source: 'Source', o_min: 'm', o_episodes: 'Episodes: {n}', o_watched: 'Watched {a} of {b} • {c} left', kino: 'Kino API key', kino_descr: 'Optional. Kinopoisk and anime ratings (Shikimori, MyAnimeList), episode descriptions and stills, intro skipping. Key: kinoapi.lampac.dev', kino_wait: 'Checking the key…', kino_ok: 'The key works', kino_bad: 'The key was rejected', o_trailer_btn: 'Watch trailer', tr_sound: 'Turn on sound', o_pick: 'No exact match. Did you mean', back: 'Back', trailer: 'Trailer' }
    };

    function lang() {
        var l = Lampa.Storage.get('language', 'ru');
        return I18N[l] ? l : (l === 'be' ? 'ru' : 'en');
    }

    function t(key) {
        return I18N[lang()][key] || I18N.en[key] || I18N.ru[key] || key;
    }

    function icon(name) {
        return ICONS[name] || '';
    }

    // Компонент открытой главной Lampa (строки items, active, scroll) или null
    function mainComp() {
        var a = Lampa.Activity.active();
        if (!a || a.component !== 'main' || !a.activity) return null;
        return a.activity.component || null;
    }

    function esc(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function translateObj(str) {
        if (str && typeof str === 'object') {
            var code = Lampa.Storage.get('language', 'ru');
            if (str[code]) return str[code];
            if (str.ru) return str.ru;
            for (var k in str) return str[k];
        }
        return str || '';
    }

    function tmdbImg(path, size) {
        if (!path) return '';
        if (/^https?:/.test(path)) return path;
        try {
            return Lampa.Api.sources.tmdb.img(path, size || 'w500');
        } catch (e) {
            return Lampa.TMDB.image('t/p/' + (size || 'w500') + path);
        }
    }

    // Прогресс серии по шкале Lampa. watchedEpisode, а не свой хеш: Lampa находит прогресс
    // и по привязке к карточке, если название с тех пор поменялось
    function epView(card, s, e) {
        try {
            var v = Lampa.Timeline.watchedEpisode(card, s, e, true);
            return v && (v.percent > 0 || v.time > 0) ? v : null;
        } catch (x) { return null; }
    }
    function epDone(v) {
        if (!v) return false;
        var pct = v.duration > 0 && v.time > 0 ? Math.max(v.percent || 0, v.time / v.duration * 100) : (v.percent || 0);
        return pct > 0 && pct >= doneAt(v.duration > 0 ? v.duration / 60 : 0);
    }

    // Где остановились: серия, которую смотрели последней (по времени просмотра в Lampa,
    // а если времени нет — самая поздняя по номеру). Одно правило для карточки
    // «Продолжить просмотр» и уведомлений. seasons — [{n, c}] из TMDB, если есть
    function stoppedAt(card, seasons) {
        if (!(card && (card.original_name || card.original_title))) return null;
        var list = seasons && seasons.length ? seasons : null;
        var maxS = list ? list[list.length - 1].n : Math.min(card.number_of_seasons || 15, 40);
        var best = null;
        for (var s = 1; s <= maxS; s++) {
            var cnt = 40;
            if (list) { cnt = 0; list.forEach(function (x) { if (x.n === s) cnt = x.c; }); }
            for (var e = 1; e <= cnt; e++) {
                var v = epView(card, s, e);
                if (!v) continue;
                var u = v.updated || 0;
                if (!best || u > best.u || (u === best.u && (s > best.s || (s === best.s && e > best.e)))) best = { s: s, e: e, v: v, u: u };
            }
        }
        return best;
    }

    // Что смотреть дальше: недосмотренная серия — она же, досмотренная до титров — следующая
    function resumeAt(card, seasons) {
        var b = stoppedAt(card, seasons);
        if (!b) return null;
        var pct = b.v.duration > 0 && b.v.time > 0 ? b.v.time / b.v.duration * 100 : (b.v.percent || 0);
        if (!epDone(b.v)) return { season: b.s, episode: b.e, percent: pct, done: false };
        var cnt = 0;
        (seasons || []).forEach(function (x) { if (x.n === b.s) cnt = x.c; });
        if (cnt && b.e >= cnt) {
            var nextS = 0;
            (seasons || []).forEach(function (x) { if (!nextS && x.n > b.s) nextS = x.n; });
            if (nextS) return { season: nextS, episode: 1, percent: 0, done: false, from: b };
            return { season: b.s, episode: b.e, percent: 100, done: true, from: b };
        }
        return { season: b.s, episode: b.e + 1, percent: 0, done: false, from: b };
    }

    function isSeries(card) {
        return !!(card && (card.original_name || card.first_air_date || card.number_of_seasons || card.media_type === 'tv'));
    }

    function isPerson(card) {
        return !!(card && (card.profile_path !== undefined || card.known_for_department) && !card.poster_path);
    }

    function cardYear(card) {
        var d = card.release_date || card.first_air_date || card.release_year || '';
        return (d + '').slice(0, 4);
    }

    function cardGenre(card) {
        try {
            if (card.genres && card.genres.length) return card.genres[0].name || '';
            if (card.genre_ids && card.genre_ids.length) {
                var names = Lampa.Api.sources.tmdb.getGenresNameFromIds(isSeries(card) ? 'tv' : 'movie', card.genre_ids);
                return names[0] || '';
            }
        } catch (e) { }
        return '';
    }

    // Жанры Trakt приходят английскими ключами без перевода — свой словарь на три языка
    var TRAKT_GENRES = {"action": {"ru": "Боевик", "uk": "Бойовик", "en": "Action"}, "adventure": {"ru": "Приключения", "uk": "Пригоди", "en": "Adventure"}, "animation": {"ru": "Мультфильм", "uk": "Мультфільм", "en": "Animation"}, "anime": {"ru": "Аниме", "uk": "Аніме", "en": "Anime"}, "biography": {"ru": "Биография", "uk": "Біографія", "en": "Biography"}, "children": {"ru": "Детский", "uk": "Дитячий", "en": "Children"}, "comedy": {"ru": "Комедия", "uk": "Комедія", "en": "Comedy"}, "crime": {"ru": "Криминал", "uk": "Кримінал", "en": "Crime"}, "documentary": {"ru": "Документальный", "uk": "Документальний", "en": "Documentary"}, "donghua": {"ru": "Дунхуа", "uk": "Дунхуа", "en": "Donghua"}, "drama": {"ru": "Драма", "uk": "Драма", "en": "Drama"}, "family": {"ru": "Семейный", "uk": "Сімейний", "en": "Family"}, "fantasy": {"ru": "Фэнтези", "uk": "Фентезі", "en": "Fantasy"}, "game-show": {"ru": "Игровое шоу", "uk": "Ігрове шоу", "en": "Game Show"}, "history": {"ru": "История", "uk": "Історія", "en": "History"}, "holiday": {"ru": "Праздничный", "uk": "Святковий", "en": "Holiday"}, "home-and-garden": {"ru": "Дом и сад", "uk": "Дім і сад", "en": "Home & Garden"}, "horror": {"ru": "Ужасы", "uk": "Жахи", "en": "Horror"}, "mini-series": {"ru": "Мини-сериал", "uk": "Мінісеріал", "en": "Mini-Series"}, "music": {"ru": "Музыка", "uk": "Музика", "en": "Music"}, "musical": {"ru": "Мюзикл", "uk": "Мюзикл", "en": "Musical"}, "mystery": {"ru": "Детектив", "uk": "Детектив", "en": "Mystery"}, "news": {"ru": "Новости", "uk": "Новини", "en": "News"}, "reality": {"ru": "Реалити-шоу", "uk": "Реаліті-шоу", "en": "Reality"}, "romance": {"ru": "Мелодрама", "uk": "Мелодрама", "en": "Romance"}, "science-fiction": {"ru": "Фантастика", "uk": "Фантастика", "en": "Science Fiction"}, "short": {"ru": "Короткометражный", "uk": "Короткометражний", "en": "Short"}, "soap": {"ru": "Мыльная опера", "uk": "Мильна опера", "en": "Soap"}, "special-interest": {"ru": "Познавательный", "uk": "Пізнавальний", "en": "Special Interest"}, "sporting-event": {"ru": "Спорт", "uk": "Спорт", "en": "Sporting Event"}, "superhero": {"ru": "Супергерои", "uk": "Супергерої", "en": "Superhero"}, "suspense": {"ru": "Саспенс", "uk": "Саспенс", "en": "Suspense"}, "talk-show": {"ru": "Ток-шоу", "uk": "Ток-шоу", "en": "Talk Show"}, "thriller": {"ru": "Триллер", "uk": "Трилер", "en": "Thriller"}, "war": {"ru": "Военный", "uk": "Воєнний", "en": "War"}, "western": {"ru": "Вестерн", "uk": "Вестерн", "en": "Western"}};
    var traktGenreCache = {};

    // Первый жанр из Trakt, если у TMDB жанра нет
    function traktGenre(card, cb) {
        var tv = isSeries(card), key = (tv ? 'tv' : 'movie') + card.id;
        if (traktGenreCache[key] !== undefined) return cb(traktGenreCache[key]);
        var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': Ratings.TRAKT };
        $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + card.id + '?type=' + (tv ? 'show' : 'movie') + '&extended=full', headers: hdr, dataType: 'json', timeout: 10000 })
            .done(function (res) {
                var item = res && res[0] && (res[0].show || res[0].movie);
                var slug = ((item && item.genres) || []).filter(function (g) { return g && g !== 'none'; })[0] || '';
                var lang = (Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
                var row = TRAKT_GENRES[slug];
                var name = row ? (row[lang] || row.en) : slug.replace(/-/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); });
                traktGenreCache[key] = name;
                cb(name);
            })
            .fail(function () { cb(''); });
    }

    function hms(sec) {
        sec = Math.max(0, Math.round(sec || 0));
        var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
        return [h, m, s].map(function (n) { return (n < 10 ? '0' : '') + n; }).join(':');
    }

    function cardVote(card) {
        var v = parseFloat(card.vote_average || 0);
        return v > 0 ? (v >= 10 ? '10' : v.toFixed(1)) : '';
    }

    // Только понятные метки: 4K / FHD / HD / SD / CamRip (WEB-DL, BDRip и т.п. не показываем)
    function normQuality(q) {
        q = typeof q === 'string' ? q : '';
        if (!q) return '';
        if (/\b(cam|camrip|ts|telesync|tc|hdcam|hdts)\b/i.test(q)) return 'CamRip';
        if (/2160|4k|uhd/i.test(q)) return '4K';
        if (/1080|fhd|full\s*hd/i.test(q)) return 'FHD';
        if (/720|\bhd\b/i.test(q)) return 'HD';
        if (/480|576|\bsd\b/i.test(q)) return 'SD';
        return '';
    }

    function cardQuality(card) {
        return normQuality(card.release_quality || card.quality || '');
    }

    // Данные серий из TMDB (дата, рейтинг, длительность) по id сериала — их грузит страница онлайна,
    // плейлист плеера берёт отсюда
    var EPI = {};
    // Просмотрено ли серия — как решила страница онлайна (id сериала → «сезон:серия»)
    var SEEN = {};

    function badge(text, cls) {
        return '<div class="mobui-badge' + (cls ? ' ' + cls : '') + '">' + esc(text) + '</div>';
    }

    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    // 63 → «01:03:00»: часы явно, чтобы час не читался как минута
    function fmtClock(mins) {
        return pad2(Math.floor(mins / 60)) + ':' + pad2(mins % 60) + ':00';
    }

    // 53 → «53 мин», 63 → «1 ч 3 мин»
    function fmtDur(mins) {
        var h = Math.floor(mins / 60), m = mins % 60;
        if (!h) return m + t('o_min');
        return h + t('o_h') + (m ? ' ' + m + t('o_min') : '');
    }

    // «2025-01-09» → «9 января 2025» / «January 9, 2025»
    function fmtDate(iso) {
        try {
            var lang = Lampa.Storage.get('language', 'ru');
            var loc = lang === 'uk' ? 'uk-UA' : lang === 'en' ? 'en-US' : 'ru-RU';
            return new Date(iso + 'T00:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' }).replace(/\s*г\.?$/, '');
        } catch (e) { return iso; }
    }

    // «Phantom ~ 2160p», «ZetflixDB - 1080p» → имя и бейдж качества
    // Что на самом деле прокручивается: в зависимости от версии Lampa и режима это .scroll или .scroll__content
    function scrollerOf(el) {
        var n = el && el.parentElement;
        while (n && n !== document.body) {
            var oy = getComputedStyle(n).overflowY;
            if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) return n;
            n = n.parentElement;
        }
        var c = el && el.closest && (el.closest('.scroll') || el.closest('.scroll__content'));
        return c || null;
    }

    function srcParse(title, key) {
        // Теги иногда приходят экранированными («Pid&lt;s&gt;T&lt;/s&gt;or») — сначала раскодируем
        var raw = String(title || '').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"').replace(/&#0?39;/g, "'").replace(/&amp;/gi, '&');
        // Lampac пишет некоторые названия с тегами: «Pid<s>T</s>or»
        title = raw.replace(/<\/?(s|b|i|u|em|strong|small)\b[^>]*>/gi, '').replace(/<[^>]*(>|$)/g, ' ').replace(/\s+/g, ' ').trim();
        var m = title.match(/^(.*?)\s*[~\-–—|•]?\s*(\d{3,4})p?\s*$/i);
        var name = m ? m[1].replace(/\s*[~\-–—|•]\s*$/, '').trim() : title;
        var q = '';
        if (m) { var n = parseInt(m[2], 10); q = n >= 2160 ? '4K' : n >= 1080 ? 'FHD' : n >= 720 ? 'HD' : 'SD'; }
        // Форки (Z01 и др.) иногда кладут имя только в картинку-иконку или отдают одно качество —
        // берём имя из alt/title тегов, иначе из ключа источника
        // Имя без единой буквы или цифры (пробелы нулевой ширины, значки) — считаем, что имени нет
        if (!/[0-9A-Za-zА-Яа-яЁёІіЇїЄєҐґ]/.test(name)) name = '';
        if (!name) {
            var a = raw.match(/\b(?:alt|title)\s*=\s*["']([^"']+)["']/i);
            name = a ? a[1].trim() : '';
        }
        if (!name && key) name = String(key).replace(/^vip_/, '').replace(/[_-]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
        return { name: name, q: q };
    }

    // «Дубляж [Rus, WinMedia, 4K, SDR]» → «Дубляж (WinMedia)»: из скобок убираем язык и техданные
    // Когда считать досмотренным: запас на титры зависит от длительности
    // (30 мин — 7, 60 — 9, 90 — 10, 120 — 12, 150 — 14, от 165 — 15 мин).
    // Выходит 77% у получасовой серии, 85% у часовой, 90% у двухчасового фильма.
    // Длительность неизвестна — 90%
    var CREDITS = [[30, 7], [60, 9], [90, 10], [100, 11], [120, 12], [135, 13], [150, 14], [165, 15]];
    function doneAt(mins) {
        mins = +mins || 0;
        if (mins <= 0) return 90;
        var r;
        if (mins <= 30) r = mins * 7 / 30;
        else if (mins >= 165) r = 15;
        else for (var i = 1; i < CREDITS.length; i++) {
            var a = CREDITS[i - 1], b = CREDITS[i];
            if (mins <= b[0]) { r = a[1] + (b[1] - a[1]) * (mins - a[0]) / (b[0] - a[0]); break; }
        }
        return 100 * (mins - r) / mins;
    }

    // Название серии-заглушка: «151 серия», «Серия 151», «Episode 151», «Епізод 151»
    function genericEpTitle(t) {
        return /^\s*(?:\d+\s*(?:-?я\s*)?(?:серия|серія|эпизод|епізод|episode|ep\.?)|(?:серия|серія|эпизод|епізод|episode|ep\.?)\s*\d+)\s*$/i.test(String(t || ''));
    }

    // Просмотрено ли: Lampac ставит свою отметку «просмотрено» уже при запуске серии,
    // поэтому решаем только по шкале Lampa и длительности (doneAt).
    // Ручную отметку «Отметить» превращаем в 100% на шкале — см. MarkSeen
    function epState(el) {
        var line = el.find('.online-prestige__timeline .time-line').first();
        var bar = line.children('div').first();
        var pct = bar.length ? parseFloat(bar[0].style.width) || 0 : 0;
        var mins = 0;
        try {
            var v = line.attr('data-hash') ? Lampa.Timeline.view(line.attr('data-hash')) : null;
            if (v && v.duration > 0) mins = v.duration / 60;
        } catch (e) { }
        if (!mins) {
            var tm = String(el.find('.online-prestige__time').text() || '').trim().split(':').map(function (x) { return parseInt(x, 10) || 0; });
            if (tm.length >= 2) mins = tm[0] * 60 + tm[1];
        }
        return { pct: pct, seen: pct > 0 && pct >= doneAt(mins) };
    }

    function voiceName(title) {
        title = String(title || '').trim();
        var m = title.match(/^(.*?)\s*\[(.*)\]\s*$/);
        if (!m) return title;
        var tech = /^(rus?|ru|ukr?|ua|eng?|en|uk|org|orig|4k|uhd|fhd|hd|sd|sdr|hdr\d*\+?|dv|dolby\s*vision|hevc|avc|h\.?26[45]|x26[45]|\d{3,4}p?|web-?dl|webrip|bdrip|bluray|remux|\d+(\.\d+)?\s*(gb|mb))$/i;
        var rest = m[2].split(/\s*,\s*/).filter(function (x) { return x && !tech.test(x); });
        return (m[1] || title) + (rest.length ? ' (' + rest.join(', ') + ')' : '');
    }

    function rating(vote, big) {
        if (!vote) return '';
        return '<div class="mobui-rating' + (big ? ' mobui-rating--big' : '') + '">' + icon(big ? 'star-16' : 'star-12') + '<span>' + esc(vote) + '</span></div>';
    }

    function metaLine(parts) {
        parts = parts.filter(Boolean);
        return parts.map(function (p) { return '<span>' + esc(p) + '</span>'; }).join('<i class="mobui-sep"></i>');
    }

    function openCard(card, force) {
        Lampa.Activity.push({
            mobui_card: !!force,
            url: '',
            component: 'full',
            id: card.id,
            method: isSeries(card) ? 'tv' : 'movie',
            card: card,
            source: card.source || Lampa.Storage.field('source')
        });
    }

    // «Смотреть»: сразу онлайн-просмотр Lampac (как кнопка «Онлайн» на странице фильма),
    // если онлайн-плагина нет — открываем страницу фильма
    // Кнопки карточки фильма Lampa без самой карточки. Плагины (Lampac, UAFresh и др.) добавляют свои
    // кнопки по событию «full: complite» в разметку страницы фильма. Отдаём им невидимую заготовку
    // с теми же контейнерами — они вставляют туда кнопки с рабочими обработчиками, и мы нажимаем нужную.
    // Список вариантов для настроек запоминаем с настоящих карточек, которые открывает человек
    var CardActions = {
        KEY: 'mobui_watch_opts',
        values: null,
        keyOf: function (b) {
            var cls = b.attr('class') || '';
            var label = $.trim(b.find('span').first().text() || b.text());
            if (/lampac--button/.test(cls)) return 'online';
            if (/view--torrent/.test(cls)) return 'torrents';
            if (/view--trailer/.test(cls)) return 'trailers';
            if (/uakino|ua\s*-?\s*fresh/i.test(cls + ' ' + label)) return 'uafresh';
            return label ? 'btn:' + label.toLowerCase() : '';
        },
        buttons: function (root) {
            var self = this, out = [], seen = {};
            root.find('.full-start__button').not('.cbx-btn').each(function () {
                var b = $(this);
                var k = self.keyOf(b);
                if (!k || seen[k] || /button--(play|reaction|book|options|subscribe)/.test(b.attr('class') || '')) return;
                seen[k] = 1;
                out.push({ key: k, label: $.trim(b.find('span').first().text() || b.text()), el: b });
            });
            return out;
        },
        // запомнить варианты с открытой карточки (для списка в настройках)
        remember: function (root) {
            var list = this.buttons(root);
            if (!list.length) return;
            var saved = Lampa.Storage.get(this.KEY, '{}') || {};
            if (typeof saved === 'string') { try { saved = JSON.parse(saved); } catch (e) { saved = {}; } }
            var changed = false;
            list.forEach(function (b) { if (b.label && saved[b.key] !== b.label) { saved[b.key] = b.label; changed = true; } });
            if (changed) Lampa.Storage.set(this.KEY, saved);
            this.fill();
        },
        // варианты для настройки «Кнопка Смотреть»: объект общий с настройкой, дополняем на месте
        fill: function () {
            if (!this.values) return;
            var saved = Lampa.Storage.get(this.KEY, '{}') || {};
            if (typeof saved === 'string') { try { saved = JSON.parse(saved); } catch (e) { saved = {}; } }
            for (var k in saved) if (!this.values[k] && k !== 'trailers') this.values[k] = saved[k];
        },
        collect: function (card) {
            var root = $('<div class="mobui-ghost-card" style="display:none">' +
                '<div class="full-start-new__buttons full-start__buttons"></div>' +
                '<div class="buttons--container"><div class="full-start__button selector view--torrent"><span>' + esc(Lampa.Lang.translate('title_torrents')) + '</span></div></div>' +
            '</div>');
            var ctrl = Lampa.Controller.enabled && Lampa.Controller.enabled();
            try {
                Lampa.Listener.send('full', {
                    type: 'complite',
                    mobui_ghost: true,
                    data: { movie: card },
                    object: { card: card, method: isSeries(card) ? 'tv' : 'movie', activity: { render: function () { return root; } } }
                });
            } catch (e) { }
            // плагины не должны перехватывать управление пустой заготовкой
            try { if (ctrl && Lampa.Controller.enabled().name !== ctrl.name) Lampa.Controller.toggle(ctrl.name); } catch (e) { }
            return this.buttons(root);
        },
        run: function (card, key) {
            var list = this.collect(card);
            var hit = null;
            list.forEach(function (b) { if (!hit && b.key === key) hit = b; });
            if (!hit) return false;
            if (key === 'torrents') {
                Lampa.Activity.push({
                    url: '',
                    title: Lampa.Lang.translate('title_torrents'),
                    component: 'torrents',
                    search: card.original_title || card.title,
                    search_one: card.title,
                    search_two: card.original_title,
                    movie: card,
                    page: 1
                });
                return true;
            }
            hit.el.trigger('hover:enter');
            return true;
        },
        init: function () {
            var self = this;
            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || e.mobui_ghost) return;
                // кнопки плагинов появляются в тот же момент или чуть позже
                setTimeout(function () { try { self.remember($(e.object.activity.render())); } catch (x) { } }, 600);
            });
        }
    };

    // Тап по карточке фильма/сериала: вместо промежуточной страницы Lampa — то же, что «Смотреть».
    // Перехватываем открытие страницы фильма (component: 'full') в одном месте — так работает для
    // карточек на главной, в поиске, в «Похожих», в списках Lampa и у других плагинов
    var TapWatch = {
        on: function () { return Lampa.Storage.get('mobui_tap', 'watch') !== 'card'; },
        init: function () {
            var self = this;
            var push = Lampa.Activity.push;
            Lampa.Activity.push = function (obj) {
                try {
                    if (obj && obj.component === 'full' && !obj.mobui_card && self.on()) {
                        var card = obj.card;
                        if (card && card.id && (card.title || card.name || card.original_title || card.original_name)) {
                            if (!card.source && obj.source) card.source = obj.source;
                            watchOnline(card);
                            return;
                        }
                    }
                } catch (e) { }
                return push.apply(this, arguments);
            };
        }
    };

    // Онлайн Lampac: имя компонента сервер может поменять в настройках, поэтому ищем не по имени,
    // а по самому коду — видео-плагин, у компонента которого есть changeBalanser (онлайн Lampac и
    // форки на его коде). Первым — 'lampac', если он есть
    var onlineCache = { n: -1, list: [] };
    function onlineComponents() {
        var plugins = [];
        try { plugins = (Lampa.Manifest && Lampa.Manifest.plugins) || []; } catch (e) { }
        if (onlineCache.n === plugins.length) return onlineCache.list;
        var list = [];
        var check = function (name) {
            if (!name || list.indexOf(name) >= 0 || name === 'uakino_online') return;
            try {
                var c = Lampa.Component.get(name);
                if (c && /changeBalanser/.test(String(c))) list.push(name);
            } catch (e) { }
        };
        check('lampac');
        plugins.forEach(function (p) { if (p && p.type === 'video') check(p.component); });
        onlineCache = { n: plugins.length, list: list };
        return list;
    }
    // MODSs и подобные форки рисуют серии классами online_modss__* / online-modss-watched вместо
    // online-prestige__* — дописываем элементам классы Lampac, свои у них остаются
    function aliasPrestige(root) {
        $(root).find('[class*="online_modss"], [class*="online-modss"]').each(function () {
            if (this.mobuiAlias) return;
            this.mobuiAlias = true;
            var add = [];
            String(this.className || '').split(/\s+/).forEach(function (c) {
                var m = c.match(/^online[_-]modss(__[\w-]+|--[\w-]+)$/);
                if (m) add.push('online-prestige' + m[1]);
                m = c.match(/^online-modss-watched(__[\w-]+)?$/);
                if (m) add.push('online-prestige-watched' + (m[1] || ''));
            });
            if (add.length) this.classList.add.apply(this.classList, add);
        });
    }

    function isOnlineComponent(name) { return !!name && onlineComponents().indexOf(name) >= 0; }

    function watchOnline(card) {
        var act = Lampa.Storage.get('mobui_watch', 'online');
        var m = $.extend({}, card);
        if (!m.title) m.title = m.name || m.original_name || '';
        if (!m.original_title) m.original_title = m.original_name || m.title;
        if (act && act !== 'online' && CardActions.run(m, act)) return;
        var onlineName = onlineComponents()[0] || '';
        var hasOnline = !!onlineName;

        // Онлайна Lampac нет (другой сервер) — открываем UAFresh в нашем виде, если он подключён,
        // и только потом страницу фильма Lampa
        if (!hasOnline) {
            if (act !== 'uafresh' && CardActions.run(m, 'uafresh')) return;
            return openCard(card, true);
        }

        // «Вы интересовались» — с чистой карточки, до того как Lampa допишет в неё заглушки
        try { Continue.open(card); } catch (e) { }

        // «Постер на всю ширину»: постер без текста начинаем грузить ещё до открытия страницы
        if (coverMode() === 'full') {
            try { Art.poster(card, function (p) { var src = p || card.poster_path; if (src) (new Image()).src = tmdbImg(src, 'w780'); }); } catch (e) { }
        }

        var movie = $.extend({}, card);
        if (!movie.title) movie.title = movie.name || movie.original_name || '';
        if (!movie.original_title) movie.original_title = movie.original_name || movie.title;

        // Русский фильм или сериал при другом языке TMDB: источники Lampac — русскоязычные сайты,
        // по переводу («Beauty» вместо «Красота») они его не находят. Ищем по оригинальному названию,
        // а на экране показываем перевод
        var tl = '';
        try { tl = Lampa.Storage.field('tmdb_lang'); } catch (e) { }
        tl = String(tl || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
        var origTitle = movie.original_title || movie.original_name || '';
        if (String(movie.original_language || '').toLowerCase() === 'ru' && tl !== 'ru' && origTitle && origTitle !== movie.title) {
            movie.mobuiTitle = movie.title;
            movie.title = origTitle;
        }

        var id = Lampa.Utils.hash(isSeries(movie) ? (movie.original_name || movie.original_title) : movie.original_title);
        var all = Lampa.Storage.get('clarification_search', '{}') || {};

        Lampa.Activity.push({
            url: '',
            title: Lampa.Lang.translate('title_online'),
            component: onlineName,
            search: all[id] ? all[id] : movie.title,
            search_one: movie.title,
            search_two: movie.original_title,
            movie: movie,
            page: 1,
            clarification: all[id] ? true : false
        });
    }

    // Обычный обработчик браузера, а не jQuery: Lampa удаляет старые страницы через jQuery
    // и заодно снимает все jQuery-обработчики — кнопки шапки онлайна после смены источника
    // переставали нажиматься
    function onTap(el, fn) {
        $(el).each(function () {
            var node = this;
            node.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                fn.call(node, e);
            });
        });
    }

