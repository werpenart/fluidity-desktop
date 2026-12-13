    var SelectBox = {
        // Плейлист плеера по макету «Online - Player (Playlist)»: кадр со временем и шкалой,
        // рейтинг и дата, название. Просмотрено (от 90%) — строка приглушена, вместо даты «Просмотрено»
        playlist: function (box) {
            var title = box.find('.selectbox__title').text().trim();
            if (title !== Lampa.Lang.translate('player_playlist')) return;
            var list = [];
            try { list = (Lampa.PlayerPlaylist.get && Lampa.PlayerPlaylist.get()) || []; } catch (e) { }
            if (!list.length) return;
            box.addClass('mobui-pl');

            var fetched = SelectBox.plFetched || (SelectBox.plFetched = {});
            box.find('.selectbox-item').each(function (i) {
                var item = list[i];
                if (!item) return;
                var el = $(this);
                var tl = item.timeline || {};
                try { if (tl.hash) tl = Lampa.Timeline.view(tl.hash) || tl; } catch (e) { }
                var pct = Math.max(0, Math.min(100, tl.percent || 0));
                // Текущая серия: сохранённый процент отстаёт, пока она играет — берём из самого видео
                if (item.selected) {
                    try {
                        var v = document.querySelector('.player video');
                        if (v && v.duration > 0) pct = Math.max(pct, Math.min(100, v.currentTime / v.duration * 100));
                    } catch (x) { }
                }
                var sn = parseInt(item.season, 10) || 0, en = parseInt(item.episode, 10) || 0;
                var cid = String((item.timeline && item.timeline.card) || '').replace(/^\D+_/, '');
                // Досмотренную серию Lampa часто хранит с отметкой «просмотрено», а не 90%+ —
                // берём решение страницы онлайна, если оно есть
                var known = (SEEN[cid] || {})[sn + ':' + en];
                if (known && !item.selected) pct = Math.max(pct, known.pct || 0);
                var e = ((EPI[cid] || {})[sn + ':' + en]) || {};
                var seen = pct > 0 && pct >= doneAt(tl.duration > 0 ? tl.duration / 60 : (e.run || 0)) || !!(known && known.seen && !item.selected);

                // Данных серии ещё нет (открыли плеер не с нашей страницы) — догружаем сезон из TMDB
                if (cid && sn && !e.date && !fetched[cid + ':' + sn]) {
                    fetched[cid + ':' + sn] = true;
                    try {
                        Lampa.Api.sources.tmdb.get('tv/' + cid + '/season/' + sn, {}, function (json) {
                            var map = EPI[cid] || (EPI[cid] = {});
                            (json.episodes || []).forEach(function (x) {
                                map[sn + ':' + x.episode_number] = { date: x.air_date || '', vote: x.vote_average || 0, run: x.runtime || 0 };
                            });
                            box.find('.selectbox-item').removeData('mobuiPl');
                            SelectBox.playlist(box);
                        });
                    } catch (x) { }
                }

                var secs = tl.duration > 0 ? Math.round(tl.duration) : (e.run || 0) * 60;
                var mins = Math.round(secs / 60);
                var time = mins ? (mins >= 60 ? Math.floor(mins / 60) + ':' + pad2(mins % 60) + ':00' : mins + ':00') : '';
                var stamp = [seen, Math.round(pct), e.date, e.vote, time].join('|');
                if (el.data('mobuiPl') === stamp) return;
                el.data('mobuiPl', stamp);

                el.children(':not(.mobui-pl__row)').addClass('mobui-pl__hidden');
                el.find('.mobui-pl__row').remove();
                var right = seen
                    ? '<span class="mobui-pl__seen">' + icon('eye') + '<span>' + esc(t('o_seen')) + '</span></span>'
                    : (e.date ? '<span class="mobui-pl__date">' + esc(fmtDate(e.date)) + '</span>' : '');
                el.append('<div class="mobui-pl__row">' +
                    '<div class="mobui-pl__thumb">' + (item.thumbnail ? '<img src="' + esc(item.thumbnail) + '" alt="">' : '') +
                        (time ? '<span class="mobui-badge mobui-pl__time">' + esc(time) + '</span>' : '') +
                        (pct > 0 && !seen ? '<div class="mobui-pl__bar"><div style="width:' + pct + '%"></div></div>' : '') +
                    '</div>' +
                    '<div class="mobui-pl__info">' +
                        '<div class="mobui-pl__top">' + (e.vote ? rating(e.vote.toFixed(1)) : '<span></span>') + right + '</div>' +
                        '<div class="mobui-pl__title">' + esc(item.title || '') + '</div>' +
                    '</div></div>');
                el.toggleClass('mobui-pl--seen', seen).toggleClass('mobui-pl--started', pct > 0 && !seen);
            });
        },

        init: function () {
            var self = this;
            if (!window.MutationObserver) return;
            new MutationObserver(function () {
                if (document.body.classList.contains('selectbox--open')) self.decorate();
                else self.pick = null;
            }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
        },

        decorate: function () {
            var self = this;
            var box = $('.selectbox').eq(0);

            // Пункты и замки могут дорисовываться уже после открытия
            if (box.length && !this.watch) {
                this.watch = new MutationObserver(function () {
                    if (document.body.classList.contains('selectbox--open')) self.decorate();
                });
                this.watch.observe(box[0], { childList: true, subtree: true });
            }

            // Рамка отдельным слоем поверх всего: на iOS прокручиваемый список перекрывал правую сторону
            var content = box.find('.selectbox__content');
            if (content.length && !content.children('.mobui-sheet__border').length) content.append('<div class="mobui-sheet__border"></div>');

            var head = box.find('.selectbox__head');
            if (head.length && !head.find('.mobui-sheet__close').length) {
                var btn = $('<div class="mobui-sheet__close">' + icon('close') + '</div>');
                head.append(btn);
                onTap(btn, function () { try { Lampa.Select.close(); } catch (e) { } });
            }

            // Шторки онлайна (источник, сезон, озвучка): выбранный пункт подсвечен и с галочкой,
            // у источника — бейдж качества и точка «работает»
            var pick = this.pick;
            // Любая шторка с одиночным выбором (настройки и пр.) — в том же виде, что шторки онлайна
            // Кроме списков с картинками (плейлист плеера): там текущая серия не выделяется плашкой — его перерисуем отдельно
            if (!pick && box.find('.selectbox-item').length && !box.find('.selectbox-item__checkbox').length && !box.find('.selectbox-item img').length) pick = {};
            box.toggleClass('mobui-select--pick', !!pick);
            if (pick) {
                box.find('.selectbox-item').each(function (i) {
                    var el = $(this);
                    if (el.data('mobuiPick')) return;
                    el.data('mobuiPick', 1);
                    var q = pick.badges && pick.badges[i];
                    if (q) el.find('.selectbox-item__title').prepend(badge(q, 'mobui-select__q'));
                    if (pick.dots) {
                        el.append('<i class="mobui-dot"></i>');
                        el.toggleClass('mobui-off', !pick.dots[i]);
                    }
                    el.append('<i class="mobui-select__check">' + icon('circle-check') + '</i>');
                });
            }

            this.playlist(box);

            // Меню «Ещё» плеера: огромные спрайты Lampa меняем на иконки Lucide того же размера, что в меню и настройках
            var PL = { 'sprite-hd': 'pl-quality', 'sprite-player-flow': 'pl-flow', 'sprite-player-subtitles': 'pl-subs',
                'sprite-player-voice': 'pl-tracks', 'sprite-player-info': 'pl-info', 'sprite-player-settings': 'pl-settings',
                'sprite-player-pip': 'pl-pip', 'sprite-player-volume': 'pl-volume' };
            box.find('.selectbox-item__icon use').each(function () {
                var id = (this.getAttribute('xlink:href') || this.getAttribute('href') || '').replace('#', '');
                var svg = $(this).closest('svg');
                if (PL[id] && svg.length) svg.replaceWith(icon(PL[id]));
            });

            // Флажки — как в редакторе меню, замок — из Lucide
            box.find('.selectbox-item__checkbox').each(function () {
                if (!this.querySelector('svg')) this.innerHTML = icon('checkbox-on') + icon('checkbox-off');
            });
            box.find('.selectbox-item__lock').each(function () {
                if (!this.getAttribute('data-mobui')) {
                    this.setAttribute('data-mobui', '1');
                    this.innerHTML = icon('lock');
                }
            });
        }
    };

    // Долгое нажатие на карточку: пока палец держит её, карточка чуть увеличивается
    // и отбрасывает тень — видно, что сейчас откроется меню действий
