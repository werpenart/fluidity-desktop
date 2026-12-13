/*!
 * Fluidity Desktop — интерфейс Lampa для компьютера по макетам из Figma (файл «lampac»).
 * Основан на Fluidity 0.4.7 (мобильная версия): https://github.com/werpenart/Fluidity
 * https://github.com/werpenart/fluidity-desktop
 */
(function () {
    'use strict';

    if (window.fldesk_plugin_loaded) return;
    window.fldesk_plugin_loaded = true;

    var VERSION = '0.2.10';
    var ICONS = /*@ICONS@*/{};
    var CSS = /*@CSS@*/'';

