    function syncHead() {
        var on = !!document.querySelector('.activity--active .mobui-online--full') && !document.body.classList.contains('mobui-player-open');
        document.body.classList.toggle('mobui-full-head', on);
    }

    function coverMode() {
        var v = Lampa.Storage.get('mobui_online_cover', '');
        if (v === 'cover' || v === 'full' || v === 'trailer') return v;
        var old = Lampa.Storage.get('mobui_online_trailer', false);
        return old === true || old === 'true' ? 'trailer' : 'cover';
    }

    // Главная на телефоне: прокручивает её только палец. Lampa сама двигает страницу к «активному»
    // ряду (фокус пульта): при касании ряда, возврате на главную, событии resize — ряды дёргались
    // и страница уезжала. Запрещаем ей менять прокрутку главной; наш код делает это через setTop
    var MainScroll = {
        native: null,
        ok: false,

        init: function () {
            var self = this;
            this.native = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop');
            if (!this.native || !this.native.set) return;
            Lampa.Listener.follow('activity', function (e) {
                if (e.component !== 'main' || (e.type !== 'start' && e.type !== 'create')) return;
                var lock = function () { try { self.lock(scrollerOf($(e.object.activity.render()).find('.scroll__body')[0])); } catch (err) { } };
                lock();
                setTimeout(lock, 0);
                setTimeout(lock, 500);
            });
        },

        lock: function (sc) {
            if (!sc || sc.mobuiLocked) return;
            sc.mobuiLocked = true;
            var nat = this.native, self = this;
            Object.defineProperty(sc, 'scrollTop', {
                configurable: true,
                get: function () { return nat.get.call(this); },
                set: function (v) { if (self.ok) nat.set.call(this, v); }
            });
        },

        set: function (sc, v) {
            this.ok = true;
            try { sc.scrollTop = v; } finally { this.ok = false; }
        }
    };

