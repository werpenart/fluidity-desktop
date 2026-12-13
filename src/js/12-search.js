    /* ------------------------------------------------------------------ */
    /* Поиск                                                               */
    /* ------------------------------------------------------------------ */

    var Search = {
        init: function () {
            var self = this;

            this.mixLang();

            if (window.MutationObserver) {
                new MutationObserver(function () { self.decorate(); }).observe($('.main-search')[0] || document.body, { childList: true, subtree: true });
            }
        },

        // TMDB ищет по названию только на языке запроса (и оригинальному). С украинским
        // языком TMDB «Начало» не находит «Inception» (он там «Початок»), с русским — наоборот.
        // Если запрос кириллицей, дополнительно спрашиваем TMDB на соседнем языке и подмешиваем
        // найденное; точные совпадения названия поднимаем наверх (по популярности)
        mixLang: function () {
            var src = Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
            if (!src || !src.search || src.search.mobuiMix) return;

            var norm = function (v) { return String(v || '').toLowerCase().replace(/ё/g, 'е').replace(/[^0-9a-zа-яіїєґ]+/gi, ' ').trim(); };
            var label = function (type) {
                try { return Lampa.Lang.translate(type === 'movie' ? 'menu_movies' : 'menu_tv'); } catch (e) { return type; }
            };

            // Подмешиваем найденное на соседнем языке в разделы «Фильмы» и «Сериалы»
            var merge = function (items, theirs, query) {
                ['movie', 'tv'].forEach(function (type) {
                    var add = theirs[type] || [];
                    var sec = null;
                    items.forEach(function (it) { if (it && it.type === type) sec = it; });
                    if (!add.length && !sec) return;
                    if (!sec) {
                        sec = { type: type, title: label(type), results: [], page: 1, total_pages: 1, total_results: 0 };
                        items.splice(type === 'movie' ? 0 : (items[0] && items[0].type === 'movie' ? 1 : 0), 0, sec);
                    }
                    var have = {};
                    sec.results.forEach(function (r) { have[r.id] = r; });
                    add.forEach(function (r) {
                        var alt = r.title || r.name;
                        if (have[r.id]) { have[r.id].mobuiAlt = alt; return; }
                        r.mobuiAlt = alt;
                        sec.results.push(r);
                        have[r.id] = r;
                    });
                    var exact = function (r) {
                        return [r.title, r.name, r.original_title, r.original_name, r.mobuiAlt].some(function (v) { return v && norm(v) === query; });
                    };
                    var top = [], rest = [];
                    sec.results.forEach(function (r) { (exact(r) ? top : rest).push(r); });
                    top.sort(function (x, y) { return (y.popularity || 0) - (x.popularity || 0); });
                    sec.results = top.concat(rest);
                    sec.total_results = Math.max(sec.total_results || 0, sec.results.length);
                });
                return items;
            };

            var wrap = function (orig) {
                var fn = function (params, oncomplete) {
                    params = params || {};
                    // экран поиска передаёт запрос уже закодированным для адреса
                    var query = String(params.query || '');
                    try { query = decodeURIComponent(query); } catch (e) { }
                    var page = parseInt(params.page, 10) || 1;
                    if (!/[а-яёіїєґ]/i.test(query) || page > 1 || typeof oncomplete !== 'function') return orig.apply(this, arguments);

                    // язык, на котором Lampa спрашивает TMDB (настройка «Язык TMDB»), а не язык интерфейса
                    var ui = '';
                    try { ui = Lampa.Storage.field('tmdb_lang'); } catch (e) { }
                    ui = String(ui || Lampa.Storage.get('language', 'ru') || 'ru').toLowerCase();
                    var extra = ui === 'ru' ? 'uk' : 'ru';
                    var mine = null, theirs = {}, left = 2, late = false, sent = false;
                    var send = function () {
                        if (sent || mine === null || (left > 0 && !late)) return;
                        sent = true;
                        var out = mine;
                        try { out = merge(mine.slice(), theirs, norm(query)); } catch (e) { }
                        oncomplete(out);
                    };
                    var ask = function (type) {
                        var url = Lampa.TMDB.api('search/' + type + '?query=' + encodeURIComponent(query) + '&api_key=' + Lampa.TMDB.key() + '&language=' + extra);
                        $.ajax({ url: url, dataType: 'json', timeout: 6000 })
                            .done(function (j) { theirs[type] = (j && j.results) || []; })
                            .always(function () { left--; send(); });
                    };
                    // ответ на соседнем языке задерживается — не держим поиск дольше 6 с
                    setTimeout(function () { late = true; send(); }, 6000);
                    ask('movie');
                    ask('tv');
                    orig.call(this, params, function (items) { mine = items || []; send(); });
                };
                fn.mobuiMix = true;
                return fn;
            };

            // Экран поиска берёт TMDB через discovery() (там своя ссылка на функцию поиска),
            // поэтому подменяем и её, и сам Api.sources.tmdb.search
            src.search = wrap(src.search);
            if (typeof src.discovery === 'function') {
                var disc = src.discovery;
                src.discovery = function () {
                    var d = disc.apply(this, arguments);
                    if (d && typeof d.search === 'function' && !d.search.mobuiMix) d.search = wrap(d.search);
                    return d;
                };
            }
        },

        decorate: function () {
            var root = $('.main-search');
            if (!root.length) return;

            var input = root.find('.simple-keyboard-input');

            if (input.length && !input.data('mobui')) {
                input.data('mobui', true);
                input.attr('placeholder', t('search_placeholder'));

                var wrap = $('<div class="mobui-search-field"><div class="mobui-search-field__icon">' + icon('search-20') + '</div><div class="mobui-search-field__clear">' + icon('clear') + '</div></div>');
                input.before(wrap);
                wrap.find('.mobui-search-field__icon').after(input);

                var clear = wrap.find('.mobui-search-field__clear');
                var sync = function () { wrap.toggleClass('filled', !!input.val()); };

                input.on('input keyup change', sync);
                sync();

                onTap(clear, function () {
                    var el = input[0];
                    el.value = '';
                    ['input', 'keyup', 'change'].forEach(function (type) {
                        var ev;
                        try { ev = new Event(type, { bubbles: true }); }
                        catch (err) { ev = document.createEvent('Event'); ev.initEvent(type, true, true); }
                        el.dispatchEvent(ev);
                    });
                    sync();
                    el.focus();
                });
            }

            root.find('.search-history-key').each(function () {
                var key = $(this);
                if (!key.find('.mobui-clock').length) key.children().eq(0).prepend('<span class="mobui-clock">' + icon('clock') + '</span>');
            });

            root.find('.search-source__count').each(function () {
                var c = $(this);
                c.toggleClass('mobui-empty', !c.text().trim() || c.text().trim() === '0');
            });
        }
    };

    // Ряд актёра на главной: вместо заголовка с именем — плашка из макета
    // (фото, имя, роли, шеврон). Нажатие открывает страницу актёра
    var PersonRow = {
        cache: {},

        init: function () {
            var self = this;
            Lampa.Listener.follow('line', function (e) {
                if (e.type !== 'create' || !e.data || !e.line) return;
                if (!e.data.icon_img || e.data.icon_svg) return;
                if (String(e.data.icon_img).indexOf('w90_and_h90_face') < 0) return;
                self.build(e.line, e.data);
            });
        },

        build: function (line, data) {
            var self = this;
            var html = line.html || (line.render && line.render());
            var head = $(html).find('.items-line__head').eq(0);
            if (!head.length) return;

            var photo = String(data.icon_img).replace('w90_and_h90_face', 'w185');
            var el = $(
                '<div class="mobui-person selector">' +
                    '<div class="mobui-person__photo"><img alt=""></div>' +
                    '<div class="mobui-person__body">' +
                        '<div class="mobui-person__name"></div>' +
                        '<div class="mobui-person__roles mobui-meta"></div>' +
                    '</div>' +
                    '<div class="mobui-person__go">' + icon('chevron-right') + '</div>' +
                '</div>'
            );
            el.find('.mobui-person__name').text(data.title || '');
            el.find('img').attr('src', photo).on('error', function () { this.src = data.icon_img; });

            head.addClass('mobui-person-head').empty().append(el);

            this.info(data.title, function (info) {
                if (!info) return;
                el.data('id', info.id);
                el.find('.mobui-person__roles').html(metaLine(info.roles));
            });

            onTap(el, function () {
                var id = el.data('id');
                if (!id) return;
                Lampa.Activity.push({ url: '', title: data.title, component: 'actor', id: id, source: 'tmdb' });
            });
        },

        // Роли: основная профессия (с учётом пола) и ещё до двух из работ за кадром
        info: function (name, done) {
            if (!name) return done(null);
            if (this.cache[name]) return done(this.cache[name]);

            var self = this;
            var tmdb = Lampa.Api.sources.tmdb;

            tmdb.get('search/person?query=' + encodeURIComponent(name), {}, function (json) {
                var p = (json.results || []).filter(function (r) { return r.name === name; })[0] || (json.results || [])[0];
                if (!p) return done(null);

                var role = function (dep) {
                    if (dep === 'Acting') return t(p.gender === 1 ? 'role_actress' : 'role_actor');
                    var map = { Directing: 'role_director', Production: 'role_producer', Writing: 'role_writer' };
                    return map[dep] ? t(map[dep]) : '';
                };

                tmdb.get('person/' + p.id + '/combined_credits', {}, function (cr) {
                    var count = {};
                    (cr.crew || []).forEach(function (c) { if (c.department) count[c.department] = (count[c.department] || 0) + 1; });
                    var deps = Object.keys(count).sort(function (a, b) { return count[b] - count[a]; });

                    var roles = [role(p.known_for_department || 'Acting')];
                    deps.forEach(function (d) {
                        var r = role(d);
                        if (r && roles.indexOf(r) < 0 && roles.length < 3) roles.push(r);
                    });

                    var info = { id: p.id, roles: roles.filter(Boolean) };
                    self.cache[name] = info;
                    done(info);
                }, function () {
                    var info = { id: p.id, roles: [role(p.known_for_department || 'Acting')].filter(Boolean) };
                    self.cache[name] = info;
                    done(info);
                });
            }, function () { done(null); });
        }
    };

