    /* ------------------------------------------------------------------ */
    /* Автопереход на следующую серию                                      */
    /* ------------------------------------------------------------------ */

    // Серия закончилась — Lampa сама запускает следующую в новом элементе video. iOS (и другие
    // браузеры) не дают новому видео стартовать со звуком без нажатия: play() отклоняется,
    // а Lampa этого не замечает — крутится загрузка, и нажатие по экрану тоже не помогает.
    // Ловим такой отказ и показываем кнопку «Смотреть»: нажатие запускает видео
    var Autoplay = {
        btn: null,
        init: function () {
            var self = this;
            var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
            if (!proto || !proto.play) return;
            var play = proto.play;
            proto.play = function () {
                var video = this;
                var p = play.apply(this, arguments);
                if (p && typeof p.then === 'function') {
                    p.then(function () { self.hide(); }, function (e) {
                        if (e && e.name === 'NotAllowedError' && video.closest && video.closest('.player')) self.show(video);
                    });
                }
                return p;
            };
            try { Lampa.Player.listener.follow('destroy', function () { self.hide(); }); } catch (e) { }
        },

        show: function (video) {
            this.hide();
            var self = this;
            var btn = $('<div class="mobui-autoplay"><div class="mobui-autoplay__btn">' + icon('play') + '<span>' + esc(t('next_ep')) + '</span></div></div>');
            var go = function (e) {
                e.preventDefault();
                e.stopPropagation();
                self.hide();
                try {
                    var p = video.play();
                    if (p && p.then) p.then(function () { $('.player-video').removeClass('video--load'); }, function () { });
                } catch (x) { }
            };
            btn[0].addEventListener('click', go, true);
            btn[0].addEventListener('touchend', go, true);
            $('body').append(btn).addClass('mobui-autoplay-wait');
            this.btn = btn;
            video.addEventListener('playing', function () { self.hide(); }, { once: true });
        },

        hide: function () {
            if (this.btn) { this.btn.remove(); this.btn = null; }
            document.body.classList.remove('mobui-autoplay-wait');
        }
    };

