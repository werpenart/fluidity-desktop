    /* ------------------------------------------------------------------ */
    /* Настройки                                                           */
    /* ------------------------------------------------------------------ */

    var SETTINGS_ICONS = {
        account: 's-sync', interface: 's-interface', content_rows: 's-channels', player: 's-player',
        parser: 's-parser', server: 's-torrserver', tmdb: 's-tmdb', plugins: 's-extensions',
        parental_control: 's-parental', data: 's-cache', backup: 's-cache', remote_configuration: 's-remote', more: 's-other', mobui: 's-fluidity'
    };

    var SETTINGS_CORE = ['account', 'interface', 'content_rows', 'player', 'parser', 'server', 'tmdb', 'plugins', 'parental_control', 'data', 'backup', 'remote_configuration', 'more', 'lampac', 'appletv'];

    var SETTINGS_BY_NAME = [
        [/uafresh/i, 's-uafresh'],
        [/nova/i, 's-novaplus'],
        [/к[еэ]ш|cache|кеш/i, 's-cache'],
        [/удал[её]нн|віддален|remote/i, 's-remote'],
        [/плагин|плагін|plugin/i, 's-plugins']
    ];

    var Settings = {
        init: function () {
            var self = this;

            // Lampa на узком экране закрывает настройки быстрым свайпом вниз (там это шторка снизу).
            // У нас панель справа: ловим этот жест (класс animate-down) и не даём закрыть панель
            var settingsEl = document.querySelector('.settings');
            var blockBack = 0;

            if (settingsEl && window.MutationObserver) {
                new MutationObserver(function () {
                    if (settingsEl.classList.contains('animate-down')) {
                        settingsEl.classList.remove('animate-down');
                        blockBack = Date.now() + 500;
                    }
                }).observe(settingsEl, { attributes: true, attributeFilter: ['class'] });

                var back = Lampa.Controller.back;
                Lampa.Controller.back = function () {
                    if (Date.now() < blockBack && document.body.classList.contains('settings--open')) {
                        blockBack = 0;
                        return;
                    }
                    return back.apply(this, arguments);
                };
            }

            Lampa.Settings.listener.follow('open', function (e) {
                if (e.name === 'mobui' && e.body) $(e.body).addClass('mobui-settings-own');
                // варианты «Смотреть» — кнопки, которые сейчас добавляют в карточку установленные плагины
                if (e.name === 'mobui') {
                    try {
                        var probe = CardActions.collect({ id: 0, title: '', original_title: '', name: '', source: 'tmdb' });
                        var saved = {};
                        probe.forEach(function (b) { if (b.key !== 'trailers' && b.label) saved[b.key] = b.label; });
                        var old = Lampa.Storage.get(CardActions.KEY, '{}') || {};
                        if (typeof old === 'string') { try { old = JSON.parse(old); } catch (x) { old = {}; } }
                        Lampa.Storage.set(CardActions.KEY, $.extend(old, saved));
                        CardActions.fill();
                    } catch (x) { }
                }
                if (e.name === 'main') setTimeout(function () { self.decorate(e.body || $('.settings__body')); }, 0);
            });

            Lampa.SettingsApi.addComponent({
                component: 'mobui',
                name: 'Fluidity Desktop',
                icon: icon('s-fluidity')
            });

            var add = function (o) { o.component = 'mobui'; Lampa.SettingsApi.addParam(o); };
            var title = function (name, text) { add({ param: { name: name, type: 'title' }, field: { name: text } }); };
            var on = function (v) { return v === true || v === 'true'; };

            add({
                param: { name: 'mobui_profile_name', type: 'input', values: '', default: '', placeholder: 'Lampa' },
                field: { name: t('profile_name'), description: t('profile_name_descr') },
                onChange: function () { Header.updateProfile(); }
            });

            // ---- Главная ----
            title('mobui_t_home', t('s_home'));
            CardActions.fill && setTimeout(function () { CardActions.fill(); }, 0);
            add({
                param: { name: 'mobui_watch', type: 'select', values: (CardActions.values = { online: t('w_online'), torrents: t('w_torrents') }), default: 'online' },
                field: { name: t('watch_act'), description: t('watch_act_descr') }
            });
            add({
                param: { name: 'mobui_hero', type: 'trigger', default: true },
                field: { name: t('hero'), description: t('hero_descr') },
                onChange: function () { Hero.toggle(); }
            });
            add({
                param: { name: 'mobui_tap', type: 'select', values: { watch: t('tap_watch'), card: t('tap_card') }, default: 'watch' },
                field: { name: t('tap'), description: t('tap_descr') }
            });
            add({
                param: { name: 'mobui_quality', type: 'trigger', default: true },
                field: { name: t('quality'), description: t('quality_descr') }
            });

            // ---- Онлайн ----
            title('mobui_t_online', t('s_online'));
            add({
                param: { name: 'mobui_online_cover', type: 'select', values: { cover: t('oc_cover'), full: t('oc_full'), trailer: t('oc_trailer') }, default: coverMode() },
                field: { name: t('oc'), description: t('oc_descr') }
            });
            add({
                param: { name: 'mobui_trailer_lang', type: 'select', values: { auto: t('tl_auto'), ru: 'Русский', uk: 'Українська', en: 'English' }, default: 'auto' },
                field: { name: t('tl'), description: t('tl_descr') }
            });
            add({
                param: { name: 'mobui_rates_btn', type: 'button' },
                field: { name: t('rates'), description: t('rates_descr') },
                onRender: function (item) {
                    try { item.find('.settings-param__descr').text(Ratings.names()); } catch (e) { }
                },
                onChange: function () {
                    Ratings.pick(function () {
                        $('.settings-param[data-name="mobui_rates_btn"] .settings-param__descr').text(Ratings.names());
                    });
                }
            });

            // Kino API — личный ключ: рейтинги, описания серий, пропуск заставок
            add({
                param: { name: 'mobui_kino_key', type: 'input', values: '', default: '', placeholder: 'kino_live_…' },
                field: { name: t('kino'), description: t('kino_descr') },
                onRender: function (item) { self.kinoState(item); },
                onChange: function () {
                    Kino.mem = {};
                    Kino.marks = {};
                    self.kinoState($('.settings-param[data-name="mobui_kino_key"]'));
                }
            });

            // ---- Для тестов (внизу) ----
            // Рейтинги берутся из Trakt и Alloha — без ключей у пользователя
            title('mobui_t_tests', t('s_tests'));
            add({
                param: { name: 'mobui_demo_profiles', type: 'trigger', default: false },
                field: { name: t('demo_prof'), description: t('demo_prof_descr') },
                onChange: function (v) { Profiles.demo(on(v)); }
            });
            // Версия плагина — последней строкой, чтобы было видно, что обновление подтянулось
            title('mobui_t_version', 'Fluidity ' + VERSION);
        },

        // Под полем ключа Kino API — работает ли он
        kinoState: function (item) {
            var d = $(item).find('.settings-param__descr');
            if (!d.length) return;
            if (!Kino.key()) { d.text(t('kino_descr')); return; }
            d.text(t('kino_wait'));
            Kino.check(function (ok, code) {
                d.text(ok ? t('kino_ok') : t('kino_bad') + (code ? ' (' + code + ')' : ''));
            });
        },

        decorate: function (body) {
            body = $(body);

            var folders = body.find('.settings-folder');
            if (!folders.length) return;

            var parent = folders.eq(0).parent();
            var plugins = [];

            folders.each(function () {
                var folder = $(this);
                var comp = folder.data('component') + '';
                var name = folder.find('.settings-folder__name').text();
                var ico = SETTINGS_ICONS[comp];

                if (!ico) {
                    for (var i = 0; i < SETTINGS_BY_NAME.length; i++) {
                        if (SETTINGS_BY_NAME[i][0].test(name) || SETTINGS_BY_NAME[i][0].test(comp)) { ico = SETTINGS_BY_NAME[i][1]; break; }
                    }
                }

                if (ico && !folder.data('mobui')) folder.find('.settings-folder__icon').html(icon(ico));

                if (!folder.find('.mobui-chevron').length) folder.append('<span class="mobui-chevron">' + icon('s-chevron') + '</span>');

                folder.data('mobui', true);

                if (SETTINGS_CORE.indexOf(comp) < 0) plugins.push(folder);
            });

            parent.find('.mobui-settings-divider').remove();

            // Плагины — после разделителя, «Fluidity» среди них первым
            plugins.sort(function (a, b) { return (b.attr('data-component') === 'mobui') - (a.attr('data-component') === 'mobui'); });
            if (plugins.length) {
                parent.append('<div class="mobui-divider mobui-settings-divider"></div>');
                plugins.forEach(function (f) { parent.append(f); });
            }
        }
    };

