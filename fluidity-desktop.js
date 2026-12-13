/*!
 * Fluidity Desktop — интерфейс Lampa для компьютера по макетам из Figma (файл «lampac»).
 * Основан на Fluidity 0.4.7 (мобильная версия): https://github.com/werpenart/Fluidity
 * https://github.com/werpenart/fluidity-desktop
 */
(function () {
    'use strict';

    if (window.fldesk_plugin_loaded) return;
    window.fldesk_plugin_loaded = true;

    var VERSION = '0.3.9';
    var ICONS = {"bell-dot": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><mask id=\"mobui-bell-cut\" maskUnits=\"userSpaceOnUse\" x=\"0\" y=\"0\" width=\"40\" height=\"40\"><rect width=\"40\" height=\"40\" fill=\"white\"/><circle cx=\"25\" cy=\"13\" r=\"5.5\" fill=\"black\"/></mask><g mask=\"url(#mobui-bell-cut)\"><path d=\"M18.5567 27.5C18.703 27.7533 18.9133 27.9637 19.1667 28.11C19.4201 28.2563 19.7075 28.3333 20 28.3333C20.2925 28.3333 20.5799 28.2563 20.8333 28.11C21.0867 27.9637 21.297 27.7533 21.4433 27.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M12.7183 22.7717C12.6095 22.891 12.5376 23.0394 12.5115 23.1988C12.4855 23.3582 12.5063 23.5217 12.5714 23.6695C12.6366 23.8173 12.7433 23.943 12.8785 24.0312C13.0138 24.1195 13.1718 24.1665 13.3333 24.1667H26.6667C26.8282 24.1667 26.9862 24.1199 27.1216 24.0318C27.2569 23.9437 27.3637 23.8181 27.4291 23.6704C27.4944 23.5227 27.5154 23.3592 27.4895 23.1998C27.4637 23.0404 27.392 22.892 27.2833 22.7725C26.175 21.63 25 20.4158 25 16.6667C25 15.3406 24.4732 14.0688 23.5355 13.1311C22.5979 12.1935 21.3261 11.6667 20 11.6667C18.6739 11.6667 17.4021 12.1935 16.4645 13.1311C15.5268 14.0688 15 15.3406 15 16.6667C15 20.4158 13.8242 21.63 12.7183 22.7717Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><circle cx=\"25\" cy=\"13\" r=\"4\" fill=\"white\"/></g></svg>", "bell": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><g><path d=\"M18.5567 27.5C18.703 27.7533 18.9133 27.9637 19.1667 28.11C19.4201 28.2563 19.7075 28.3333 20 28.3333C20.2925 28.3333 20.5799 28.2563 20.8333 28.11C21.0867 27.9637 21.297 27.7533 21.4433 27.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M12.7183 22.7717C12.6095 22.891 12.5376 23.0394 12.5115 23.1988C12.4855 23.3582 12.5063 23.5217 12.5714 23.6695C12.6366 23.8173 12.7433 23.943 12.8785 24.0312C13.0138 24.1195 13.1718 24.1665 13.3333 24.1667H26.6667C26.8282 24.1667 26.9862 24.1199 27.1216 24.0318C27.2569 23.9437 27.3637 23.8181 27.4291 23.6704C27.4944 23.5227 27.5154 23.3592 27.4895 23.1998C27.4637 23.0404 27.392 22.892 27.2833 22.7725C26.175 21.63 25 20.4158 25 16.6667C25 15.3406 24.4732 14.0688 23.5355 13.1311C22.5979 12.1935 21.3261 11.6667 20 11.6667C18.6739 11.6667 17.4021 12.1935 16.4645 13.1311C15.5268 14.0688 15 15.3406 15 16.6667C15 20.4158 13.8242 21.63 12.7183 22.7717Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></g></svg>", "bookmark-16": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M11.3333 2C11.687 2 12.0261 2.14048 12.2761 2.39052C12.5262 2.64057 12.6667 2.97971 12.6667 3.33333V13.3333C12.6666 13.4501 12.6359 13.5648 12.5777 13.6659C12.5194 13.7671 12.4355 13.8512 12.3346 13.9098C12.2336 13.9683 12.119 13.9994 12.0023 13.9998C11.8855 14.0002 11.7707 13.9699 11.6693 13.912L8.66133 12.1933C8.45991 12.0783 8.23196 12.0178 8 12.0178C7.76804 12.0178 7.54009 12.0783 7.33867 12.1933L4.33067 13.912C4.22929 13.9699 4.11449 14.0002 3.99775 13.9998C3.881 13.9994 3.76641 13.9683 3.66543 13.9098C3.56445 13.8512 3.48063 13.7671 3.42235 13.6659C3.36407 13.5648 3.33337 13.4501 3.33333 13.3333V3.33333C3.33333 2.97971 3.47381 2.64057 3.72386 2.39052C3.97391 2.14048 4.31304 2 4.66667 2H11.3333Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "checkbox-off": "<svg width=\"17.5\" height=\"17.5\" viewBox=\"0 0 17.5 17.5\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><rect x=\"0.75\" y=\"0.75\" width=\"16\" height=\"16\" rx=\"4\" stroke=\"white\" stroke-width=\"1.5\"/></g></svg>", "checkbox-on": "<svg width=\"17.5\" height=\"17.5\" viewBox=\"0 0 17.5 17.5\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><rect x=\"0.75\" y=\"0.75\" width=\"16\" height=\"16\" rx=\"4\" stroke=\"white\" stroke-width=\"1.5\"/><path d=\"M5.75 8.75L7.75 10.75L11.75 6.75\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "chevron-left": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M14.4 18L8.4 12L14.4 6\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "chevron-right": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M6 12L10 8L6 4\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "circle-check": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"12\" cy=\"12\" r=\"10\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"m9 12 2 2 4-4\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "clear": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5.33301 5.33333L10.6663 10.6667\" stroke-width=\"1.33333\" stroke-linecap=\"round\" stroke=\"white\"/><path d=\"M10.667 5.33333L5.33366 10.6667\" stroke-width=\"1.33333\" stroke-linecap=\"round\" stroke=\"white\"/></g></svg>", "clock": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><circle cx=\"8\" cy=\"8\" r=\"7\" stroke-width=\"1.5\" stroke=\"white\" stroke-opacity=\"0.48\"/><path d=\"M8 5V8L9.5 9.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/></g></svg>", "close": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M8 8L16 16\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"white\"/><path d=\"M16 8L8 16\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"white\"/></g></svg>", "divider-v": "<svg width=\"16\" height=\"1\" viewBox=\"0 0 16 1\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><line y1=\"0.5\" x2=\"16\" y2=\"0.5\" stroke=\"white\" stroke-opacity=\"0.16\"/></svg>", "drag-handle": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 3H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/><path d=\"M3 8H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/><path d=\"M3 13H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\" stroke-opacity=\"0.48\"/></g></svg>", "episode": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2.73196 6.02061L1 8L2.73196 9.97939C5.52084 13.1667 10.4792 13.1667 13.268 9.97939L15 8L13.268 6.02061C10.4792 2.83332 5.52084 2.83332 2.73196 6.02061Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke=\"white\"/><circle cx=\"8\" cy=\"8\" r=\"2\" fill=\"#120605\"/></g></svg>", "eye": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2.73196 6.02061L1 8L2.73196 9.97939C5.52084 13.1667 10.4792 13.1667 13.268 9.97939L15 8L13.268 6.02061C10.4792 2.83332 5.52084 2.83332 2.73196 6.02061Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke=\"white\"/><circle cx=\"8\" cy=\"8\" r=\"2\" fill=\"#292929\"/></g></svg>", "fd-arrow": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M29 24L37 32L29 40\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></svg>", "fd-back": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M15 18L9 12L15 6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-bell": "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M13.6907 28C13.9247 28.4054 14.2614 28.742 14.6667 28.976C15.0721 29.21 15.5319 29.3332 16 29.3332C16.4681 29.3332 16.9279 29.21 17.3333 28.976C17.7386 28.742 18.0753 28.4054 18.3093 28\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4.34933 20.4347C4.17515 20.6256 4.0602 20.863 4.01847 21.118C3.97674 21.3731 4.01003 21.6347 4.11427 21.8712C4.21852 22.1077 4.38925 22.3087 4.60567 22.45C4.8221 22.5912 5.0749 22.6665 5.33333 22.6667H26.6667C26.9251 22.6668 27.1779 22.5918 27.3945 22.4508C27.6111 22.3099 27.782 22.109 27.8865 21.8727C27.991 21.6364 28.0247 21.3748 27.9833 21.1197C27.9419 20.8647 27.8272 20.6271 27.6533 20.436C25.88 18.608 24 16.6653 24 10.6667C24 8.54493 23.1571 6.5101 21.6569 5.00981C20.1566 3.50952 18.1217 2.66667 16 2.66667C13.8783 2.66667 11.8434 3.50952 10.3431 5.00981C8.84285 6.5101 8 8.54493 8 10.6667C8 16.6653 6.11867 18.608 4.34933 20.4347Z\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-bolt": "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M28 21.3333V10.6667C27.9995 10.199 27.8761 9.73975 27.6421 9.33488C27.408 8.93002 27.0717 8.59382 26.6667 8.36L17.3333 3.02667C16.9279 2.79262 16.4681 2.6694 16 2.6694C15.5319 2.6694 15.0721 2.79262 14.6667 3.02667L5.33333 8.36C4.92835 8.59382 4.59197 8.93002 4.35795 9.33488C4.12392 9.73975 4.00048 10.199 4 10.6667V21.3333C4.00048 21.801 4.12392 22.2603 4.35795 22.6651C4.59197 23.07 4.92835 23.4062 5.33333 23.64L14.6667 28.9733C15.0721 29.2074 15.5319 29.3306 16 29.3306C16.4681 29.3306 16.9279 29.2074 17.3333 28.9733L26.6667 23.64C27.0717 23.4062 27.408 23.07 27.6421 22.6651C27.8761 22.2603 27.9995 21.801 28 21.3333Z\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21.3333 16C21.3333 18.9455 18.9455 21.3333 16 21.3333C13.0545 21.3333 10.6667 18.9455 10.6667 16C10.6667 13.0545 13.0545 10.6667 16 10.6667C18.9455 10.6667 21.3333 13.0545 21.3333 16Z\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-bookmark": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17 3C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V20C18.9999 20.1751 18.9539 20.3472 18.8665 20.4989C18.7791 20.6506 18.6533 20.7767 18.5019 20.8646C18.3504 20.9525 18.1785 20.9991 18.0034 20.9997C17.8283 21.0003 17.6561 20.9549 17.504 20.868L12.992 18.29C12.6899 18.1174 12.3479 18.0266 12 18.0266C11.6521 18.0266 11.3101 18.1174 11.008 18.29L6.496 20.868C6.34394 20.9549 6.17174 21.0003 5.99662 20.9997C5.8215 20.9991 5.64961 20.9525 5.49814 20.8646C5.34667 20.7767 5.22094 20.6506 5.13352 20.4989C5.0461 20.3472 5.00006 20.1751 5 20V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-episode": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3.41496 7.52576L1.25 10L3.41496 12.4742C6.90105 16.4583 13.0989 16.4583 16.585 12.4742L18.75 10L16.585 7.52576C13.0989 3.54165 6.90106 3.54165 3.41496 7.52576Z\" fill=\"white\" stroke-width=\"1.875\" stroke-linejoin=\"round\" stroke=\"white\"/><circle cx=\"10\" cy=\"10\" r=\"2.5\" fill=\"#120605\"/></g></svg>", "fd-eye": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3.41496 7.52576L1.25 10L3.41496 12.4742C6.90105 16.4583 13.0989 16.4583 16.585 12.4742L18.75 10L16.585 7.52576C13.0989 3.54165 6.90106 3.54165 3.41496 7.52576Z\" fill=\"white\" stroke-width=\"1.875\" stroke-linejoin=\"round\" stroke=\"white\"/><circle cx=\"10\" cy=\"10\" r=\"2.5\" fill=\"#120605\"/></g></svg>", "fd-film": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M7 3V21\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3 7.5H7\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3 12H21\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3 16.5H7\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M17 3V21\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M17 7.5H21\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M17 16.5H21\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-maximize": "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10.6667 4H6.66667C5.95942 4 5.28115 4.28095 4.78105 4.78105C4.28095 5.28115 4 5.95942 4 6.66667V10.6667\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M28 10.6667V6.66667C28 5.95942 27.719 5.28115 27.219 4.78105C26.7189 4.28095 26.0406 4 25.3333 4H21.3333\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4 21.3333V25.3333C4 26.0406 4.28095 26.7189 4.78105 27.219C5.28115 27.719 5.95942 28 6.66667 28H10.6667\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21.3333 28H25.3333C26.0406 28 26.7189 27.719 27.219 27.219C27.719 26.7189 28 26.0406 28 25.3333V21.3333\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-menu": "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5.99966 5.75772C5.30931 5.75799 4.74982 6.31785 4.75 7.0082C4.75019 7.69856 5.30998 8.25799 6.00034 8.25772L6 7.00772L5.99966 5.75772ZM26.0003 8.25C26.6907 8.24973 27.2502 7.68987 27.25 6.99952C27.2498 6.30916 26.69 5.74973 25.9997 5.75L26 7L26.0003 8.25ZM6 7.00772L6.00034 8.25772L26.0003 8.25L26 7L25.9997 5.75L5.99966 5.75772L6 7.00772Z\" fill=\"white\"/><path d=\"M6 16H16\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 25H26\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-pause": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.4 4.5H15.6C15.2686 4.5 15 4.8731 15 5.33333V18.6667C15 19.1269 15.2686 19.5 15.6 19.5H17.4C17.7314 19.5 18 19.1269 18 18.6667V5.33333C18 4.8731 17.7314 4.5 17.4 4.5Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M8.4 4.5H6.6C6.26863 4.5 6 4.8731 6 5.33333V18.6667C6 19.1269 6.26863 19.5 6.6 19.5H8.4C8.73137 19.5 9 19.1269 9 18.6667V5.33333C9 4.8731 8.73137 4.5 8.4 4.5Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-play": "<svg width=\"14\" height=\"18.0109\" viewBox=\"0 0 14 18.0109\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 3.00545C0 0.533311 2.82229 -0.877835 4.8 0.605447L12.8 6.60545C14.4 7.80545 14.4 10.2054 12.8 11.4054L4.8 17.4054C2.82229 18.8887 0 17.4776 0 15.0054V3.00545Z\" fill=\"#292929\"/></svg>", "fd-search": "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M28 28L22.2133 22.2133\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M25.3333 14.6667C25.3333 20.5577 20.5577 25.3333 14.6667 25.3333C8.77563 25.3333 4 20.5577 4 14.6667C4 8.77563 8.77563 4 14.6667 4C20.5577 4 25.3333 8.77563 25.3333 14.6667Z\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "fd-star16": "<svg width=\"12.9212\" height=\"12.3868\" viewBox=\"0 0 12.9212 12.3868\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5.56385 0.557434C5.93066 -0.185812 6.99051 -0.185811 7.35732 0.557435L8.57906 3.03294C8.72472 3.32808 9.00628 3.53265 9.33199 3.57998L12.0639 3.97695C12.8841 4.09613 13.2116 5.1041 12.6181 5.68264L10.6413 7.60955C10.4056 7.83929 10.298 8.17029 10.3537 8.49468L10.8203 11.2155C10.9605 12.0324 10.103 12.6554 9.36939 12.2697L6.92593 10.9851C6.6346 10.8319 6.28657 10.8319 5.99524 10.9851L3.55177 12.2697C2.81815 12.6554 1.96071 12.0324 2.10083 11.2155L2.56749 8.49468C2.62312 8.17029 2.51558 7.83929 2.27989 7.60955L0.303081 5.68264C-0.290436 5.1041 0.0370749 4.09613 0.857295 3.97695L3.58918 3.57998C3.91489 3.53265 4.19645 3.32808 4.34211 3.03294L5.56385 0.557434Z\" fill=\"white\"/></svg>", "fd-star24": "<svg width=\"19.3817\" height=\"18.5802\" viewBox=\"0 0 19.3817 18.5802\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8.34577 0.836152C8.89599 -0.278716 10.4858 -0.278718 11.036 0.836151L12.8686 4.54941C13.0871 4.99212 13.5094 5.29898 13.998 5.36997L18.0958 5.96542C19.3261 6.14419 19.8174 7.65615 18.9271 8.52396L15.9619 11.4143C15.6084 11.7589 15.4471 12.2554 15.5305 12.742L16.2305 16.8233C16.4407 18.0486 15.1545 18.9831 14.0541 18.4046L10.3889 16.4776C9.9519 16.2479 9.42985 16.2479 8.99286 16.4776L5.32766 18.4045C4.22722 18.9831 2.94107 18.0486 3.15124 16.8233L3.85123 12.742C3.93468 12.2554 3.77336 11.7589 3.41983 11.4143L0.454622 8.52396C-0.435653 7.65615 0.0556099 6.14419 1.28594 5.96542L5.38376 5.36997C5.87233 5.29898 6.29468 4.99212 6.51317 4.54941L8.34577 0.836152Z\" fill=\"white\"/></svg>", "lock": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "m-cartoons": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M15 10V9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M7.084 14.302C7.39344 15.3665 8.04005 16.3019 8.92664 16.9675C9.81323 17.633 10.8919 17.9929 12.0005 17.9929C13.1091 17.9929 14.1878 17.633 15.0744 16.9675C15.9609 16.3019 16.6076 15.3665 16.917 14.302C16.9266 14.2662 16.9277 14.2286 16.9204 14.1923C16.913 14.156 16.8973 14.1218 16.8746 14.0926C16.8518 14.0633 16.8226 14.0397 16.7892 14.0237C16.7557 14.0076 16.7191 13.9995 16.682 14H7.32C7.28293 13.9995 7.24626 14.0076 7.21285 14.0237C7.17944 14.0397 7.1502 14.0633 7.12744 14.0926C7.10467 14.1218 7.08899 14.156 7.08163 14.1923C7.07427 14.2286 7.07442 14.2662 7.084 14.302Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M9 10V9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-catalogue": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M7 2H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 6H19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 10H19C20.1046 10 21 10.8954 21 12V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V12C3 10.8954 3.89543 10 5 10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-console": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 9L7 12L10 15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M14 15L17 12L14 9\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-edit": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M13 21H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21.174 6.812C21.7027 6.28342 21.9998 5.56647 21.9999 4.81885C22 4.07124 21.7031 3.35421 21.1745 2.8255C20.6459 2.29679 19.929 1.99971 19.1814 1.99962C18.4337 1.99953 17.7167 2.29642 17.188 2.825L3.842 16.174C3.60982 16.4055 3.43811 16.6905 3.342 17.004L2.021 21.356C1.99516 21.4425 1.9932 21.5343 2.01535 21.6219C2.0375 21.7094 2.08292 21.7892 2.1468 21.853C2.21067 21.9168 2.29062 21.9621 2.37816 21.9841C2.4657 22.0061 2.55756 22.004 2.644 21.978L6.997 20.658C7.31017 20.5628 7.59517 20.3921 7.827 20.161L21.174 6.812Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-favorites": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17 3C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V20C18.9999 20.1751 18.9539 20.3472 18.8665 20.4989C18.7791 20.6506 18.6533 20.7767 18.5019 20.8646C18.3504 20.9525 18.1785 20.9991 18.0034 20.9997C17.8283 21.0003 17.6561 20.9549 17.504 20.868L12.992 18.29C12.6899 18.1174 12.3479 18.0266 12 18.0266C11.6521 18.0266 11.3101 18.1174 11.008 18.29L6.496 20.868C6.34394 20.9549 6.17174 21.0003 5.99662 20.9997C5.8215 20.9991 5.64961 20.9525 5.49814 20.8646C5.34667 20.7767 5.22094 20.6506 5.13352 20.4989C5.0461 20.3472 5.00006 20.1751 5 20V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-filter": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 5H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12 19H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M14 3V7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M16 17V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 12H12\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 19H16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 5H14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M8 10V14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M8 12H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-history": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2 14V20C2 21.1046 2.89543 22 4 22H20C21.1046 22 22 21.1046 22 20V14H19.5C18.6716 14 18 14.6716 18 15.5C18 16.3284 17.3284 17 16.5 17H7.5C6.67157 17 6 16.3284 6 15.5C6 14.6716 5.32843 14 4.5 14H2Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M19 10V4C19 2.89543 18.1046 2 17 2H7C5.89543 2 5 2.89543 5 4L5 10\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M10 7H14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M10 11H14\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-home": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 10C2.99993 9.70907 3.06333 9.42162 3.18579 9.15772C3.30824 8.89381 3.4868 8.6598 3.709 8.472L10.709 2.472C11.07 2.16691 11.5274 1.99952 12 1.99952C12.4726 1.99952 12.93 2.16691 13.291 2.472L20.291 8.472C20.5132 8.6598 20.6918 8.89381 20.8142 9.15772C20.9367 9.42162 21.0001 9.70907 21 10V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-info": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12 16V12\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12 8H12.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-movies": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M7 3V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 7.5H7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 12H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 16.5H7\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 3V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 7.5H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 16.5H21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-persons": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M18 21C18 19.4087 17.3679 17.8826 16.2426 16.7574C15.1174 15.6321 13.5913 15 12 15C10.4087 15 8.88258 15.6321 7.75736 16.7574C6.63214 17.8826 6 19.4087 6 21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M16 11C16 13.2091 14.2091 15 12 15C9.79086 15 8 13.2091 8 11C8 8.79086 9.79086 7 12 7C14.2091 7 16 8.79086 16 11Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-schedule": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M16 2V5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M17 15.5V17.2L18 17.825\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M21 8.936V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H5C4.46957 3 3.96086 3.21071 3.58579 3.58579C3.21071 3.96086 3 4.46957 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H8.935\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M3 9H12.873\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M8 2V5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M22 17C22 19.7614 19.7614 22 17 22C14.2386 22 12 19.7614 12 17C12 14.2386 14.2386 12 17 12C19.7614 12 22 14.2386 22 17Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-series": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M15.033 9.44C15.1312 9.49683 15.2127 9.57849 15.2694 9.67678C15.3261 9.77507 15.3559 9.88654 15.3559 10C15.3559 10.1135 15.3261 10.2249 15.2694 10.3232C15.2127 10.4215 15.1312 10.5032 15.033 10.56L10.968 12.912C10.8698 12.9688 10.7584 12.9987 10.645 12.9987C10.5316 12.9987 10.4202 12.9688 10.322 12.912C10.2238 12.8552 10.1424 12.7735 10.0858 12.6752C10.0293 12.5769 9.9997 12.4654 10 12.352V7.648C9.9998 7.53473 10.0294 7.42341 10.0859 7.32523C10.1424 7.22705 10.2237 7.14548 10.3218 7.08871C10.4198 7.03195 10.531 7.002 10.6443 7.00187C10.7576 7.00175 10.8689 7.03145 10.967 7.088L15.033 9.44Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M7 21H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M4 3H20C21.1046 3 22 3.89543 22 5V15C22 16.1046 21.1046 17 20 17H4C2.89543 17 2 16.1046 2 15V5C2 3.89543 2.89543 3 4 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-settings": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69752 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69752 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-subscriptions": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M7 2H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 6H19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 10H19C20.1046 10 21 10.8954 21 12V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V12C3 10.8954 3.89543 10 5 10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M12.0049 14V18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M14.0049 16L10.0049 16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "m-torrents": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M12 15L16 19\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M2.352 10.648C2.12606 10.874 1.99913 11.1804 1.99913 11.5C1.99913 11.8196 2.12606 12.126 2.352 12.352L4.648 14.648C4.87398 14.8739 5.18045 15.0009 5.5 15.0009C5.81955 15.0009 6.12602 14.8739 6.352 14.648L12.381 8.619C12.578 8.42202 12.8118 8.26576 13.0692 8.15916C13.3266 8.05255 13.6024 7.99768 13.881 7.99768C14.1596 7.99768 14.4354 8.05255 14.6928 8.15916C14.9502 8.26576 15.184 8.42202 15.381 8.619C15.578 8.81598 15.7342 9.04984 15.8408 9.30721C15.9475 9.56458 16.0023 9.84042 16.0023 10.119C16.0023 10.3976 15.9475 10.6734 15.8408 10.9308C15.7342 11.1882 15.578 11.422 15.381 11.619L9.352 17.648C9.12606 17.874 8.99913 18.1804 8.99913 18.5C8.99913 18.8196 9.12606 19.126 9.352 19.352L11.648 21.648C11.874 21.8739 12.1804 22.0009 12.5 22.0009C12.8196 22.0009 13.126 21.8739 13.352 21.648L19.717 15.281C21.1756 13.8222 21.9949 11.8437 21.9947 9.78079C21.9945 7.71789 21.1748 5.73956 19.716 4.281C18.9937 3.5588 18.1362 2.98594 17.1924 2.59513C16.2487 2.20433 15.2372 2.00323 14.2158 2.00333C12.1529 2.00351 10.1746 2.82318 8.716 4.282L2.352 10.648Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M5 8L9 12\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "maximize": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "menu": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 4H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3 10H11\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3 16H17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "mic": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 15.8333V18.3333\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15.8337 8.33333V9.99999C15.8337 11.5471 15.2191 13.0308 14.1251 14.1248C13.0312 15.2187 11.5474 15.8333 10.0003 15.8333C8.45323 15.8333 6.9695 15.2187 5.87554 14.1248C4.78157 13.0308 4.16699 11.5471 4.16699 9.99999V8.33333\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M10 1.66667C11.3807 1.66667 12.5 2.78595 12.5 4.16667V10C12.5 11.3807 11.3807 12.5 10 12.5C8.61929 12.5 7.5 11.3807 7.5 10V4.16667C7.5 2.78595 8.61929 1.66667 10 1.66667Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "o-grid": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "o-list": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3.33333 2.5H7.5C7.96024 2.5 8.33333 2.8731 8.33333 3.33333V7.5C8.33333 7.96024 7.96024 8.33333 7.5 8.33333H3.33333C2.8731 8.33333 2.5 7.96024 2.5 7.5V3.33333C2.5 2.8731 2.8731 2.5 3.33333 2.5Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M3.33333 11.6667H7.5C7.96024 11.6667 8.33333 12.0398 8.33333 12.5V16.6667C8.33333 17.1269 7.96024 17.5 7.5 17.5H3.33333C2.8731 17.5 2.5 17.1269 2.5 16.6667V12.5C2.5 12.0398 2.8731 11.6667 3.33333 11.6667Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 3.33333H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 7.5H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 12.5H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M11.6667 16.6667H17.5\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "o-sort": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.4997 13.3333L14.1663 16.6666L10.833 13.3333\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M14.167 16.6666V3.33331\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M2.5 6.66667L5.83333 3.33333L9.16667 6.66667\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M5.83301 3.33331V16.6666\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "pause": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M11.6 3H10.4C10.1791 3 10 3.24873 10 3.55556V12.4444C10 12.7513 10.1791 13 10.4 13H11.6C11.8209 13 12 12.7513 12 12.4444V3.55556C12 3.24873 11.8209 3 11.6 3Z\" fill=\"white\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M5.6 3H4.4C4.17909 3 4 3.24873 4 3.55556V12.4444C4 12.7513 4.17909 13 4.4 13H5.6C5.82091 13 6 12.7513 6 12.4444V3.55556C6 3.24873 5.82091 3 5.6 3Z\" fill=\"white\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "pl-flow": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" /></svg>", "pl-info": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" /></svg>", "pl-pip": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4\" /><rect width=\"10\" height=\"7\" x=\"12\" y=\"13\" rx=\"2\" /></svg>", "pl-quality": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"m12 14 4-4\" /><path d=\"M3.34 19a10 10 0 1 1 17.32 0\" /></svg>", "pl-settings": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" /></svg>", "pl-subs": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><rect width=\"18\" height=\"14\" x=\"3\" y=\"5\" rx=\"2\" ry=\"2\" /><path d=\"M7 15h4M15 15h2M7 11h2M13 11h4\" /></svg>", "pl-tracks": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M2 10v3\" /><path d=\"M6 6v11\" /><path d=\"M10 3v18\" /><path d=\"M14 8v7\" /><path d=\"M18 5v13\" /><path d=\"M22 10v3\" /></svg>", "pl-volume": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" ><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /><path d=\"M16 9a5 5 0 0 1 0 6\" /><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" /></svg>", "play-16": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4.5 3.2C4.5 2.64 5.1 2.3 5.58 2.59L12.6 7.39C13.03 7.68 13.03 8.32 12.6 8.61L5.58 13.41C5.1 13.7 4.5 13.36 4.5 12.8V3.2Z\" fill=\"white\" stroke=\"white\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "play": "<svg width=\"8.79844\" height=\"11.685\" viewBox=\"0 0 8.79844 11.685\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 2.00375C0 0.326742 1.93986 -0.605604 3.24939 0.442017L8.04783 4.28077C9.04864 5.08142 9.04864 6.60359 8.04783 7.40424L3.24939 11.243C1.93986 12.2906 0 11.3583 0 9.68126V2.00375Z\" fill=\"#292929\"/></svg>", "plus": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 8H13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M8 3V13\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "profile-add": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M12 5V19\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"white\"/><path d=\"M19 12H5\" stroke-width=\"2\" stroke-linecap=\"round\" stroke=\"white\"/></g></svg>", "profile-check": "<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><rect width=\"16\" height=\"16\" rx=\"8\" fill=\"#00FF6A\"/><path d=\"M5 8L7 10L11 6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"#151515\"/></g></svg>", "refresh": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/></svg>", "s-cache": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M15.2 3C15.7275 3.00751 16.2307 3.22317 16.6 3.6L20.4 7.4C20.7768 7.76926 20.9925 8.27246 21 8.8V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H15.2Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M17 21V14C17 13.7348 16.8946 13.4804 16.7071 13.2929C16.5196 13.1054 16.2652 13 16 13H8C7.73478 13 7.48043 13.1054 7.29289 13.2929C7.10536 13.4804 7 13.7348 7 14V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M7 3V7C7 7.26522 7.10536 7.51957 7.29289 7.70711C7.48043 7.89464 7.73478 8 8 8H15\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-channels": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><rect x=\"2\" y=\"8\" width=\"20\" height=\"8\" rx=\"2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 3H18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 21H18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-chevron": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M9 18L15 12L9 6\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-extensions": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M8 12H16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M12 8V16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-fluidity": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(11.2 12) scale(0.9) translate(-12 -12)\"><path d=\"M7.40283 2.60681C9.81678 1.17737 11.3147 3.55324 13.2388 6.68494C15.413 10.2237 18.5033 9.85649 18.5034 12.2279C18.4788 13.6827 16.7826 14.0951 15.5728 14.1869C14.6681 14.2556 14.1337 14.5762 13.6626 15.0111C12.6391 15.9561 12.7393 17.6643 12.9497 18.5062C13.0199 18.7206 13.1407 19.2718 13.0659 19.7582C12.9255 21.1889 11.9183 21.9602 11.1118 21.7787C10.0336 21.5357 10.0426 20.7209 9.09424 19.4164C6.74412 16.1835 5.91089 17.0844 5.54346 15.8295C5.21301 14.7006 6.23932 13.9482 7.21533 12.6517C8.30392 11.2057 8.54288 9.13343 7.36182 7.28845C5.66743 4.64174 6.54938 3.11225 7.40283 2.60681Z\" stroke=\"white\" stroke-width=\"1.667\" stroke-linejoin=\"round\"/></g><circle cx=\"16.4\" cy=\"20\" r=\"1.5\" fill=\"white\"/></svg>", "s-interface": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M4 3H9C9.55228 3 10 3.44772 10 4V11C10 11.5523 9.55228 12 9 12H4C3.44772 12 3 11.5523 3 11V4C3 3.44772 3.44772 3 4 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15 3H20C20.5523 3 21 3.44772 21 4V7C21 7.55228 20.5523 8 20 8H15C14.4477 8 14 7.55228 14 7V4C14 3.44772 14.4477 3 15 3Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15 12H20C20.5523 12 21 12.4477 21 13V20C21 20.5523 20.5523 21 20 21H15C14.4477 21 14 20.5523 14 20V13C14 12.4477 14.4477 12 15 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4 16H9C9.55228 16 10 16.4477 10 17V20C10 20.5523 9.55228 21 9 21H4C3.44772 21 3 20.5523 3 20V17C3 16.4477 3.44772 16 4 16Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-novaplus": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M11.017 2.814C11.0598 2.5846 11.1816 2.37742 11.3611 2.22832C11.5406 2.07922 11.7666 1.99761 12 1.99761C12.2334 1.99761 12.4594 2.07922 12.6389 2.22832C12.8184 2.37742 12.9402 2.5846 12.983 2.814L14.034 8.372C14.1086 8.76715 14.3007 9.13062 14.585 9.41497C14.8694 9.69932 15.2329 9.89135 15.628 9.966L21.186 11.017C21.4154 11.0598 21.6226 11.1816 21.7717 11.3611C21.9208 11.5406 22.0024 11.7666 22.0024 12C22.0024 12.2334 21.9208 12.4594 21.7717 12.6389C21.6226 12.8184 21.4154 12.9402 21.186 12.983L15.628 14.034C15.2329 14.1086 14.8694 14.3007 14.585 14.585C14.3007 14.8694 14.1086 15.2329 14.034 15.628L12.983 21.186C12.9402 21.4154 12.8184 21.6226 12.6389 21.7717C12.4594 21.9208 12.2334 22.0024 12 22.0024C11.7666 22.0024 11.5406 21.9208 11.3611 21.7717C11.1816 21.6226 11.0598 21.4154 11.017 21.186L9.966 15.628C9.89135 15.2329 9.69932 14.8694 9.41497 14.585C9.13062 14.3007 8.76715 14.1086 8.372 14.034L2.814 12.983C2.5846 12.9402 2.37742 12.8184 2.22832 12.6389C2.07922 12.4594 1.99761 12.2334 1.99761 12C1.99761 11.7666 2.07922 11.5406 2.22832 11.3611C2.37742 11.1816 2.5846 11.0598 2.814 11.017L8.372 9.966C8.76715 9.89135 9.13062 9.69932 9.41497 9.41497C9.69932 9.13062 9.89135 8.76715 9.966 8.372L11.017 2.814Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M20 2V6\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M22 4H18\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 20C6 21.1046 5.10457 22 4 22C2.89543 22 2 21.1046 2 20C2 18.8954 2.89543 18 4 18C5.10457 18 6 18.8954 6 20Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-other": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M19 13C19.5523 13 20 12.5523 20 12C20 11.4477 19.5523 11 19 11C18.4477 11 18 11.4477 18 12C18 12.5523 18.4477 13 19 13Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M5 13C5.55228 13 6 12.5523 6 12C6 11.4477 5.55228 11 5 11C4.44772 11 4 11.4477 4 12C4 12.5523 4.44772 13 5 13Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-parental": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M20 13C20 18 16.5 20.5 12.34 21.95C12.1222 22.0238 11.8855 22.0203 11.67 21.94C7.5 20.5 4 18 4 13V6C4 5.73478 4.10536 5.48043 4.29289 5.29289C4.48043 5.10536 4.73478 5 5 5C7 5 9.5 3.8 11.24 2.28C11.4519 2.099 11.7214 1.99955 12 1.99955C12.2786 1.99955 12.5481 2.099 12.76 2.28C14.51 3.81 17 5 19 5C19.2652 5 19.5196 5.10536 19.7071 5.29289C19.8946 5.48043 20 5.73478 20 6V13Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9 12L11 14L15 10\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-parser": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M21 5H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M10 12H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M10 19H3\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M20 15C20 16.6569 18.6569 18 17 18C15.3431 18 14 16.6569 14 15C14 13.3431 15.3431 12 17 12C18.6569 12 20 13.3431 20 15Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21.0001 19L19.1001 17.1\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-player": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10 9.75226C9.99962 9.61916 10.033 9.48835 10.0966 9.37326C10.1603 9.25817 10.252 9.16295 10.3622 9.09737C10.4725 9.03178 10.5974 8.9982 10.7241 9.00007C10.8508 9.00195 10.9748 9.0392 11.0833 9.10801L14.6515 11.3558C14.7577 11.4223 14.8457 11.5166 14.9068 11.6295C14.9679 11.7425 15 11.8701 15 12C15 12.1299 14.9679 12.2575 14.9068 12.3705C14.8457 12.4834 14.7577 12.5777 14.6515 12.6442L11.0833 14.892C10.9747 14.9608 10.8507 14.9981 10.7239 14.9999C10.5972 15.0018 10.4722 14.9681 10.3619 14.9024C10.2516 14.8368 10.16 14.7414 10.0964 14.6263C10.0328 14.5111 9.9995 14.3802 10 14.247V9.75226Z\" fill=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-plugins": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M12 22V17\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M15 8V2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M17 8C17.2652 8 17.5196 8.10536 17.7071 8.29289C17.8946 8.48043 18 8.73478 18 9V13C18 14.0609 17.5786 15.0783 16.8284 15.8284C16.0783 16.5786 15.0609 17 14 17H10C8.93913 17 7.92172 16.5786 7.17157 15.8284C6.42143 15.0783 6 14.0609 6 13V9C6 8.73478 6.10536 8.48043 6.29289 8.29289C6.48043 8.10536 6.73478 8 7 8H17Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9 8V2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-remote": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M10.852 19.772L10.469 20.696\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M13.148 14.228L13.531 13.305\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M13.148 19.772C13.512 19.6212 13.8428 19.4003 14.1214 19.1217C14.4 18.8431 14.6211 18.5123 14.7719 18.1483C14.9227 17.7843 15.0003 17.3942 15.0003 17.0002C15.0003 16.6062 14.9228 16.216 14.772 15.852C14.6212 15.488 14.4003 15.1572 14.1217 14.8786C13.8431 14.6 13.5123 14.3789 13.1483 14.2281C12.7843 14.0773 12.3942 13.9997 12.0002 13.9997C11.6062 13.9997 11.216 14.0772 10.852 14.228L10.469 13.305\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M13.53 20.696L13.148 19.772C12.4128 20.0765 11.5868 20.0764 10.8517 19.7719C10.1165 19.4673 9.53247 18.8832 9.228 18.148C8.92353 17.4128 8.92358 16.5868 9.22814 15.8517C9.5327 15.1165 10.1168 14.5325 10.852 14.228\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M14.772 15.852L15.695 15.469\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M14.772 18.148L15.695 18.531\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4.2 15.1C3.51691 14.456 2.97033 13.6813 2.59278 12.8218C2.21522 11.9623 2.0144 11.0356 2.00227 10.0969C1.99014 9.15826 2.16694 8.22672 2.52216 7.35776C2.87738 6.48879 3.40376 5.70016 4.06998 5.03877C4.7362 4.37738 5.52865 3.85676 6.40017 3.50787C7.2717 3.15898 8.2045 2.98896 9.14307 3.00792C10.0816 3.02688 11.0068 3.23444 11.8635 3.61824C12.7203 4.00204 13.491 4.55425 14.13 5.242C14.8612 6.02802 15.4018 6.97167 15.71 8H17.5C18.4539 8.01286 19.379 8.32852 20.1418 8.90141C20.9046 9.4743 21.4655 10.2748 21.7437 11.1873C22.0219 12.0998 22.003 13.0771 21.6895 13.9781C21.3761 14.8791 20.7845 15.6572 20 16.2\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9.228 15.852L8.305 15.469\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M9.228 18.148L8.305 18.531\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-sync": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M3 12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.516 3.00947 16.931 3.99122 18.74 5.74L21 8\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21 3V8H16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M21 12C21 14.3869 20.0518 16.6761 18.364 18.364C16.6761 20.0518 14.3869 21 12 21C9.48395 20.9905 7.06897 20.0088 5.26 18.26L3 16\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M8 16H3V21\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-tmdb": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"2.75\" y=\"2.75\" width=\"18.5\" height=\"18.5\" rx=\"3.25\" stroke=\"white\" stroke-width=\"1.5\"/><text x=\"12\" y=\"11\" text-anchor=\"middle\" fill=\"white\" font-family=\"Quicksand, Inter, sans-serif\" font-weight=\"700\" font-size=\"7\" letter-spacing=\"0.77\">TM</text><text x=\"12\" y=\"17.5\" text-anchor=\"middle\" fill=\"white\" font-family=\"Quicksand, Inter, sans-serif\" font-weight=\"700\" font-size=\"7\" letter-spacing=\"0.77\">DB</text></svg>", "s-torrserver": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M4 2H20C21.1046 2 22 2.89543 22 4V8C22 9.10457 21.1046 10 20 10H4C2.89543 10 2 9.10457 2 8V4C2 2.89543 2.89543 2 4 2Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M4 14H20C21.1046 14 22 14.8954 22 16V20C22 21.1046 21.1046 22 20 22H4C2.89543 22 2 21.1046 2 20V16C2 14.8954 2.89543 14 4 14Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 6H6.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/><path d=\"M6 18H6.01\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "s-uafresh": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M4 22V4C4 3.84475 4.03614 3.69164 4.10557 3.55279C4.175 3.41393 4.2758 3.29315 4.4 3.2C5.43858 2.42107 6.70178 2 8 2C11 2 13 4 15.333 4C16.6663 4 17.6887 3.73333 18.4 3.2C18.5486 3.08857 18.7252 3.02072 18.9102 3.00404C19.0952 2.98736 19.2811 3.02252 19.4472 3.10557C19.6133 3.18863 19.753 3.31629 19.8507 3.47427C19.9483 3.63224 20 3.81429 20 4V14C20 14.1552 19.9639 14.3084 19.8944 14.4472C19.825 14.5861 19.7242 14.7069 19.6 14.8C18.5614 15.5789 17.2982 16 16 16C13 16 11 14 8 14C6.52412 14 5.10002 14.544 4 15.528\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "search-20": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.5 17.5L13.8833 13.8833M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g></svg>", "star-12": "<svg width=\"10.2648\" height=\"9.81143\" viewBox=\"0 0 10.2648 9.81143\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M4.68404 0.278717C4.86744 -0.0929054 5.39737 -0.0929061 5.58077 0.278717L6.77942 2.70745C6.85226 2.85502 6.99304 2.95731 7.15589 2.98097L9.83616 3.37044C10.2463 3.43003 10.41 3.93402 10.1133 4.22328L8.17381 6.11379C8.05597 6.22866 8.00219 6.39416 8.03001 6.55636L8.48785 9.22579C8.55791 9.63425 8.12919 9.94573 7.76238 9.75288L5.36508 8.49255C5.21941 8.41597 5.0454 8.41597 4.89973 8.49255L2.50243 9.75288C2.13562 9.94573 1.7069 9.63425 1.77695 9.2258L2.2348 6.55636C2.26262 6.39416 2.20884 6.22866 2.091 6.11379L0.151541 4.22329C-0.145218 3.93402 0.0185367 3.43003 0.428647 3.37044L3.10891 2.98097C3.27177 2.95731 3.41255 2.85502 3.48538 2.70745L4.68404 0.278717Z\" fill=\"white\"/></svg>", "star-16": "<svg width=\"12.9212\" height=\"12.3868\" viewBox=\"0 0 12.9212 12.3868\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M5.56385 0.557434C5.93066 -0.185812 6.99051 -0.185811 7.35732 0.557435L8.57906 3.03294C8.72472 3.32808 9.00628 3.53265 9.33199 3.57998L12.0639 3.97695C12.8841 4.09613 13.2116 5.1041 12.6181 5.68264L10.6413 7.60955C10.4056 7.83929 10.298 8.17029 10.3537 8.49468L10.8203 11.2155C10.9605 12.0324 10.103 12.6554 9.36939 12.2697L6.92593 10.9851C6.6346 10.8319 6.28657 10.8319 5.99524 10.9851L3.55177 12.2697C2.81815 12.6554 1.96071 12.0324 2.10083 11.2155L2.56749 8.49468C2.62312 8.17029 2.51558 7.83929 2.27989 7.60955L0.303081 5.68264C-0.290436 5.1041 0.0370749 4.09613 0.857295 3.97695L3.58918 3.57998C3.91489 3.53265 4.19645 3.32808 4.34211 3.03294L5.56385 0.557434Z\" fill=\"white\"/></svg>", "tab-bookmark": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M14.1667 2.5C14.6087 2.5 15.0326 2.67559 15.3452 2.98816C15.6577 3.30072 15.8333 3.72464 15.8333 4.16667V16.6667C15.8333 16.8126 15.7949 16.956 15.7221 17.0824C15.6492 17.2089 15.5444 17.314 15.4182 17.3872C15.292 17.4604 15.1487 17.4992 15.0028 17.4997C14.8569 17.5002 14.7134 17.4624 14.5867 17.39L10.8267 15.2417C10.5749 15.0978 10.29 15.0222 10 15.0222C9.71005 15.0222 9.42511 15.0978 9.17333 15.2417L5.41333 17.39C5.28662 17.4624 5.14312 17.5002 4.99718 17.4997C4.85125 17.4992 4.70801 17.4604 4.58179 17.3872C4.45556 17.314 4.35078 17.2089 4.27793 17.0824C4.20508 16.956 4.16671 16.8126 4.16667 16.6667V4.16667C4.16667 3.72464 4.34226 3.30072 4.65482 2.98816C4.96738 2.67559 5.39131 2.5 5.83333 2.5H14.1667Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "tab-home": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M2.5 8.33333C2.49994 8.09089 2.55278 7.85135 2.65482 7.63143C2.75687 7.41151 2.90566 7.2165 3.09083 7.06L8.92417 2.06C9.22499 1.80576 9.60613 1.66627 10 1.66627C10.3939 1.66627 10.775 1.80576 11.0758 2.06L16.9092 7.06C17.0943 7.2165 17.2431 7.41151 17.3452 7.63143C17.4472 7.85135 17.5001 8.09089 17.5 8.33333V15.8333C17.5 16.2754 17.3244 16.6993 17.0118 17.0118C16.6993 17.3244 16.2754 17.5 15.8333 17.5H4.16667C3.72464 17.5 3.30072 17.3244 2.98816 17.0118C2.67559 16.6993 2.5 16.2754 2.5 15.8333V8.33333Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "tab-search": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.5 17.5L13.8833 13.8833M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z\" stroke-width=\"1.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "tab-settings": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g><path d=\"M17.5 13.3333V6.66667C17.4997 6.3744 17.4225 6.08734 17.2763 5.8343C17.13 5.58126 16.9198 5.37114 16.6667 5.225L10.8333 1.89167C10.58 1.74539 10.2926 1.66838 10 1.66838C9.70744 1.66838 9.42003 1.74539 9.16667 1.89167L3.33333 5.225C3.08022 5.37114 2.86998 5.58126 2.72372 5.8343C2.57745 6.08734 2.5003 6.3744 2.5 6.66667V13.3333C2.5003 13.6256 2.57745 13.9127 2.72372 14.1657C2.86998 14.4187 3.08022 14.6289 3.33333 14.775L9.16667 18.1083C9.42003 18.2546 9.70744 18.3316 10 18.3316C10.2926 18.3316 10.58 18.2546 10.8333 18.1083L16.6667 14.775C16.9198 14.6289 17.13 14.4187 17.2763 14.1657C17.4225 13.9127 17.4997 13.6256 17.5 13.3333Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/><path d=\"M13.3333 10C13.3333 11.8409 11.8409 13.3333 10 13.3333C8.15905 13.3333 6.66667 11.8409 6.66667 10C6.66667 8.15905 8.15905 6.66667 10 6.66667C11.8409 6.66667 13.3333 8.15905 13.3333 10Z\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></g></svg>", "volume-2": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "volume-x": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 9l-6 6M16 9l6 6\" stroke=\"white\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"};
    var CSS = "html{overflow: hidden;height: 100%;}body.mobui{--mu-glass: rgba(41,41,41,0.32);--mu-glass-border: rgba(255,255,255,0.08);--mu-text-2: rgba(255,255,255,0.64);--mu-text-3: rgba(255,255,255,0.48);--mu-dark: #292929;--mu-bg: #33130e;--mu-safe-top: env(safe-area-inset-top,0px);--mu-safe-bottom: env(safe-area-inset-bottom,0px);--mu-head: 64px;--mu-sans: 'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;--mu-mono: 'Roboto Mono',ui-monospace,SFMono-Regular,Menlo,monospace;background: #120705 !important;font-family: var(--mu-sans);}body.mobui svg{display: block;}.mobui-bg{position: fixed;inset: 0;z-index: 0;pointer-events: none;background: var(--mu-bg);overflow: hidden;transition: background-color 0.6s;}.mobui-bg__img{position: absolute;left: 0;top: 0;width: 100%;height: 100vh;display: block;opacity: 0;transition: opacity 0.6s;will-change: transform;}.mobui-bg__img.ready{opacity: 1;}.mobui-bg__overlay{position: absolute;inset: 0;background: rgba(0,0,0,0.64);}body.mobui .background,body.mobui .navigation-bar,body.mobui .head__body{display: none !important;}body.mobui .wrap{position: relative;z-index: 1;}body.mobui .scroll--mask{-webkit-mask-image: none !important;mask-image: none !important;}.mobui-badge{display: inline-flex;align-items: center;padding: 3px 8px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 500 10px/12px var(--mu-mono);color: #fff;text-transform: uppercase;white-space: nowrap;}.mobui-badge--big{padding: 7px 12px;border-radius: 12px;font-size: 14px;line-height: 16px;}.mobui-rating{display: inline-flex;align-items: center;gap: 4px;padding: 3px 8px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}.mobui-rating svg{width: 12px;height: 12px;}.mobui-rating--big{padding: 7px 12px;border-radius: 12px;font-size: 14px;line-height: 16px;}.mobui-rating--big svg{width: 16px;height: 16px;}.mobui-sep{display: inline-block;flex-shrink: 0;width: 4px;height: 4px;border-radius: 2px;background: rgba(255,255,255,0.24);}.mobui-divider{flex-shrink: 0;height: 1px;background: rgba(255,255,255,0.08);}.mobui-btn{display: inline-flex;align-items: center;justify-content: center;gap: 12px;padding: 12px 24px;border-radius: 48px;font: 700 14px/16px var(--mu-mono);text-transform: uppercase;white-space: nowrap;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-btn--white{background: #fff;color: var(--mu-dark);}.mobui-btn--ghost{background: transparent;color: #fff;}.mobui-avatar{flex-shrink: 0;width: 40px;height: 40px;box-sizing: border-box;border-radius: 999px;border: 1px solid rgba(255,255,255,0.16);background: #404979;display: flex;align-items: center;justify-content: center;font: 400 20px/24px var(--mu-mono);color: #fff;}.mobui-chevron svg{width: 16px;height: 16px;}body.mobui .head{background: transparent !important;padding-top: var(--mu-safe-top);}.mobui-head{height: var(--mu-head);box-sizing: border-box;padding: 8px 12px;display: flex;align-items: center;justify-content: space-between;}.mobui-head__leading{display: flex;align-items: center;gap: 16px;min-width: 0;}.mobui-head__menu{flex-shrink: 0;width: 48px;height: 48px;border-radius: 999px;display: flex;align-items: center;justify-content: center;cursor: pointer;}.mobui-head__menu svg{width: 20px;height: 20px;}.mobui-head__titles{display: flex;flex-direction: column;gap: 4px;min-width: 0;}.mobui-head__sub{display: none;font: 600 12px/14px var(--mu-mono);color: var(--mu-text-3);white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-head--sub .mobui-head__sub{display: block;}.mobui-head__title{font: 400 24px/32px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-head__actions{display: flex;align-items: center;gap: 16px;flex-shrink: 0;}.mobui-head__bell{width: 40px;height: 40px;cursor: pointer;}.mobui-head__bell svg{width: 40px;height: 40px;}.mobui-head__bell:not(.has-new) circle{display: none;}.mobui-head__avatar{cursor: pointer;font-family: var(--mu-sans);font-weight: 500;line-height: 20px;}body.mobui .wrap__content{padding-top: calc(var(--mu-head) + var(--mu-safe-top)) !important;}body.mobui .activity__body>div>.scroll>.scroll__content{padding-top: 11px;padding-bottom: calc(112px + var(--mu-safe-bottom));}body.mobui .items-line{padding-bottom: 40px;}body.mobui .items-line__head{padding: 0 24px;margin-bottom: 16px;display: flex;align-items: center;justify-content: space-between;min-height: 32px;}body.mobui .items-line__title{font: 500 20px/24px var(--mu-sans) !important;color: #fff;opacity: 1 !important;}body.mobui .items-line__title .full-person{display: block !important;width: auto !important;margin: 0 !important;padding: 0 !important;background: none !important;box-shadow: none !important;}body.mobui .items-line__title .full-person__photo{display: none !important;}body.mobui .items-line__title .full-person__body{padding: 0 !important;margin: 0 !important;}body.mobui .items-line__title .full-person__name{font: 500 20px/24px var(--mu-sans) !important;color: #fff !important;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;padding: 0 !important;margin: 0 !important;}body.mobui .items-line__title{min-width: 0;flex: 1;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}body.mobui .items-line__more{flex-shrink: 0;margin-left: 16px;}body.mobui .items-line .card-more{display: none !important;}body.mobui .items-line__more{display: flex;align-items: center;gap: 4px;padding: 7px 5px 7px 12px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 400 14px/16px var(--mu-mono);color: #fff;height: auto;}body.mobui .items-line__more.focus,body.mobui .items-line__more.hover{background: rgba(255,255,255,0.16);color: #fff;}body.mobui .items-line .scroll{padding: 0;}body.mobui .items-line .scroll__content{padding: 0;}body.mobui .items-line .scroll__body{display: flex;gap: 16px;padding: 0 24px;width: max-content;}body.mobui .items-line .scroll>.scroll__content>.scroll__body::after{display: none !important;}body.mobui .card.mobui-card-el{width: 160px !important;margin: 0 !important;flex-shrink: 0;display: flex;flex-direction: column;gap: 8px;padding: 0 !important;}body.mobui .card.mobui-card-el .card__view{width: 100%;height: 240px;padding-bottom: 0 !important;margin-bottom: 0;border-radius: 12px;position: relative;overflow: hidden;}body.mobui .card.mobui-card-el .card__view::after{content: '';position: absolute;inset: 0;border-radius: 12px;border: 1px solid rgba(255,255,255,0.16);box-shadow: inset 0 1px 2px rgba(255,255,255,0.16),inset 0 4px 16px rgba(0,0,0,0.08);pointer-events: none;z-index: 3;}body.mobui .card.mobui-card-el .card__img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 12px;background-color: rgba(255,255,255,0.06);}body.mobui .card.mobui-card-el.focus .card__view::after,body.mobui .card.mobui-card-el.hover .card__view::after{border-color: rgba(255,255,255,0.48);}body.mobui .card.mobui-card-el .card__view::before{display: none !important;}body.mobui .card.mobui-card-el .card__vote,body.mobui .card.mobui-card-el .card__type,body.mobui .card.mobui-card-el .card__quality,body.mobui .card.mobui-card-el .card__age{display: none !important;}body.mobui .card.mobui-card-el .card__icons{top: auto;bottom: 8px;right: 8px;left: auto;z-index: 2;}.mobui-badges{position: absolute;left: 8px;top: 8px;display: flex;gap: 4px;z-index: 2;}.mobui-card__rating{position: absolute;left: 8px;bottom: 8px;z-index: 2;}body.mobui .card.mobui-card-el .card__title{font: 600 16px/20px var(--mu-sans) !important;color: #fff;margin: 0;padding: 0;max-height: 40px;overflow: hidden;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;white-space: normal;}.mobui-meta{display: flex;align-items: center;gap: 8px;font: 500 12px/14px var(--mu-mono);color: var(--mu-text-2);white-space: nowrap;overflow: hidden;}.mobui-meta:empty{display: none;}.mobui-meta-row{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-meta-row .mobui-meta{min-width: 0;}.mobui-time{display: flex;align-items: center;gap: 6px;flex-shrink: 0;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}body.mobui .card.mobui-card-el.card--collection .card__view{height: auto;}body.mobui .items-line.mobui-hero-source,body.mobui .items-line.mobui-hidden-line{display: none !important;}body.mobui .mobui-line--wide .card__icons{display: none !important;}body.mobui .mobui-line--wide .card.mobui-card-el{width: 240px !important;}body.mobui .mobui-line--wide .card.mobui-card-el .card__view{height: 136px;}.mobui-wide-img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 12px;z-index: 1;opacity: 0;transition: opacity 0.25s;}.mobui-wide-img.loaded{opacity: 1;}body.mobui .mobui-line--wide .card__img{opacity: 0;}.mobui-wide-logo{position: absolute;left: 50%;top: 50%;max-width: 196px;max-height: 40px;width: auto;height: auto;object-fit: contain;transform: translate(-50%,-50%);z-index: 2;opacity: 0;pointer-events: none;transition: opacity 0.25s;}.mobui-wide-logo.loaded{opacity: 1;}.mobui-wide-logo{z-index: 3;}.mobui-wide-logo.mobui-wide-logo--light{-webkit-filter: brightness(0) invert(1);filter: brightness(0) invert(1);}.mobui-has-progress .mobui-card__rating{bottom: 22px;}.mobui-wide-watch{position: absolute;right: 12px;bottom: 11px;z-index: 3;display: flex;align-items: center;gap: 4px;}.mobui-has-progress .mobui-wide-watch{bottom: 25px;}.mobui-wide-watch--series{gap: 8px;}.mobui-wide-watch svg{width: 16px;height: 16px;}.mobui-wide-watch__text{display: flex;align-items: center;gap: 6px;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}.mobui-progress{position: absolute;left: 8px;right: 8px;bottom: 8px;height: 4px;border-radius: 4px;background: rgba(255,255,255,0.24);-webkit-backdrop-filter: blur(8px);backdrop-filter: blur(8px);overflow: hidden;z-index: 2;}.mobui-progress>div{height: 100%;background: #fff;border-radius: 4px;}.mobui-title-row{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-title-row .card__title{-webkit-line-clamp: 1 !important;min-width: 0;}.mobui-episode{display: flex;align-items: center;gap: 8px;flex-shrink: 0;}.mobui-episode svg{width: 16px;height: 16px;}.mobui-episode__text,.mobui-notice__episode{display: flex;align-items: center;gap: 6px;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;}.mobui-hero{margin-bottom: 38px;}.mobui-hero{overflow: hidden;}.mobui-hero__track{display: flex;touch-action: pan-y;transition: transform 0.45s cubic-bezier(0.22,0.61,0.36,1);will-change: transform;}.mobui-hero__track.dragging{transition: none;}.mobui-hero__slide{flex: 0 0 100%;box-sizing: border-box;padding: 0 24px 24px;}.mobui-hero__poster{position: relative;width: 100%;aspect-ratio: 354 / 532;border-radius: 24px;background: rgba(255,255,255,0.06);}.mobui-hero__shadow{position: absolute;left: 16px;right: 16px;bottom: 4px;height: 31.2%;border-radius: 16px;background: #d9d9d9;box-shadow: 0 8px 24px rgba(0,0,0,0.56);z-index: -1;pointer-events: none;}.mobui-hero__poster>img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 24px;}.mobui-hero__poster::after{content: '';position: absolute;inset: 0;border-radius: 24px;box-shadow: inset 0 2px 4px rgba(255,255,255,0.2),inset 0 4px 16px rgba(0,0,0,0.08);pointer-events: none;}.mobui-hero__poster::before{content: '';position: absolute;inset: 0;z-index: 1;border-radius: 24px;border: 1px solid rgba(255,255,255,0.48);mix-blend-mode: overlay;pointer-events: none;}.mobui-hero__badges{position: absolute;left: 20px;top: 20px;display: flex;gap: 8px;z-index: 2;}.mobui-hero__rating{position: absolute;right: 20px;top: 20px;z-index: 2;}.mobui-hero__bottom{position: absolute;left: 20px;right: 20px;bottom: 20px;display: flex;align-items: center;justify-content: space-between;z-index: 2;}.mobui-hero__watch{width: 180px;box-sizing: border-box;padding: 14px 24px;}.mobui-hero__watch svg{width: 10px;height: 16px;}.mobui-hero__actions{display: flex;align-items: center;gap: 8px;padding: 5px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-hero__book,.mobui-hero__add{width: 32px;height: 32px;box-sizing: border-box;border-radius: 16px;border: 1px solid transparent;display: flex;align-items: center;justify-content: center;cursor: pointer;-webkit-tap-highlight-color: transparent;transition: background 0.15s,border-color 0.15s;}.mobui-hero__book svg,.mobui-hero__add svg{width: 16px;height: 16px;}.mobui-hero__book:active,.mobui-hero__add:active{background: rgba(255,255,255,0.08);border-color: rgba(255,255,255,0.16);}.mobui-hero__book.on path{fill: #fff;}.mobui-hero__div{width: 1px;height: 16px;background: rgba(255,255,255,0.16);}.mobui-hero__pager{display: flex;align-items: center;gap: 12px;width: max-content;margin: 0 auto;padding: 8px 13px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-hero__dots{display: flex;align-items: center;gap: 12px;}.mobui-hero__dot{width: 6px;height: 6px;border-radius: 4px;background: rgba(255,255,255,0.48);transition: width 0.3s,background 0.3s;cursor: pointer;}.mobui-hero__dot{position: relative;overflow: hidden;}.mobui-hero__dot.active{width: 32px;}.mobui-hero__dot::after{content: '';position: absolute;left: 0;top: 0;bottom: 0;width: 0;border-radius: 4px;background: #fff;}.mobui-hero__dot.active.run::after{animation: mobui-dot-fill 7s linear forwards;}.mobui-hero.holding .mobui-hero__dot.active.run::after{animation-play-state: paused;}.mobui-hero.paused .mobui-hero__dot.active::after{width: 100%;}@keyframes mobui-dot-fill{from{width: 0;}to{width: 100%;}}.mobui-hero__pause{width: 16px;height: 16px;cursor: pointer;}.mobui-hero__pause svg{width: 16px;height: 16px;}.mobui-hero__pause svg + svg{display: none;}.mobui-hero.paused .mobui-hero__pause svg{display: none;}.mobui-hero.paused .mobui-hero__pause svg + svg{display: block;}.mobui-tabbar{position: fixed;left: 16px;right: 16px;bottom: 24px;z-index: 60;display: flex;align-items: center;gap: 8px;}.mobui-tabbar__back{display: none;flex-shrink: 0;width: 56px;height: 56px;box-sizing: border-box;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);box-shadow: 0 8px 30px rgba(0,0,0,0.28);align-items: center;justify-content: center;cursor: pointer;}.mobui-tabbar__back svg{width: 24px;height: 24px;}.mobui-tabbar.with-back .mobui-tabbar__back{display: flex;}.mobui-tabbar__tabs{flex: 1;display: flex;padding: 3px 4px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);filter: drop-shadow(0 8px 15px rgba(0,0,0,0.28));}.mobui-tab{flex: 1 0 0;min-width: 0;height: 48px;border-radius: 24px;display: flex;flex-direction: column;align-items: center;justify-content: center;gap: 4px;color: var(--mu-text-2);cursor: pointer;-webkit-tap-highlight-color: transparent;transition: background 0.2s,color 0.2s;}.mobui-tab__icon svg{width: 20px;height: 20px;}.mobui-tab__label{font: 700 10px/12px var(--mu-mono);text-transform: uppercase;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;max-width: 100%;}.mobui-tab.active{background: #fff;color: var(--mu-dark);}body.player--viewing .mobui-tabbar,body.player--viewing .mobui-head,body.mobui-player-open .mobui-tabbar,body.mobui-player-open .mobui-head,body.mobui-player-open .mobui-drawer,body.mobui-player-open .mobui-sheet,body.mobui-drawer-open .mobui-tabbar,body.mobui-sheet-open .mobui-tabbar,body.settings--open .mobui-tabbar,body.selectbox--open .mobui-tabbar,body.keyboard-input--visible .mobui-tabbar{display: none;}.mobui-drawer,.mobui-sheet{position: fixed;inset: 0;z-index: 70;visibility: hidden;pointer-events: none;}.mobui-drawer.open,.mobui-sheet.open{visibility: visible;pointer-events: auto;}.mobui-drawer__scrim,.mobui-sheet__scrim{position: absolute;inset: 0;background: rgba(0,0,0,0.64);opacity: 0;transition: opacity 0.25s;}.mobui-drawer.open .mobui-drawer__scrim,.mobui-sheet.open .mobui-sheet__scrim{opacity: 1;}.mobui-drawer__panel{position: absolute;left: 0;top: 0;bottom: 0;width: 296px;max-width: 86vw;box-sizing: border-box;padding: calc(var(--mu-safe-top) + 12px) 8px calc(var(--mu-safe-bottom) + 16px);border-right: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 8px 30px rgba(0,0,0,0.28);transform: translateX(-100%);transition: transform 0.25s ease;display: flex;flex-direction: column;}.mobui-drawer.open .mobui-drawer__panel{transform: none;}.mobui-drawer__body,.mobui-edit{flex: 1;min-height: 0;overflow-y: auto;-webkit-overflow-scrolling: touch;display: flex;flex-direction: column;gap: 12px;scrollbar-width: none;}.mobui-drawer__body{margin: 0 -8px;padding: 0 8px;}.mobui-drawer__body::-webkit-scrollbar,.mobui-edit::-webkit-scrollbar{display: none;}.mobui-drawer__body>.mobui-divider{margin: 0 8px;}.mobui-profile{display: flex;align-items: center;gap: 16px;padding: 11px 8px;border-radius: 24px;}.mobui-profile__name{font: 600 16px/20px var(--mu-sans);color: #fff;}.mobui-avatar--img{overflow: hidden;background: #2a2c30;}.mobui-avatar--img img{width: 100%;height: 100%;object-fit: cover;display: block;}.mobui-profiles:empty{display: none;}.mobui-profiles__box{display: flex;flex-direction: column;gap: 16px;padding: 8px;}.mobui-profiles__title{font: 500 12px/14px var(--mu-mono);color: rgba(255,255,255,0.48);text-transform: uppercase;}.mobui-profiles__row{display: flex;gap: 16px;margin: 0 -16px;padding: 0 16px;overflow-x: auto;overflow-y: hidden;-webkit-overflow-scrolling: touch;overscroll-behavior-x: contain;touch-action: pan-x;scrollbar-width: none;}.mobui-profiles__row::-webkit-scrollbar{display: none;}.mobui-profiles__item{flex-shrink: 0;width: 48px;display: flex;flex-direction: column;align-items: center;gap: 8px;cursor: pointer;}.mobui-profiles__pic{position: relative;width: 48px;height: 48px;}.mobui-profiles__avatar.mobui-avatar{width: 48px;height: 48px;padding: 0 8px;background: #606eb7;font: 500 24px/32px var(--mu-sans);}.mobui-profiles__avatar.mobui-avatar--img{padding: 0;background: transparent;}.mobui-profiles__item.active .mobui-profiles__avatar{border-color: transparent;-webkit-mask: radial-gradient(circle at 40px 8px,transparent 10.5px,#000 11px);mask: radial-gradient(circle at 40px 8px,transparent 10.5px,#000 11px);}.mobui-profiles__check{position: absolute;top: 0;right: 0;width: 16px;height: 16px;}.mobui-profiles__check svg{width: 16px;height: 16px;display: block;}.mobui-profiles__add{width: 48px;height: 48px;box-sizing: border-box;border-radius: 999px;background: rgba(255,255,255,0.08);border: 1px solid rgba(255,255,255,0.06);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);display: flex;align-items: center;justify-content: center;}.mobui-profiles__add svg{width: 24px;height: 24px;display: block;}.mobui-profiles__name{width: 64px;margin: 0 -8px;font: 500 12px/14px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;text-align: center;}.mobui-drawer .menu{width: auto !important;padding: 0 !important;margin: 0 !important;display: flex;flex-direction: column;gap: 12px;}.mobui-drawer .menu__case{padding: 0 !important;margin: 0 !important;}.mobui-drawer .menu__list{padding: 0 !important;margin: 0 !important;list-style: none;}.mobui-drawer .menu__split{height: 1px;margin: 0 8px;padding: 0;background: rgba(255,255,255,0.08);border: 0;}.mobui-drawer .menu__item{display: flex !important;align-items: center;gap: 16px;padding: 11px 15px !important;margin: 0 !important;border: 1px solid transparent;border-radius: 16px !important;background: transparent !important;color: #fff !important;box-shadow: none !important;transform: none !important;cursor: pointer;}.mobui-drawer .menu .menu__item.hidden{display: none !important;}.mobui-drawer .menu__item.mobui-active{background: #fff !important;color: #292929 !important;}.mobui-drawer .menu__item.mobui-active .menu__text,.mobui-drawer .menu__item.mobui-active .menu__ico{color: #292929 !important;}.mobui-drawer .menu__item.mobui-active .menu__ico svg:not([viewBox=\"0 0 24 24\"]){color: #292929;}.mobui-drawer .menu__item .menu__ico [stroke]{stroke: currentColor !important;}.mobui-drawer .menu__item:not(.mobui-active):active,.mobui-drawer .menu__item.mobui-pressed:not(.mobui-active){background: rgba(255,255,255,0.08) !important;border-color: rgba(255,255,255,0.06);}.mobui-drawer .menu__ico{flex-shrink: 0;width: 24px !important;height: 24px !important;margin: 0 !important;display: flex;align-items: center;justify-content: center;}.mobui-drawer .menu__ico svg,.mobui-drawer .menu__ico img{width: 24px !important;height: 24px !important;}.mobui-drawer .menu__ico svg:not([viewBox=\"0 0 24 24\"]){width: 22px !important;height: 22px !important;color: #fff;fill: currentColor;}.mobui-drawer .menu__text{font: 500 16px/20px var(--mu-sans) !important;color: #fff !important;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;padding: 0 !important;margin: 0 !important;opacity: 1 !important;}.mobui-edit{display: none;}.mobui-drawer.editing .mobui-drawer__body{display: none;}.mobui-drawer.editing .mobui-edit{display: flex;}.mobui-edit{margin: 0 -4px;padding: 0 4px;}.mobui-edit__head{padding: 11px 16px;font: 500 20px/24px var(--mu-sans);color: #fff;}.mobui-edit__list{position: relative;}.mobui-edit-item{position: relative;height: 48px;box-sizing: border-box;padding: 12px 16px;border-radius: 16px;border: 1px solid transparent;display: flex;align-items: center;justify-content: space-between;-webkit-user-select: none;user-select: none;cursor: pointer;background: transparent;}.mobui-edit-item__content{display: flex;align-items: center;gap: 16px;min-width: 0;}.mobui-edit-item__check{width: 16px;height: 16px;flex-shrink: 0;}.mobui-edit-item__check svg{width: 17.5px;height: 17.5px;margin: -0.75px;}.mobui-edit-item__check svg + svg{display: none;}.mobui-edit-item:not(.checked) .mobui-edit-item__check svg{display: none;}.mobui-edit-item:not(.checked) .mobui-edit-item__check svg + svg{display: block;}.mobui-edit-item__main{display: flex;align-items: center;gap: 12px;min-width: 0;}.mobui-edit-item:not(.checked) .mobui-edit-item__main{opacity: 0.5;}.mobui-edit-item__icon{width: 24px;height: 24px;flex-shrink: 0;display: flex;align-items: center;justify-content: center;}.mobui-edit-item__icon svg{width: 24px;height: 24px;}.mobui-edit-item__icon svg:not([viewBox=\"0 0 24 24\"]){width: 22px;height: 22px;color: #fff;fill: currentColor;}.mobui-edit-item__name{font: 500 16px/20px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-edit-item__handle{width: 40px;height: 48px;margin: -12px -16px -12px 0;display: flex;align-items: center;justify-content: center;flex-shrink: 0;touch-action: none;cursor: grab;}.mobui-edit-item__handle svg{width: 16px;height: 16px;}.mobui-edit-item.dragging{z-index: 5;margin: 0 -4px;background: rgba(255,255,255,0.14);border-color: rgba(255,255,255,0.32);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);filter: drop-shadow(0 2px 3px rgba(0,0,0,0.25)) drop-shadow(0 12px 14px rgba(0,0,0,0.45));transition: none;}.mobui-edit-item.dragging .mobui-edit-item__handle{cursor: grabbing;}.mobui-edit__buttons{display: flex;flex-shrink: 0;margin-top: 12px;padding: 0 16px 24px;gap: 16px;align-items: center;}.mobui-edit__done{width: 132px;box-sizing: border-box;}body.mobui .settings__layer{background: rgba(0,0,0,0.64) !important;}body.mobui .settings__content{top: 0 !important;bottom: 0 !important;left: auto !important;right: 0 !important;width: 296px !important;max-width: 86vw;height: 100% !important;max-height: none !important;box-sizing: border-box;padding: calc(var(--mu-safe-top) + 12px) 8px var(--mu-safe-bottom) !important;border-radius: 0 !important;border-left: 1px solid var(--mu-glass-border);background: var(--mu-glass) !important;-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 8px 30px rgba(0,0,0,0.28);transform: translate3d(100%,0,0) !important;transition: transform 0.25s ease !important;-webkit-animation: none !important;animation: none !important;display: flex !important;flex-direction: column;overflow: hidden !important;}body.mobui.settings--open .settings__content{transform: translate3d(0,0,0) !important;}body.mobui .settings__head{flex-shrink: 0;}body.mobui .settings__body{flex: 1;min-height: 0;overflow: hidden;position: relative;}body.mobui .settings__body>.scroll{height: 100% !important;max-height: none !important;overflow-y: auto !important;-webkit-overflow-scrolling: touch;overscroll-behavior: contain;}body.mobui .settings__head{padding: 11px 16px !important;margin-bottom: 12px;background: transparent !important;}body.mobui .settings__title{font: 500 20px/24px var(--mu-sans) !important;color: #fff;}body.mobui .settings__body .scroll{max-height: none !important;}body.mobui .settings__body .scroll__content{padding: 0 0 24px !important;}body.mobui .settings-folder{display: flex !important;align-items: center;gap: 16px;height: 48px;box-sizing: border-box;padding: 12px 16px !important;margin: 0 !important;border-radius: 16px !important;background: transparent !important;border: 1px solid transparent;}body.mobui .settings-folder.focus,body.mobui .settings-folder.hover{background: rgba(255,255,255,0.08) !important;border-color: rgba(255,255,255,0.24);}body.mobui .settings-folder__icon{flex-shrink: 0;width: 24px !important;height: 24px !important;margin: 0 !important;display: flex;align-items: center;justify-content: center;}body.mobui .settings-folder__icon>svg,body.mobui .settings-folder__icon>img{width: 22px !important;height: 22px !important;}body.mobui .settings-folder__icon>svg[width=\"24\"]{width: 24px !important;height: 24px !important;}body.mobui .settings-folder__name{flex: 1;min-width: 0;font: 500 16px/20px var(--mu-sans) !important;color: #fff !important;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}body.mobui .settings-folder .mobui-chevron{flex-shrink: 0;}.mobui-settings-divider{margin: 12px 8px;}body.mobui .settings-param,body.mobui .settings-param-title{padding-left: 16px !important;padding-right: 16px !important;border-radius: 16px !important;}body.mobui .settings-param__name{font: 500 16px/20px var(--mu-sans) !important;}body.mobui .settings-param__value{font: 500 12px/16px var(--mu-mono) !important;color: var(--mu-text-2) !important;}body.mobui .settings-param__descr{font: 400 12px/18px var(--mu-sans) !important;color: var(--mu-text-2) !important;}body.mobui .settings-param-title>span{font: 500 12px/16px var(--mu-mono) !important;text-transform: uppercase;color: var(--mu-text-3) !important;}body.mobui .settings-param.focus,body.mobui .settings-param.hover{background: rgba(255,255,255,0.08) !important;}body.mobui .main-search{background: transparent !important;z-index: 30;}body.mobui.search--open .wrap,body.mobui.search--open .head{display: none !important;}body.mobui .main-search>.scroll>.scroll__content{padding: calc(var(--mu-safe-top) + 8px) 0 0 !important;}body.mobui .main-search>.scroll>.scroll__content>.scroll__body{padding-bottom: calc(112px + var(--mu-safe-bottom)) !important;}body.mobui .main-search .head-backward{padding: 16px 24px 16px !important;margin: 0 !important;background: transparent !important;height: auto;display: block !important;}body.mobui .main-search .head-backward__button{display: none !important;}body.mobui .main-search .head-backward__title{font: 400 24px/32px var(--mu-sans) !important;color: #fff;text-align: left !important;padding: 0 !important;margin: 0 !important;}body.mobui .search__body{padding: 0 !important;display: flex;flex-direction: column;gap: 24px;margin-top: 16px;}body.mobui .search__body>div:empty{display: none;}body.mobui .search__input{display: none !important;}body.mobui .search__keypad{padding: 0 24px !important;margin: 0 !important;}body.mobui .search__keypad .simple-keyboard{padding: 0 !important;background: none !important;}body.mobui .main-search .simple-keyboard-buttons{display: none !important;}.mobui-search-field{display: flex;align-items: center;gap: 12px;padding: 11px 16px;border-radius: 16px;border: 1px solid rgba(255,255,255,0.16);background: rgba(255,255,255,0.08);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);}.mobui-search-field__icon,.mobui-search-field__icon svg{width: 20px;height: 20px;flex-shrink: 0;}body.mobui .mobui-search-field .simple-keyboard-input{flex: 1;min-width: 0;height: 24px !important;padding: 0 !important;margin: 0 !important;border: 0 !important;border-radius: 0 !important;background: transparent !important;box-shadow: none !important;outline: none;font: 400 16px/24px var(--mu-sans) !important;color: #fff !important;}body.mobui .mobui-search-field .simple-keyboard-input::placeholder{color: var(--mu-text-3);opacity: 1;}.mobui-search-field__clear{display: none;width: 24px;height: 24px;flex-shrink: 0;border-radius: 999px;background: rgba(255,255,255,0.12);align-items: center;justify-content: center;cursor: pointer;}.mobui-search-field__clear svg{width: 16px;height: 16px;}.mobui-search-field.filled .mobui-search-field__clear{display: flex;}body.mobui .search__history,body.mobui .search__sources{padding: 0 !important;margin: 0 !important;}body.mobui .search__history .scroll__body,body.mobui .search__sources .scroll__body{display: flex;gap: 8px;padding: 0 24px !important;width: max-content;}body.mobui .search__history .scroll,body.mobui .search__sources .scroll,body.mobui .search__history .scroll__content,body.mobui .search__sources .scroll__content{padding: 0 !important;}body.mobui .search-history-empty{display: none !important;}body.mobui .search-history-key{margin: 0 !important;padding: 8px 14px 8px 12px !important;border-radius: 12px !important;border: 1px solid rgba(255,255,255,0.16);background: rgba(255,255,255,0.08) !important;-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);color: #fff !important;}body.mobui .search-history-key>div{display: flex;align-items: center;gap: 8px;font: 400 14px/20px var(--mu-sans) !important;padding: 0 !important;}body.mobui .search-history-key::before,body.mobui .search-history-key>div::before{display: none !important;}.mobui-clock svg{width: 16px;height: 16px;}body.mobui .search-history-key.focus,body.mobui .search-history-key.hover{background: rgba(255,255,255,0.16) !important;}body.mobui .search-source{display: flex !important;align-items: center;gap: 8px;margin: 0 !important;padding: 7px 16px !important;height: 34px !important;min-height: 0 !important;box-sizing: border-box;border-radius: 999px !important;border: 1px solid rgba(255,255,255,0.16);background: rgba(255,255,255,0.08) !important;-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);color: var(--mu-text-2) !important;}body.mobui .search-source__tab{font: 500 12px/16px var(--mu-mono) !important;text-transform: uppercase;color: inherit !important;white-space: nowrap;}body.mobui .search-source__count{margin: 0 -10px 0 0 !important;line-height: 16px !important;padding: 2px 8px !important;min-width: 0;height: auto;border-radius: 999px !important;background: rgba(255,255,255,0.12) !important;font: 500 12px/16px var(--mu-mono) !important;color: #fff !important;}body.mobui .search-source__count.mobui-empty{display: none !important;}body.mobui .search-source.active{background: #fff !important;border-color: #fff;color: var(--mu-dark) !important;}body.mobui .search-source.active .search-source__count{background: var(--mu-dark) !important;color: #fff !important;}body.mobui .search__results{padding: 0 !important;margin: 0 !important;}body.mobui .search__results .items-line{padding-bottom: 40px;}body.mobui .search-looking,body.mobui .search__results .broadcast__text{padding: 0 24px !important;font: 400 14px/20px var(--mu-sans) !important;color: var(--mu-text-2) !important;}.mobui-sheet__surface{position: absolute;left: 0;right: 0;bottom: 0;height: calc(100% - 328px);min-height: 60%;max-height: 100%;box-sizing: border-box;border-radius: 32px 32px 0 0;border: 1px solid var(--mu-glass-border);border-bottom: 0;background: var(--mu-glass);-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 0 24px rgba(0,0,0,0.32);transform: translateY(100%);transition: transform 0.3s ease;display: flex;flex-direction: column;}.mobui-sheet.open .mobui-sheet__surface{transform: none;}.mobui-sheet__head{flex-shrink: 0;display: flex;align-items: center;justify-content: space-between;padding: 18px 16px 18px 24px;}.mobui-sheet__title{font: 400 24px/32px var(--mu-sans);color: #fff;}.mobui-sheet__close{width: 44px;height: 44px;box-sizing: border-box;border-radius: 999px;border: 1px solid rgba(255,255,255,0.06);background: rgba(255,255,255,0.08);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);display: flex;align-items: center;justify-content: center;cursor: pointer;}.mobui-sheet__close svg{width: 24px;height: 24px;}.mobui-sheet__list{flex: 1;min-height: 0;overflow-y: auto;-webkit-overflow-scrolling: touch;padding: 0 24px calc(24px + var(--mu-safe-bottom));display: flex;flex-direction: column;gap: 16px;}.mobui-sheet__empty{padding: 24px 0;font: 400 14px/20px var(--mu-sans);color: var(--mu-text-2);}.mobui-notice{display: flex;gap: 16px;align-items: stretch;cursor: pointer;}.mobui-notice__poster{position: relative;flex-shrink: 0;width: 96px;height: 144px;box-sizing: border-box;padding: 4px;border-radius: 8px;border: 0;box-shadow: 0 4px 8px rgba(0,0,0,0.24);background: rgba(255,255,255,0.06);display: flex;flex-direction: column;justify-content: flex-end;align-items: flex-start;overflow: hidden;isolation: isolate;}.mobui-notice__poster img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;border-radius: 8px;}.mobui-notice__poster::after{content: '';position: absolute;inset: 0;border-radius: inherit;pointer-events: none;border: 1px solid rgba(255,255,255,0.16);mix-blend-mode: overlay;}.mobui-notice__poster::before{content: '';position: absolute;inset: 0;z-index: 1;border-radius: inherit;pointer-events: none;box-shadow: inset 0 2px 2px rgba(255,255,255,0.16),inset 0 4px 16px rgba(0,0,0,0.08);}.mobui-notice__poster img{z-index: 0;}.mobui-notice__poster::after{z-index: 2;}.mobui-notice__poster .mobui-rating{position: relative;z-index: 3;}.mobui-notice__info{flex: 1;min-width: 0;display: flex;flex-direction: column;gap: 12px;}.mobui-notice__top{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-notice__badges{display: flex;gap: 4px;}.mobui-notice__date{font: 500 12px/14px var(--mu-mono);color: var(--mu-text-3);text-transform: uppercase;white-space: nowrap;}.mobui-notice__content{flex: 1;min-height: 0;display: flex;flex-direction: column;gap: 12px;}.mobui-notice__title{font: 400 20px/24px var(--mu-sans);color: #fff;}.mobui-notice__descr{font: 400 12px/18px var(--mu-sans);color: var(--mu-text-2);overflow: hidden;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;}.mobui-notice__descr .notice__footer{display: none;}body.mobui .player-info{padding-top: var(--mu-safe-top) !important;}body.mobui .player-panel{padding-bottom: var(--mu-safe-bottom) !important;}body.mobui .selectbox__content,body.mobui .modal__content{padding-bottom: var(--mu-safe-bottom);}.mobui-toast{position: fixed;left: 16px;right: 16px;bottom: 96px;z-index: 61;display: flex;align-items: center;gap: 8px;padding: 6px 16px 6px 8px;box-sizing: border-box;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);filter: drop-shadow(0 8px 15px rgba(0,0,0,0.28));color: #fff;font-size: 15px;line-height: 20px;opacity: 0;transform: translateY(12px);pointer-events: none;transition: opacity 0.25s,transform 0.25s;}.mobui-toast.show{opacity: 1;transform: none;pointer-events: auto;}.mobui-toast__icon{display: flex;align-items: center;justify-content: center;width: 40px;height: 40px;flex-shrink: 0;}.mobui-toast svg{width: 40px;height: 40px;flex-shrink: 0;}.mobui-toast__icon--sm{border-radius: 50%;background: rgba(255,255,255,0.08);}.mobui-toast__icon--sm svg{width: 16px;height: 16px;}.mobui-toast__icon--sm path{fill: #fff;}.mobui-toast__text{min-width: 0;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;}body.mobui-sheet-open .mobui-toast,body.player--viewing .mobui-toast,body.mobui-player-open .mobui-toast{display: none;}body.mobui .selectbox__layer{background: rgba(0,0,0,0.64);-webkit-backdrop-filter: none !important;backdrop-filter: none !important;}body.mobui .selectbox__content{box-sizing: border-box;border: 0 !important;background: var(--mu-glass) !important;-webkit-backdrop-filter: blur(32px);backdrop-filter: blur(32px);box-shadow: 0 0 24px rgba(0,0,0,0.32);padding-bottom: calc(16px + var(--mu-safe-bottom));font-size: 16px;}@media screen and (max-width: 480px){body.mobui .selectbox__content{left: 0 !important;right: 0 !important;width: auto !important;max-height: calc(100% - var(--mu-safe-top) - 64px);border-radius: 32px 32px 0 0 !important;}}@media screen and (min-width: 481px){body.mobui .selectbox__content{top: 0 !important;bottom: auto !important;height: 100% !important;max-height: none;width: 296px !important;max-width: 86vw;border-radius: 0 !important;padding-top: calc(var(--mu-safe-top) + 12px);padding-right: env(safe-area-inset-right,0px);padding-bottom: var(--mu-safe-bottom);box-shadow: 0 8px 30px rgba(0,0,0,0.28);}body.mobui .selectbox__content .mobui-sheet__border{border: 0;border-left: 1px solid var(--mu-glass-border);border-radius: 0;}body.mobui .selectbox__content{display: flex !important;flex-direction: column;overflow: hidden;}body.mobui .selectbox__head{flex-shrink: 0;}body.mobui .selectbox__body{flex: 1 1 auto;height: auto !important;min-height: 0;}body.mobui .selectbox__body>*{min-height: 0;}}body.mobui .selectbox__content::after{display: none !important;}body.mobui .mobui-sheet__border{position: absolute;inset: 0;z-index: 50;border: 1px solid var(--mu-glass-border);border-bottom: 0;border-radius: inherit;pointer-events: none;-webkit-transform: translateZ(0);transform: translateZ(0);}body.mobui .selectbox__head{display: flex;align-items: center;justify-content: space-between;gap: 16px;padding: 18px 16px 18px 24px !important;}body.mobui .selectbox__title{font: 400 24px/32px var(--mu-sans) !important;color: #fff;min-width: 0;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;}body.mobui .selectbox__head .mobui-sheet__close{flex-shrink: 0;}body.mobui .selectbox-item{margin: 0 8px;padding: 12px 16px !important;border-radius: 16px;border: 1px solid transparent;background: transparent !important;color: #fff !important;transform: none !important;}body.mobui .selectbox-item.focus,body.mobui .selectbox-item:active{background: rgba(255,255,255,0.08) !important;border-color: rgba(255,255,255,0.06);color: #fff !important;}body.mobui .selectbox-item__title{font: 400 16px/20px var(--mu-sans) !important;color: #fff !important;}body.mobui .selectbox-item__subtitle{margin-top: 4px !important;font: 400 12px/18px var(--mu-sans) !important;color: var(--mu-text-2) !important;opacity: 1 !important;}body.mobui .selectbox-item--checkbox{padding-right: 48px !important;}body.mobui .selectbox-item__checkbox{top: 50% !important;right: 16px !important;width: 16px !important;height: 16px !important;margin-top: -8px;border: 0 !important;border-radius: 0 !important;background: none !important;}body.mobui .selectbox-item__checkbox::after{display: none !important;}body.mobui .selectbox-item__checkbox svg{display: block;width: 17.5px;height: 17.5px;margin: -0.75px;}body.mobui .selectbox-item__checkbox svg + svg{display: none;}body.mobui .selectbox-item:not(.selectbox-item--checked) .selectbox-item__checkbox svg{display: none;}body.mobui .selectbox-item:not(.selectbox-item--checked) .selectbox-item__checkbox svg + svg{display: block;opacity: 0.48;}body.mobui .selectbox-item__lock{right: 16px !important;margin-top: -10px !important;opacity: 0.48 !important;}body.mobui .selectbox-item__lock>svg{width: 20px !important;height: 20px !important;display: block;}body.mobui .selectbox .settings-param-title{padding: 16px 24px 8px !important;margin: 0 !important;}body.mobui .selectbox .settings-param-title>span{font: 500 12px/14px var(--mu-mono) !important;color: var(--mu-text-3) !important;text-transform: uppercase;letter-spacing: 0;}body.mobui .card .card__view{transition: transform 0.25s ease,box-shadow 0.25s ease !important;}body.mobui .card.mobui-press .card__view,body.mobui .card.mobui-card-el.mobui-press .card__view{transform: scale(1.04) !important;box-shadow: 0 8px 16px rgba(0,0,0,0.48) !important;z-index: 2;}body.mobui .items-line .scroll--horizontal{padding-top: 16px !important;padding-bottom: 24px !important;margin-top: -16px !important;margin-bottom: -24px !important;}body.mobui .selectbox .scroll__content{padding: 0 0 8px !important;}body.mobui .selectbox .scroll--mask{-webkit-mask-image: none !important;mask-image: none !important;}body.mobui .items-line__head.mobui-person-head{margin-bottom: 24px;}.mobui-person{flex: 1;min-width: 0;display: flex;align-items: center;gap: 16px;padding-right: 16px;box-sizing: border-box;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);cursor: pointer;}.mobui-person:active{background: rgba(255,255,255,0.08);}.mobui-person__photo{width: 64px;height: 64px;flex-shrink: 0;border-radius: 50%;overflow: hidden;position: relative;margin: -1px 0 -1px -1px;background: rgba(255,255,255,0.06);}.mobui-person__photo::after{content: '';position: absolute;inset: 0;border-radius: 50%;border: 1px solid #fff;mix-blend-mode: overlay;}.mobui-person__photo img{width: 100%;height: 100%;object-fit: cover;display: block;}.mobui-person__body{flex: 1;min-width: 0;display: flex;flex-direction: column;gap: 4px;}.mobui-person__name{font: 500 16px/20px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-person__roles{overflow: hidden;white-space: nowrap;}.mobui-person__roles:empty{display: block;min-height: 14px;}.mobui-person--sm .mobui-person__body{justify-content: center;}.mobui-person__go{width: 24px;height: 24px;flex-shrink: 0;}.mobui-person__go svg{width: 24px;height: 24px;}body.mobui-onl .explorer__left,body.mobui-onl .explorer__files-head,body.mobui-onl .online-prestige-watched{display: none !important;}body.mobui-onl .explorer,body.mobui-onl .explorer__files{width: 100% !important;padding: 0 !important;}body.mobui-onl .explorer__files-body .scroll__body{display: flex !important;flex-direction: column;gap: 24px;padding: 0 16px calc(112px + var(--mu-safe-bottom)) !important;}.mobui-online{order: -100000;display: flex;flex-direction: column;gap: 16px;margin: 0 -8px;padding: 0 8px;}.mobui-online__cover{margin: 0 -8px;}.mobui-online__poster{position: relative;height: 240px;border-radius: 24px;overflow: hidden;background: rgba(255,255,255,0.04);}.mobui-online__poster::before{content: '';position: absolute;inset: 0;z-index: 4;border-radius: 24px;border: 1px solid rgba(255,255,255,0.48);mix-blend-mode: overlay;pointer-events: none;}.mobui-online__poster::after{content: '';position: absolute;inset: 0;z-index: 2;border-radius: 24px;background: linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,0.48) 100%);pointer-events: none;}.mobui-online__img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;opacity: 0;transition: opacity 0.3s;}.mobui-online__img.loaded{opacity: 1;}.mobui-online__logo{position: absolute;left: 50%;top: 45%;max-width: 60%;max-height: 72px;transform: translate(-50%,-50%);object-fit: contain;z-index: 3;opacity: 0;transition: opacity 0.3s;}.mobui-online__logo.loaded{opacity: 1;}.mobui-online__badges{position: absolute;left: 16px;top: 16px;right: 16px;z-index: 3;display: flex;gap: 4px;overflow: hidden;}.mobui-online__favs{margin-left: auto;flex-shrink: 0;padding: 3px;border-radius: 999px;border: 1px solid rgba(255,255,255,0.08);background: rgba(41,41,41,0.32);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__fav{width: 32px;height: 32px;border-radius: 16px;display: flex;align-items: center;justify-content: center;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-online__fav:active{background: rgba(255,255,255,0.08);}.mobui-online__fav svg{width: 16px;height: 16px;}.mobui-online__fav.on path{fill: #fff;}.mobui-online--trailer .mobui-online__fav{display: none;}.mobui-online__bottom{position: absolute;left: 16px;right: 16px;bottom: 16px;z-index: 3;display: flex;align-items: center;gap: 16px;}.mobui-online__watch{padding: 10px 16px;gap: 8px;}.mobui-online__watch svg{width: 10px;height: 16px;}.mobui-online__bottom .mobui-online__progress{display: none;}.mobui-online__progress{min-width: 0;font: 500 12px/14px var(--mu-mono);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-online--trailer .mobui-online__poster{display: none;}.mobui-online--trailer .mobui-online__cover{margin: 0 -16px;}.mobui-online__trailer{position: relative;aspect-ratio: 16 / 9;background: #000;overflow: hidden;-webkit-tap-highlight-color: transparent;}.mobui-online__yt{position: absolute;left: 0;width: 100%;height: 220%;top: 50%;-webkit-transform: translateY(-50%);transform: translateY(-50%);pointer-events: none;}.mobui-online__yt iframe{position: absolute;inset: 0;width: 100%;height: 100%;border: 0;display: block;pointer-events: none;}.mobui-online__poster-img{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;display: block;transition: opacity 0.5s ease;}.mobui-online__trailer.playing .mobui-online__poster-img{opacity: 0;}.mobui-online__sound{position: absolute;right: 12px;bottom: 12px;width: 36px;height: 36px;border-radius: 50%;display: flex;align-items: center;justify-content: center;border: 1px solid rgba(255,255,255,0.08);background: rgba(41,41,41,0.32);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__sound svg{width: 16px;height: 16px;}.mobui-online__sound svg + svg,.mobui-online__trailer.sound .mobui-online__sound svg:first-child{display: none;}.mobui-online__trailer.sound .mobui-online__sound svg + svg{display: block;}.mobui-online__actions{display: flex;gap: 12px;padding: 16px 16px 0;}.mobui-online__actions .mobui-online__watch{flex: 1;padding: 14px 24px;}.mobui-online__book{width: 48px;height: 48px;flex-shrink: 0;border-radius: 50%;display: flex;align-items: center;justify-content: center;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__book svg{width: 16px;height: 16px;}.mobui-online__book.on path{fill: #fff;}.mobui-online__title{font: 500 32px/40px var(--mu-sans);color: #fff;margin-top: 8px;}.mobui-online__meta{margin-top: -8px;}.mobui-online__rates{display: flex;gap: 8px;}.mobui-online__rate{flex: 1;min-width: 0;display: flex;flex-direction: column;align-items: center;gap: 4px;padding: 8px;border-radius: 12px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.mobui-online__rate b{font: 500 16px/20px var(--mu-mono);color: #fff;}.mobui-online__rate small{font: 500 10px/12px var(--mu-mono);color: var(--mu-text-2);}.mobui-online__descr{font: 400 16px/24px var(--mu-sans);color: #fff;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}.mobui-online--open .mobui-online__descr{-webkit-line-clamp: unset;display: block;}.mobui-online__more{align-self: flex-start;display: flex;align-items: center;gap: 4px;padding: 7px 5px 7px 12px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 400 14px/16px var(--mu-mono);color: #fff;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-online__more:active{background: rgba(255,255,255,0.16);}.mobui-online__more .mobui-chevron{display: flex;transform: rotate(90deg);transition: transform 0.2s;}.mobui-online--open .mobui-online__more .mobui-chevron{transform: rotate(-90deg);}.mobui-online__people{display: none;gap: 8px;margin: 0 -16px;padding: 0 16px;overflow-x: auto;-webkit-overflow-scrolling: touch;scrollbar-width: none;}.mobui-online__people::-webkit-scrollbar{display: none;}.mobui-online--open .mobui-online__people:not(:empty){display: flex;}.mobui-online__facts,.mobui-online__crew{display: none;}.mobui-online--open .mobui-online__facts:not(:empty){display: flex;gap: 8px;}.mobui-online--open .mobui-online__crew:not(:empty){display: flex;}.mobui-person--sm{flex: none;gap: 12px;max-width: 240px;}.mobui-person--sm .mobui-person__photo{width: 48px;height: 48px;display: flex;align-items: center;justify-content: center;font: 500 16px/20px var(--mu-sans);color: var(--mu-text-2);}.mobui-person--sm .mobui-person__name{font-size: 14px;line-height: 16px;}.mobui-person--sm .mobui-person__roles{font: 400 12px/14px var(--mu-mono);color: var(--mu-text-3);text-overflow: ellipsis;}.mobui-online__row{display: flex;gap: 8px;margin-top: 8px;}.mobui-online__row--pick{margin-top: 0;}.mobui-online__ctl,.mobui-online__pick{display: flex;align-items: center;gap: 8px;box-sizing: border-box;border-radius: 12px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);color: #fff;font: 400 14px/16px var(--mu-mono);white-space: nowrap;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-online__ctl{padding: 9px 12px;}.mobui-online__ctl:active,.mobui-online__pick:active,.mobui-online__ctl.on{background: rgba(255,255,255,0.16);}.mobui-online__ctl svg{width: 18px;height: 18px;flex-shrink: 0;}.mobui-online__ctl i{display: flex;}.mobui-online__source{flex: 1;min-width: 0;}.mobui-online__source .mobui-online__name{flex: 1;min-width: 0;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;}.mobui-online__source svg,.mobui-online__pick svg{width: 16px;height: 16px;transform: rotate(90deg);opacity: 0.64;}.mobui-online__q{padding: 2px 6px;border-radius: 6px;background: rgba(255,255,255,0.16);font: 500 12px/14px var(--mu-mono);}.mobui-online__pick{flex: 1;min-width: 0;justify-content: space-between;padding: 8px 16px;}.mobui-online__pick>div{display: flex;flex-direction: column;gap: 4px;min-width: 0;}.mobui-online__pick small{font: 400 12px/14px var(--mu-mono);color: var(--mu-text-3);}.mobui-online__pick b{font: 500 14px/16px var(--mu-sans);color: #fff;overflow: hidden;text-overflow: ellipsis;}body.mobui-onl .online-prestige.mobui-ep{display: flex !important;flex-direction: column;gap: 16px;padding: 0 !important;margin: 0 !important;background: none !important;border-radius: 0 !important;box-shadow: none !important;min-height: 0 !important;}body.mobui-onl .mobui-ep>.online-prestige__body{display: none !important;}body.mobui-onl .mobui-ep .online-prestige__img{position: relative;width: 100% !important;height: auto !important;aspect-ratio: 16 / 9;margin: 0 !important;border-radius: 16px;overflow: hidden;flex-shrink: 0;background: rgba(255,255,255,0.04);}body.mobui-onl .mobui-ep .online-prestige__img>img{width: 100%;height: 100%;object-fit: cover;border-radius: 16px;}body.mobui-onl .mobui-ep .online-prestige__episode-number,body.mobui-onl .mobui-ep .online-prestige__loader{display: none !important;}.mobui-ep__tags{position: absolute;inset: 16px;display: flex;flex-direction: column;justify-content: space-between;align-items: flex-start;pointer-events: none;}.mobui-ep__tags .mobui-badge{text-transform: none;}.mobui-ep__tags .mobui-ep__time:empty,.mobui-ep__tags .mobui-ep__se:empty{visibility: hidden;}body.mobui-onl .mobui-ep .online-prestige__timeline{position: absolute;left: 16px;right: 16px;bottom: 8px;margin: 0;}body.mobui-onl .mobui-ep .online-prestige__viewed{top: 12px !important;right: 12px !important;left: auto !important;}.mobui-ep__info{display: flex;flex-direction: column;gap: 8px;min-width: 0;}.mobui-ep__top{display: flex;align-items: center;justify-content: space-between;gap: 8px;margin-bottom: 8px;}.mobui-ep__badges{display: flex;gap: 8px;}.mobui-ep__badges:empty{display: none;}.mobui-ep__date{font: 500 12px/16px var(--mu-sans);color: var(--mu-text-3);white-space: nowrap;display: flex;align-items: center;gap: 8px;min-width: 0;overflow: hidden;}.mobui-ep__badges{flex-shrink: 0;align-items: center;}.mobui-ep__title{font: 500 16px/20px var(--mu-sans);color: #fff;}.mobui-ep__descr{font: 400 12px/16px var(--mu-sans);color: var(--mu-text-2);}.mobui-ep--list .online-prestige.mobui-ep{flex-direction: row !important;align-items: flex-start;gap: 16px;margin: -8px !important;padding: 8px !important;border-radius: 16px !important;-webkit-tap-highlight-color: transparent;transition: background 0.15s;}.mobui-ep--list .online-prestige.mobui-ep:active{background: rgba(255,255,255,0.08) !important;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img{width: 96px !important;height: 96px !important;aspect-ratio: 1 / 1;border-radius: 12px;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 12px;}.mobui-ep--list .mobui-ep__tags{inset: 6px;}.mobui-ep--list .mobui-ep__tags .mobui-badge{padding: 2px 4px;border-radius: 6px;font-size: 9px;line-height: 11px;}.mobui-ep--list .mobui-ep__top{margin-bottom: 0;}.mobui-ep--list .mobui-ep__info{gap: 4px;padding-top: 2px;}.mobui-ep--list .mobui-ep__descr{display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__timeline{left: 6px;right: 6px;bottom: 4px;}body.mobui .mobui-select--pick .selectbox-item{position: relative;padding-right: 48px !important;}body.mobui .mobui-select--pick .selectbox-item.selected::after,body.mobui .mobui-select--pick .selectbox-item.picked::after{display: none !important;}body.mobui .mobui-select--pick .selectbox-item__title{display: flex !important;align-items: center;gap: 8px;}.mobui-select__q{flex-shrink: 0;}.mobui-select__check{position: absolute;right: 16px;top: 50%;width: 20px;height: 20px;margin-top: -10px;display: none;color: var(--mu-dark);}.mobui-select__check svg{width: 20px;height: 20px;display: block;}body.mobui .mobui-select--pick .selectbox-item.selected{background: #fff !important;border-color: #fff;}body.mobui .mobui-select--pick .selectbox-item.selected .selectbox-item__title{color: var(--mu-dark) !important;}body.mobui .mobui-select--pick .selectbox-item.selected .selectbox-item__subtitle{color: rgba(41,41,41,0.64) !important;}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-select__q{color: var(--mu-dark);border-color: rgba(41,41,41,0.16);background: rgba(41,41,41,0.08);}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-select__check{display: block;}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-dot{display: none;}.mobui-select--pick .mobui-dot{right: 23px;}.mobui-dot{position: absolute;right: 12px;top: 50%;width: 6px;height: 6px;margin-top: -3px;border-radius: 50%;background: #5ee07f;}.mobui-off .mobui-dot{background: rgba(255,255,255,0.24);}.mobui-off .selectbox-item__title{color: var(--mu-text-2) !important;}body.mobui-onl .mobui-ep .online-prestige__timeline,body.mobui-onl .mobui-ep .online-prestige__viewed{display: none !important;}.mobui-ep__state{display: flex;align-items: center;gap: 12px;}.mobui-ep__state:empty{display: none;}.mobui-ep__bar{flex: 1;min-width: 0;height: 4px;border-radius: 4px;background: rgba(255,255,255,0.24);overflow: hidden;}.mobui-ep__bar>div{height: 100%;background: #fff;border-radius: 4px;}.mobui-ep__left{flex-shrink: 0;font: 500 12px/16px var(--mu-sans);color: var(--mu-text-3);}.mobui-ep__seen{display: inline-flex;align-items: center;gap: 6px;font: 500 12px/16px var(--mu-sans);color: var(--mu-text-2);}.mobui-ep__seen svg{width: 14px;height: 14px;}.mobui-ep--seen .online-prestige__img>img{opacity: 0.56;}body.mobui-onl .mobui-ep .online-prestige__timeline:not(.mobui-started){display: none;}.mobui-ep .mobui-badge,.mobui-ep .mobui-rating{padding: 3px 4px;gap: 2px;border-radius: 6px;border: 1px solid rgba(255,255,255,0.08);background: rgba(41,41,41,0.32);font: 500 10px/12px var(--mu-mono);text-transform: uppercase;}.mobui-ep .mobui-rating svg{width: 10px;height: 10px;}.mobui-ep__tags .mobui-badge{font-weight: 700;}.mobui-ep__badges{gap: 4px;}.mobui-ep__date{font: 500 12px/14px var(--mu-sans);color: rgba(255,255,255,0.48);}.mobui-ep__top{margin-bottom: 0;}.mobui-ep__head{display: flex;align-items: flex-start;justify-content: space-between;gap: 8px;min-width: 0;}.mobui-ep__title{font: 500 14px/16px var(--mu-sans);color: #fff;min-width: 0;overflow: hidden;white-space: nowrap;text-overflow: ellipsis;}.mobui-ep__descr{font: 400 12px/16px var(--mu-sans);color: rgba(255,255,255,0.64);display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}.mobui-ep__seen{display: none;flex-shrink: 0;align-items: center;gap: 8px;font: 700 10px/12px var(--mu-mono);letter-spacing: 0.5px;text-transform: uppercase;color: #fff;}.mobui-ep__seen svg{width: 16px;height: 16px;}.mobui-ep--seen .mobui-ep__seen{display: flex;}.mobui-ep__bar{height: 2px;background: rgba(255,255,255,0.24);}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep{align-items: center !important;gap: 12px !important;margin: 0 !important;padding: 0 12px 0 0 !important;border-radius: 8px !important;border: 1px solid rgba(255,255,255,0.08) !important;background: rgba(41,41,41,0.32) !important;-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep:active{background: rgba(255,255,255,0.08) !important;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep.mobui-ep--seen{border-color: transparent !important;background: none !important;-webkit-backdrop-filter: none;backdrop-filter: none;}.mobui-ep--seen .online-prestige__img>img{opacity: 0.5 !important;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img{width: 110px !important;height: 110px !important;border-radius: 7px 0 0 7px;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 7px 0 0 7px;}body.mobui-onl .mobui-ep--list .mobui-ep--seen .online-prestige__img,body.mobui-onl .mobui-ep--list .mobui-ep--seen .online-prestige__img>img{border-radius: 8px;}.mobui-ep--list .mobui-ep__tags{inset: 8px;}.mobui-ep--list .mobui-ep__tags .mobui-badge{padding: 3px 4px;border-radius: 6px;font-size: 10px;line-height: 12px;}.mobui-ep--list .mobui-ep__info{gap: 8px;padding: 0;justify-content: center;}.mobui-ep--list .mobui-ep__state{margin-top: 0;}.mobui-ep--list .mobui-ep__left{display: none;}.mobui-ep--list .mobui-ep__date .mobui-sep,.mobui-ep--list .mobui-ep__date .mobui-sep + span{display: none;}.mobui-online__cover{margin: 0;}.mobui-online__poster,.mobui-online__poster::before,.mobui-online__poster::after{border-radius: 16px;}.mobui-online__poster{height: 220px;}.mobui-online__ctl,.mobui-online__pick b{font-family: var(--mu-sans) !important;font-weight: 500;}.mobui-online__ctl .mobui-online__q{font-family: var(--mu-mono);}.mobui-online__row--pick .mobui-online__season{flex: 0 0 140px;}.mobui-online__row--pick .mobui-online__voice{flex: 1 1 auto;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep,body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep:active,body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep.mobui-press{border-color: transparent !important;background: none !important;-webkit-backdrop-filter: none;backdrop-filter: none;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img,body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 8px;}body.mobui-onl .mobui-ep .online-prestige__img{overflow: visible !important;transition: transform 0.25s ease,box-shadow 0.25s ease;-webkit-tap-highlight-color: transparent;}body.mobui-onl .mobui-ep .online-prestige__img>img{position: relative;z-index: 0;}body.mobui-onl .mobui-ep.mobui-press .online-prestige__img{transform: scale(1.04);box-shadow: 0 8px 16px rgba(0,0,0,0.48);z-index: 2;}body.mobui-onl .online-prestige.mobui-ep{-webkit-tap-highlight-color: transparent;-webkit-touch-callout: none;-webkit-user-select: none;user-select: none;}.mobui-ep__tbot{display: flex;flex-direction: column;align-items: flex-start;gap: 16px;align-self: stretch;}.mobui-ep__ibar{display: none;}.mobui-ep--grid .mobui-ep__tags{inset: 16px 16px 16px;}.mobui-ep--grid .mobui-ep--started .mobui-ep__tags{bottom: 8px;}.mobui-ep--grid .mobui-ep__ibar{align-self: stretch;height: 6px;box-sizing: border-box;border-radius: 4px;border: 1px solid rgba(255,255,255,0.08);background: rgba(255,255,255,0.24);-webkit-backdrop-filter: blur(8px);backdrop-filter: blur(8px);overflow: hidden;}.mobui-ep--grid .mobui-ep__ibar>div{height: 100%;margin: -1px 0 0 -1px;background: #fff;border-radius: 4px;}.mobui-ep--grid .mobui-ep__state{display: none;}body.mobui-onl .mobui-ep--grid .online-prestige.mobui-ep{gap: 16px !important;}body.mobui-onl .mobui-ep--grid .mobui-ep .online-prestige__img{height: 208px !important;aspect-ratio: auto;border-radius: 16px;}body.mobui-onl .mobui-ep--grid .mobui-ep .online-prestige__img>img{border-radius: 16px;}.mobui-ep--grid .mobui-ep--seen .online-prestige__img{opacity: 0.5;}.mobui-ep--grid .mobui-ep--seen .online-prestige__img>img{opacity: 1 !important;}.mobui-ep--grid .mobui-ep .mobui-badge,.mobui-ep--grid .mobui-ep .mobui-rating{padding: 4px 6px;gap: 4px;border-radius: 8px;font: 500 12px/14px var(--mu-mono);}.mobui-ep--grid .mobui-ep .mobui-rating svg{width: 12px;height: 12px;}.mobui-ep--grid .mobui-ep__tags .mobui-badge{font-weight: 500;}.mobui-ep--grid .mobui-ep__badges{gap: 8px;}.mobui-ep--grid .mobui-ep__info{gap: 16px;}.mobui-ep--grid .mobui-ep__date{font: 500 12px/16px var(--mu-sans);}.mobui-ep--grid .mobui-ep__date .mobui-sep,.mobui-ep--grid .mobui-ep__date .mobui-sep + span{display: none;}.mobui-ep--grid .mobui-ep__head + .mobui-ep__descr{margin-top: -8px;}.mobui-ep--grid .mobui-ep__title{font: 500 16px/20px var(--mu-sans);}.mobui-ep--grid .mobui-ep__head{align-items: center;}.mobui-ep--grid .mobui-ep__descr{font: 400 14px/20px var(--mu-sans);-webkit-line-clamp: 3;}body.mobui-onl .mobui-ep.mobui-press .online-prestige__img{box-shadow: 0 6px 16px rgba(0,0,0,0.2);}.mobui-ep--grid .mobui-ep__ibar{position: relative;overflow: visible;}.mobui-ep--grid .mobui-ep__ibar>div{position: absolute;left: -1px;top: -1px;height: 6px;margin: 0;}body.mobui .mobui-select--pick .selectbox-item.selected .mobui-dot{display: block;right: 48px;}body.mobui-onl .scroll__body.mobui-onl-wait>*{visibility: hidden !important;}body.mobui-onl .scroll__body.mobui-onl-in>*{animation: mobui-onl-in 0.3s ease both;}@keyframes mobui-onl-in{from{opacity: 0;}to{opacity: 1;}}body.mobui-onl .explorer__files-body{position: relative;}.mobui-skel{position: absolute;top: 0;left: 16px;right: 16px;z-index: 3;display: flex;flex-direction: column;gap: 16px;pointer-events: none;}.mobui-skel__row{display: flex;gap: 8px;}.mobui-skel__b{height: 16px;border-radius: 8px;background: linear-gradient(90deg,rgba(255,255,255,0.08) 25%,rgba(255,255,255,0.24) 50%,rgba(255,255,255,0.08) 75%);background-size: 200% 100%;animation: mobui-skel 1.2s linear infinite;}@keyframes mobui-skel{from{background-position: 100% 0;}to{background-position: -100% 0;}}.mobui-skel__cover{height: 220px;border-radius: 16px;}.mobui-skel__title{height: 32px;width: 60%;margin-top: 8px;}.mobui-skel__sm{height: 14px;margin-top: -4px;}.mobui-skel__rate{flex: 1;height: 56px;border-radius: 12px;}.mobui-skel__ctl{height: 40px;width: 96px;border-radius: 12px;}.mobui-skel__pick{height: 50px;border-radius: 12px;}.mobui-skel__season{flex: 0 0 140px;}.mobui-skel__grow{flex: 1;width: auto;}.mobui-skel__w40{width: 40%;}.mobui-skel__w60{width: 60%;}.mobui-skel__w70{width: 70%;}.mobui-skel__w90{width: 90%;}.mobui-skel__ep{display: flex;flex-direction: column;gap: 12px;margin-top: 8px;}.mobui-skel__frame{height: 208px;border-radius: 16px;}.mobui-skel__ep--list{flex-direction: row;gap: 12px;align-items: center;}.mobui-skel__thumb{width: 110px;height: 110px;flex-shrink: 0;border-radius: 8px;}.mobui-skel__col{flex: 1;display: flex;flex-direction: column;gap: 8px;}.mobui-skel__col .mobui-skel__b{height: 12px;}.mobui-online__trailer .mobui-online__play{display: none;z-index: 2;}.mobui-online__trailer.idle .mobui-online__play{display: flex;}.mobui-online__trailer .mobui-online__sound{display: none;z-index: 2;}.mobui-online__trailer.playing .mobui-online__sound{display: flex;}.mobui-online__trailer.playing .mobui-online__play{display: none;}.mobui-online__trailer .mobui-online__play i{display: none;}.mobui-online__trailer.idle .mobui-online__ico-play,.mobui-online__trailer.paused .mobui-online__ico-play,.mobui-online__trailer.flash .mobui-online__ico-pause{display: flex;}.mobui-online__trailer.paused .mobui-online__play,.mobui-online__trailer.flash .mobui-online__play{display: flex;}.mobui-online__trailer.flash .mobui-online__play{animation: mobui-flash 0.7s ease forwards;}.mobui-online__play i svg{width: 16px;height: 16px;}.mobui-online__ico-play svg{width: 12px;height: 18px;margin-left: 3px;}.mobui-online__play path{fill: #fff;}@keyframes mobui-flash{0%{opacity: 1;}60%{opacity: 1;}100%{opacity: 0;}}.mobui-online__trailer{isolation: isolate;-webkit-transform: translateZ(0);transform: translateZ(0);-webkit-clip-path: inset(0);clip-path: inset(0);-webkit-mask-image: -webkit-radial-gradient(white,black);}.mobui-online__trailer::after{content: '';position: absolute;inset: 0;z-index: 1;background: rgba(0,0,0,0.48);opacity: 0;transition: opacity 0.2s;pointer-events: none;}.mobui-online__trailer.paused::after{opacity: 1;}.mobui-online__trailer .mobui-online__play{width: 56px;height: 56px;margin: -28px 0 0 -28px;}.mobui-online__trailer .mobui-online__ico-pause svg{width: 20px;height: 20px;}.mobui-online__trailer .mobui-online__ico-play svg{width: 14px;height: 20px;margin-left: 4px;}.mobui-ep--list .mobui-ep__ibar{display: none !important;}.mobui-ep--list .mobui-ep__tbot{gap: 0;}.mobui-ep--list .mobui-ep__badges{gap: 8px;}.mobui-online__yt{top: -300px !important;height: calc(100% + 600px) !important;-webkit-transform: none !important;transform: none !important;}.mobui-online__yt iframe{inset: auto;left: 0;top: 0;width: 200%;height: 200%;-webkit-transform: scale(0.5);transform: scale(0.5);-webkit-transform-origin: 0 0;transform-origin: 0 0;}.mobui-tr__ui{position: absolute;inset: 0;z-index: 5;background: rgba(0,0,0,0.4);opacity: 0;pointer-events: none;transition: opacity 0.2s;}.mobui-online__trailer.ui .mobui-tr__ui{opacity: 1;pointer-events: auto;}.mobui-tr__btn{position: absolute;display: flex;align-items: center;justify-content: center;border-radius: 50%;border: 1px solid rgba(255,255,255,0.16);background: rgba(41,41,41,0.48);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-tr__btn:active{background: rgba(255,255,255,0.16);}.mobui-tr__toggle{left: 50%;top: 50%;width: 56px;height: 56px;margin: -28px 0 0 -28px;}.mobui-tr__sound{right: 12px;bottom: 12px;width: 36px;height: 36px;}.mobui-tr__btn svg{width: 16px;height: 16px;}.mobui-tr__btn path{fill: #fff;}.mobui-tr__sound path{fill: none;}.mobui-tr__toggle i{display: none;}.mobui-online__trailer.paused .mobui-tr__i-play,.mobui-online__trailer:not(.paused) .mobui-tr__i-pause{display: flex;}.mobui-tr__i-play svg{width: 14px;height: 20px;margin-left: 4px;}.mobui-tr__i-pause svg{width: 20px;height: 20px;}.mobui-tr__sound svg + svg,.mobui-online__trailer.sound .mobui-tr__sound svg:first-child{display: none;}.mobui-online__trailer.sound .mobui-tr__sound svg + svg{display: block;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__ui{opacity: 1;background: none;pointer-events: none;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__toggle{display: none;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__sound{pointer-events: auto;}.mobui-online__trailer::after{display: none !important;}.mobui-tr__ui{background: rgba(0,0,0,0.36);}.mobui-tr__toggle{width: 64px;height: 64px;margin: -32px 0 0 -32px;border: 0;background: none;-webkit-backdrop-filter: none;backdrop-filter: none;filter: drop-shadow(0 2px 8px rgba(0,0,0,0.48));}.mobui-tr__toggle:active{background: rgba(255,255,255,0.12);}.mobui-tr__i-play svg{width: 26px;height: 34px;margin-left: 6px;}.mobui-tr__i-pause svg{width: 36px;height: 36px;}.mobui-tr__bar{position: absolute;left: 12px;right: 4px;bottom: 10px;display: flex;align-items: center;gap: 4px;}.mobui-tr__time{flex: 1;font: 500 12px/14px var(--mu-sans);color: #fff;text-shadow: 0 1px 4px rgba(0,0,0,0.6);}.mobui-tr__bar .mobui-tr__btn{position: static;width: 36px;height: 36px;margin: 0;border: 0;background: none;-webkit-backdrop-filter: none;backdrop-filter: none;filter: drop-shadow(0 1px 4px rgba(0,0,0,0.6));}.mobui-tr__bar .mobui-tr__btn svg{width: 20px;height: 20px;}.mobui-tr__full path{fill: none;}.mobui-tr__line{position: absolute;left: 0;right: 0;bottom: 0;height: 3px;background: rgba(255,255,255,0.24);}.mobui-tr__line>div{height: 100%;width: 0;background: #fff;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__ui{opacity: 0;pointer-events: none;}.mobui-online__trailer.playing:not(.ui) .mobui-tr__sound{pointer-events: none;}.mobui-tr__line{z-index: 6;height: 2px;}.mobui-online__trailer:not(.playing) .mobui-tr__line{opacity: 0;}.mobui-tr__ui{background: linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,0.56) 100%) !important;}.mobui-online__trailer.paused .mobui-tr__ui{opacity: 1;pointer-events: auto;}.mobui-tr__bar{left: 4px;right: 4px;bottom: 6px;gap: 0;}.mobui-tr__bar .mobui-tr__btn{width: 40px;height: 40px;}.mobui-tr__bar .mobui-tr__btn svg{width: 18px;height: 18px;}.mobui-tr__bar .mobui-tr__i-play svg{width: 12px;height: 16px;margin-left: 2px;}.mobui-tr__bar .mobui-tr__i-pause svg{width: 18px;height: 18px;}.mobui-tr__toggle{position: static !important;margin: 0 !important;}.mobui-tr__time{flex: 1;padding-left: 2px;}.mobui-ep__tbot{margin-top: auto;}.mobui-online__trailer.paused .mobui-online__poster-img{opacity: 1 !important;transition: none;}.mobui-online__yt{z-index: 0;}.mobui-online__poster-img{z-index: 2;-webkit-transform: translateZ(0);transform: translateZ(0);will-change: opacity;}.mobui-tr__ui{-webkit-transform: translateZ(0);transform: translateZ(0);}.mobui-tr__line{-webkit-transform: translateZ(0);transform: translateZ(0);}.mobui-online__more{padding: 7px 10px 7px 12px;gap: 6px;}.mobui-online__trailer::before{content: '';position: absolute;left: 50%;top: 50%;width: 28px;height: 28px;margin: -14px 0 0 -14px;z-index: 3;border-radius: 50%;border: 2px solid rgba(255,255,255,0.24);border-top-color: #fff;animation: mobui-spin 0.8s linear infinite;pointer-events: none;}.mobui-online__trailer.playing::before,.mobui-online__trailer.idle::before,.mobui-online__trailer.paused::before{display: none;}@keyframes mobui-spin{to{transform: rotate(360deg);}}.mobui-online__trailer.resuming .mobui-online__poster-img{opacity: 1 !important;transition: none;}.mobui-online__trailer.resuming::before{display: block !important;}.mobui-online__people,.mobui-online__crew{flex-direction: column;gap: 8px;overflow: visible;margin: 0;padding: 0;}.mobui-online__label{font: 500 12px/14px var(--mu-mono);color: var(--mu-text-3);}.mobui-online__strip{display: flex;gap: 8px;margin: 0 -16px;padding: 0 16px;overflow-x: auto;-webkit-overflow-scrolling: touch;scrollbar-width: none;}.mobui-online__strip::-webkit-scrollbar{display: none;}body.mobui-onl .mobui-related{order: 100000;margin: 16px -16px 0;padding-bottom: 0;width: auto;}body.mobui-onl .mobui-related .items-line__head{padding: 0 16px;}body.mobui-onl .mobui-related .scroll__content{overflow-x: auto;overflow-y: hidden;-webkit-overflow-scrolling: touch;scrollbar-width: none;}body.mobui-onl .mobui-related .scroll__content::-webkit-scrollbar{display: none;}body.mobui-onl .mobui-related .scroll__body{padding: 0 16px !important;flex-direction: row !important;gap: 16px !important;}.mobui-online__sep{height: 1px;flex: none;background: rgba(255,255,255,0.2);}.mobui-ep__tags{align-items: stretch;}.mobui-ep__ttop{display: flex;align-items: center;justify-content: space-between;gap: 8px;}.mobui-ep__eye{display: none;margin-left: auto;line-height: 0;}.mobui-ep__eye svg{width: 16px;height: 16px;}.mobui-ep--grid:not(.mobui-ep--movie) .mobui-ep__eye svg{width: 24px;height: 24px;}.mobui-ep__trow{display: flex;align-items: center;justify-content: space-between;gap: 8px;align-self: stretch;}.mobui-ep__tbot{align-items: stretch !important;}.mobui-ep__pct:empty{display: none !important;}.mobui-ep__trow .mobui-ep__time:only-child,.mobui-ep__pct[style*=\"none\"] + .mobui-ep__time{margin-right: auto;}body.mobui-onl .explorer__files-body .scroll__body.mobui-ep--grid.mobui-ep--movie{display: grid !important;grid-template-columns: minmax(0,1fr) minmax(0,1fr);column-gap: 16px;row-gap: 16px;}body.mobui-onl .scroll__body.mobui-ep--grid.mobui-ep--movie>*:not(.online-prestige){grid-column: 1 / -1;}body.mobui-onl .scroll__body.mobui-ep--grid.mobui-ep--movie>.mobui-online{margin-bottom: 8px;}body.mobui-onl .mobui-ep--grid.mobui-ep--movie .online-prestige.mobui-ep{gap: 12px !important;min-width: 0;}body.mobui-onl .mobui-ep--grid.mobui-ep--movie .mobui-ep .online-prestige__img{height: 100px !important;border-radius: 8px;}body.mobui-onl .mobui-ep--grid.mobui-ep--movie .mobui-ep .online-prestige__img>img{border-radius: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__tags{inset: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep--started .mobui-ep__tags{bottom: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__tbot{gap: 8px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__ibar,.mobui-ep--grid.mobui-ep--movie .mobui-ep__ibar>div{height: 4px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__info{gap: 12px;min-width: 0;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__head + .mobui-ep__descr{margin-top: -4px;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__title{white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-ep--grid.mobui-ep--movie .mobui-ep__descr{font: 500 12px/16px var(--mu-sans);color: rgba(255,255,255,0.48);-webkit-line-clamp: 2;}.mobui-ep--list.mobui-ep--movie .mobui-ep__title{font: 500 16px/20px var(--mu-sans);white-space: normal;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep{border-color: transparent !important;background: none !important;-webkit-backdrop-filter: none;backdrop-filter: none;padding: 0 !important;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep:active{background: rgba(255,255,255,0.08) !important;}body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img,body.mobui-onl .mobui-ep--list .mobui-ep .online-prestige__img>img{border-radius: 8px;}body.mobui-onl .mobui-ep--list .online-prestige.mobui-ep{gap: 16px !important;}.mobui-online__sep{background: rgba(255,255,255,0.08);margin: 8px 0 0;}body.mobui-onl .scroll__body.mobui-onl-wait>.mobui-online{visibility: visible !important;opacity: 0;pointer-events: none;}.mobui-ep--list .mobui-ep__info{flex: 1 1 auto;min-width: 0;align-self: stretch;}.mobui-ep--movie .mobui-ep__title{white-space: normal !important;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;word-break: break-word;}body.mobui .mobui-settings-own .settings-param-title{position: relative;margin-top: 12px !important;padding-top: 20px !important;padding-bottom: 4px !important;}body.mobui .mobui-settings-own .settings-param-title::before{content: '';position: absolute;left: 16px;right: 16px;top: 0;height: 1px;background: rgba(255,255,255,0.08);}body.mobui-uaf .uakino-online{background: none !important;}body.mobui-uaf .uakino-online__head,body.mobui-uaf .uakino-online__filters:not(.uakino-online__actions),body.mobui-uaf .uakino-online__tabs,body.mobui-uaf .uakino-online__thumb,body.mobui-uaf .uakino-online__title,body.mobui-uaf .uakino-online__info,body.mobui-uaf .uakino-online__timeline,body.mobui-uaf .uakino-online__viewed,body.mobui-uaf .mobui-uaf-raw{display: none !important;}body.mobui-uaf .uakino-online__body{display: flex !important;flex-direction: column;gap: 24px;padding: 0 16px calc(112px + var(--mu-safe-bottom)) !important;}body.mobui-uaf .uakino-online__list{display: contents !important;}body.mobui-uaf .uakino-online__item{width: auto !important;margin: 0 !important;transform: none !important;}body.mobui-uaf .uakino-online__item.focus .uakino-online__thumb{box-shadow: none !important;}body.mobui-uaf .uakino-online__body.mobui-ep--grid.mobui-ep--movie{display: grid !important;grid-template-columns: minmax(0,1fr) minmax(0,1fr);column-gap: 16px;row-gap: 16px;}body.mobui-uaf .uakino-online__body.mobui-ep--grid.mobui-ep--movie>*:not(.uakino-online__list){grid-column: 1 / -1;}body.mobui-uaf .uakino-online__body.mobui-ep--grid.mobui-ep--movie>.mobui-online{margin-bottom: 8px;}body.mobui-uaf .uakino-online__body.mobui-onl-wait>*{visibility: hidden !important;}body.mobui-uaf .uakino-online__body.mobui-onl-wait>.mobui-online{visibility: visible !important;opacity: 0;pointer-events: none;}body.mobui-uaf .uakino-online__body.mobui-onl-in>*{animation: mobui-onl-in 0.3s ease both;}body.mobui-uaf .uakino-online .scroll__body{position: relative;}body.mobui-uaf .uakino-online__empty{padding: 24px 0;font: 400 14px/20px var(--mu-sans);color: var(--mu-text-2);text-align: center;}body.mobui-uaf .uakino-online__login .uakino-online__filter,body.mobui-uaf .uakino-online__actions .uakino-online__filter{display: inline-flex;padding: 10px 16px;margin: 0 8px 8px 0;border-radius: 12px;background: rgba(255,255,255,0.08);border: 1px solid rgba(255,255,255,0.08);font: 500 14px/20px var(--mu-sans);color: #fff;transform: none !important;}.mobui-online__row--one>*{flex: 1 1 auto !important;max-width: none !important;width: 100% !important;}html.mobui-player-black,html.mobui-player-black body,body.mobui-player-open{background: #000 !important;background-color: #000 !important;}body.mobui-player-open .mobui-bg,body.mobui-player-open>.background{visibility: hidden !important;}body.mobui .selectbox-item__icon:has(>svg){margin-right: 16px !important;display: flex;align-items: center;justify-content: center;width: 24px;height: 24px;}body.mobui .selectbox-item__icon>svg{width: 24px !important;height: 24px !important;display: block;color: #fff;}body.mobui .category-full,body.mobui .mapping--grid{display: grid !important;grid-template-columns: repeat(2,minmax(0,1fr)) !important;gap: 24px 16px;padding: 8px 24px 120px !important;align-items: start;box-sizing: border-box;width: 100% !important;}body.mobui .category-full .card.mobui-card-el,body.mobui .mapping--grid .card.mobui-card-el{width: auto !important;min-width: 0;float: none !important;}body.mobui .category-full .card.mobui-card-el .card__view,body.mobui .mapping--grid .card.mobui-card-el .card__view{height: auto;aspect-ratio: 2 / 3;}body.mobui .category-full .card.mobui-card-el.card--collection .card__view,body.mobui .mapping--grid .card.mobui-card-el.card--collection .card__view{aspect-ratio: auto;}body.mobui .category-full .category-full__more,body.mobui .mapping--grid>:not(.card){grid-column: 1 / -1;margin-top: 0;}body.mobui .card.mobui-dup{display: none !important;}.mobui-hero--wait{pointer-events: none;}.mobui-hero--wait .mobui-hero__pager{opacity: 0.4;}.mobui-hero--wait .mobui-hero__poster.mobui-skel__b{height: auto;border-radius: 24px;}.mobui-hero--wait .mobui-hero-skel__watch{display: block;width: 180px;height: 48px;border-radius: 999px;}.mobui-hero--wait .mobui-hero-skel__book{display: block;width: 48px;height: 48px;border-radius: 50%;}@media screen and (min-width: 481px){body.mobui .selectbox.mobui-pl .selectbox__content{width: 320px !important;padding-top: var(--mu-safe-top) !important;}}body.mobui .mobui-pl .selectbox__head{padding: 12px 12px 12px 16px !important;min-height: 56px;box-sizing: border-box;}body.mobui .mobui-pl .selectbox__title{font: 500 20px/24px var(--mu-sans) !important;}body.mobui .mobui-pl .mobui-sheet__close{width: 32px;height: 32px;}body.mobui .mobui-pl .mobui-sheet__close svg{width: 17.5px;height: 17.5px;}body.mobui .mobui-pl .scroll__content{padding: 8px 0 16px !important;}body.mobui .mobui-pl .selectbox-item{padding: 0 !important;margin: 0 16px 16px !important;min-height: 0;border: 0 !important;border-radius: 4px;background: transparent !important;}body.mobui .mobui-pl .selectbox-item.focus,body.mobui .mobui-pl .selectbox-item:active{background: transparent !important;}body.mobui .mobui-pl .selectbox-item:active .mobui-pl__row{opacity: 0.7;}body.mobui .mobui-pl .selectbox-item .mobui-pl__hidden{display: none !important;}body.mobui .mobui-pl .selectbox-item::after,body.mobui .mobui-pl .selectbox-item.selected::after{display: none !important;}.mobui-pl__row{display: flex;align-items: center;gap: 12px;width: 100%;height: 50px;min-width: 0;}.mobui-pl__thumb{position: relative;flex-shrink: 0;width: 88px;height: 50px;border-radius: 4px;overflow: hidden;background: rgba(255,255,255,0.06);}.mobui-pl__thumb img{width: 100%;height: 100%;object-fit: cover;display: block;}body.mobui .mobui-pl__time{position: absolute;left: 4px;bottom: 4px;padding: 3px 4px;border-radius: 6px;font: 700 10px/12px var(--mu-mono);}body.mobui .mobui-pl--started .mobui-pl__time{bottom: 10px;}.mobui-pl__bar{position: absolute;left: 4px;right: 4px;bottom: 3px;height: 3px;border-radius: 2px;background: rgba(255,255,255,0.24);overflow: hidden;}.mobui-pl__bar>div{height: 100%;background: #fff;border-radius: 2px;}.mobui-pl__info{flex: 1;min-width: 0;display: flex;flex-direction: column;gap: 8px;}.mobui-pl__top{display: flex;align-items: center;justify-content: space-between;gap: 8px;height: 20px;}body.mobui .mobui-pl__top .mobui-rating{padding: 3px 4px;border-radius: 6px;gap: 2px;font: 500 10px/12px var(--mu-mono);}body.mobui .mobui-pl__top .mobui-rating svg{width: 10px;height: 10px;}.mobui-pl__date{font: 500 12px/14px var(--mu-sans);color: rgba(255,255,255,0.48);white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-pl__seen{display: inline-flex;align-items: center;gap: 8px;flex-shrink: 0;font: 700 10px/12px var(--mu-mono);letter-spacing: 0.5px;text-transform: uppercase;color: #fff;}.mobui-pl__seen svg{width: 16px;height: 16px;}.mobui-pl__title{font: 500 14px/16px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-pl--seen .mobui-pl__thumb img{opacity: 0.5;}.mobui-pl--seen .mobui-pl__title{color: rgba(255,255,255,0.48);}.mobui-online__row--wrap{flex-wrap: wrap;}.mobui-online__row--wrap .mobui-online__source{flex: 1 1 100%;}.mobui-online__row--wrap .mobui-online__sort,.mobui-online__row--wrap .mobui-online__view{flex: 1 1 0;justify-content: center;}body.mobui .loading-layer{background: transparent !important;padding-bottom: calc(var(--mu-safe-bottom) + 96px) !important;}body.mobui-player-open .loading-layer{padding-bottom: calc(var(--mu-safe-bottom) + 24px) !important;}body.mobui .loading-layer__box{gap: 10px;padding: 8px 18px 8px 10px !important;border-radius: 999px !important;border: 1px solid var(--mu-glass-border);background: var(--mu-glass) !important;-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);filter: drop-shadow(0 8px 15px rgba(0,0,0,0.28));color: #fff;}body.mobui .loading-layer__ico{width: 24px;height: 24px;order: -1;}body.mobui .loading-layer__text{font: 500 15px/20px var(--mu-sans);margin: 0 !important;padding: 0 !important;}.mobui-autoplay{position: fixed;inset: 0;z-index: 10000;display: flex;align-items: center;justify-content: center;}.mobui-autoplay__btn{display: flex;align-items: center;gap: 10px;height: 48px;padding: 0 24px 0 20px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);color: #fff;font: 500 16px/20px var(--mu-sans);}.mobui-autoplay__btn svg{width: 12px;height: 16px;}.mobui-autoplay__btn path{fill: #fff;}body.mobui-autoplay-wait .player-video__loader,body.mobui-autoplay-wait .loading-layer{display: none !important;}.mobui-online__row{margin-top: 0;}.mobui-online__ctl,.mobui-online__pick{border-radius: 8px;}.mobui-online__pick>div{gap: 4px;}.mobui-online__pick small{font: 500 10px/12px var(--mu-mono);color: rgba(255,255,255,0.64);}.mobui-online__pick{min-height: 48px;padding: 7px 12px;}.mobui-online__source.mobui-online__pick{flex: none;width: 100%;min-height: 64px;padding: 11px 12px;}.mobui-online__source.mobui-online__pick>div{gap: 8px;flex: 1;}.mobui-online__srcline{display: flex;align-items: center;gap: 8px;min-width: 0;}.mobui-online__source .mobui-online__q{flex: none;padding: 3px 8px;border-radius: 4px;background: #fff;color: #292929;font: 700 12px/14px var(--mu-mono);text-transform: uppercase;}.mobui-online__source .mobui-online__name{font: 500 14px/16px var(--mu-sans);color: #fff;}.mobui-online--flat .mobui-online__season{cursor: default;}.mobui-online--flat .mobui-online__season svg{display: none;}.mobui-online--flat .mobui-online__season:active{background: var(--mu-glass);}.mobui-online__sep--tools{margin: 2px 0 0 !important;}.mobui-online__row--tools{justify-content: space-between;}.mobui-online__row--tools .mobui-online__ctl{flex: none;height: 36px;padding: 7px 12px;}.mobui-online__row--end{justify-content: flex-end;}.mobui-online__ranges{display: flex;gap: 8px;margin: 8px -16px 0;padding: 0 16px;overflow-x: auto;-webkit-overflow-scrolling: touch;scrollbar-width: none;}.mobui-online__ranges:empty{display: none;}.mobui-online__ranges::-webkit-scrollbar{display: none;}.mobui-online__range{flex: none;height: 36px;box-sizing: border-box;padding: 9px 12px;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 500 14px/16px var(--mu-sans);color: #fff;white-space: nowrap;cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-online__range.on{background: #fff;border-color: #fff;color: #292929;}body.mobui-onl .online-prestige.mobui-ep.mobui-ep--out{display: none !important;}body.mobui-onl .online-prestige.mobui-ep--ghost{display: none !important;}.mobui-online--loading .mobui-online__season small,.mobui-online--loading .mobui-online__season b{color: transparent !important;border-radius: 4px;background: linear-gradient(90deg,rgba(255,255,255,0.06) 0%,rgba(255,255,255,0.12) 50%,rgba(255,255,255,0.06) 100%);background-size: 200% 100%;animation: mobui-skel 1.4s ease-in-out infinite;}.mobui-online--loading .mobui-online__season small{width: 56px;}.mobui-online--loading .mobui-online__season b{width: 72px;}.mobui-online--loading .mobui-online__season svg,.mobui-online--loading .mobui-online__ranges{visibility: hidden;}.mobui-online__watch.mobui-skel-btn{color: transparent !important;pointer-events: none;min-width: 180px;border-color: transparent !important;box-shadow: none !important;-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);background: linear-gradient(100deg,rgba(255,255,255,0.16) 30%,rgba(255,255,255,0.5) 50%,rgba(255,255,255,0.16) 70%) !important;background-size: 250% 100% !important;animation: mobui-skel 1.1s linear infinite;}.mobui-online__watch.mobui-btn-in{animation: mobui-btn-in .35s ease-out;}@keyframes mobui-btn-in{from{opacity: 0;}to{opacity: 1;}}.mobui-online__watch.mobui-skel-btn svg,.mobui-online__watch.mobui-skel-btn span{visibility: hidden;}body.mobui .card.mobui-card-el .card__icons{top: auto !important;left: auto !important;right: 8px !important;bottom: 8px !important;display: block;}body.mobui .card.mobui-card-el .card__icons-inner{display: flex;flex-direction: column;gap: 4px;padding: 0 !important;margin: 0 !important;border-radius: 0 !important;background: none !important;box-shadow: none !important;-webkit-backdrop-filter: none !important;backdrop-filter: none !important;}body.mobui .card.mobui-card-el .card__icons-inner::before{display: none !important;}body.mobui .card.mobui-card-el .card__icon{width: 24px !important;height: 24px !important;margin: 0 !important;padding: 0 !important;flex: none;box-sizing: border-box;border-radius: 12px !important;border: 1px solid var(--mu-glass-border);background-color: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);background-repeat: no-repeat !important;background-position: 50% 50% !important;}body.mobui .card.mobui-card-el .card__icon.icon--book{background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2016%2016%22%3E%3Cpath%20d%3D%22M10.5%203.5C10.7652%203.5%2011.0196%203.60536%2011.2071%203.79289C11.3946%203.98043%2011.5%204.23478%2011.5%204.5V12C11.5%2012.0876%2011.477%2012.1736%2011.4332%2012.2494C11.3895%2012.3253%2011.3267%2012.3884%2011.2509%2012.4323C11.1752%2012.4763%2011.0892%2012.4995%2011.0017%2012.4998C10.9141%2012.5001%2010.828%2012.4774%2010.752%2012.434L8.496%2011.145C8.34494%2011.0587%208.17397%2011.0133%208%2011.0133C7.82603%2011.0133%207.65506%2011.0587%207.504%2011.145L5.248%2012.434C5.17197%2012.4774%205.08587%2012.5001%204.99831%2012.4998C4.91075%2012.4995%204.82481%2012.4763%204.74907%2012.4323C4.67334%2012.3884%204.61047%2012.3253%204.56676%2012.2494C4.52305%2012.1736%204.50003%2012.0876%204.5%2012V4.5C4.5%204.23478%204.60536%203.98043%204.79289%203.79289C4.98043%203.60536%205.23478%203.5%205.5%203.5H10.5Z%22%20fill%3D%22white%22%20stroke%3D%22white%22%20stroke-width%3D%220.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\") !important;background-size: 16px 16px !important;}body.mobui .card.mobui-card-el .card__icon.icon--like{background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20d%3D%22M1%204.74999C1.00001%204.19359%201.1688%203.65028%201.48407%203.19182C1.79934%202.73336%202.24626%202.38132%202.7658%202.18219C3.28535%201.98306%203.85308%201.94621%204.39401%202.07651C4.93493%202.20681%205.42361%202.49813%205.7955%202.91199C5.82169%202.94%205.85336%202.96232%205.88854%202.97759C5.92372%202.99285%205.96165%203.00073%206%203.00073C6.03835%203.00073%206.07628%202.99285%206.11146%202.97759C6.14664%202.96232%206.17831%202.94%206.2045%202.91199C6.57522%202.49544%207.06401%202.20167%207.60582%202.06979C8.14762%201.93791%208.71675%201.97416%209.23744%202.17373C9.75813%202.3733%2010.2057%202.72672%2010.5206%203.18694C10.8354%203.64717%2011.0027%204.19237%2011%204.74999C11%205.89499%2010.25%206.74999%209.5%207.49999L6.754%2010.1565C6.66083%2010.2635%206.54596%2010.3494%206.41702%2010.4086C6.28808%2010.4678%206.14802%2010.4989%206.00614%2010.4998C5.86427%2010.5007%205.72382%2010.4714%205.59414%2010.4139C5.46446%2010.3563%205.34851%2010.2718%205.254%2010.166L2.5%207.49999C1.75%206.74999%201%205.89999%201%204.74999Z%22%20fill%3D%22white%22%20stroke%3D%22white%22%20stroke-width%3D%220.75%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3C/svg%3E\") !important;background-size: 12px 12px !important;}body.mobui .card.mobui-card-el .card__icon.icon--wath{background-image: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20d%3D%22M6%200.625C8.96853%200.625%2011.375%203.03147%2011.375%206C11.375%208.96853%208.96853%2011.375%206%2011.375C3.03147%2011.375%200.625%208.96853%200.625%206C0.625%203.03147%203.03147%200.625%206%200.625ZM6%202.75C5.58579%202.75%205.25%203.08579%205.25%203.5V6C5.25%206.19891%205.32907%206.38962%205.46973%206.53027L6.96973%208.03027C7.26262%208.32317%207.73738%208.32317%208.03027%208.03027C8.32317%207.73738%208.32317%207.26262%208.03027%206.96973L6.75%205.68945V3.5C6.75%203.08579%206.41421%202.75%206%202.75Z%22%20fill%3D%22white%22/%3E%3C/svg%3E\") !important;background-size: 12px 12px !important;}body.mobui .card.mobui-card-el .card__icon.icon--history{display: none !important;}body.mobui .mobui-line--wide .card__icons{display: none !important;}.mobui-fav__body{display: flex;flex-direction: column;gap: 24px;padding-bottom: 24px;}.mobui-fav__sec + .mobui-fav__sec{margin-top: 8px;}.mobui-fav__tabs{display: flex;gap: 12px;padding: 0 24px;overflow-x: auto;scrollbar-width: none;}.mobui-fav__tabs::-webkit-scrollbar{display: none;}.mobui-fav__tab{flex: none;display: flex;align-items: center;gap: 8px;height: 40px;box-sizing: border-box;padding: 9px 10px 9px 16px;border-radius: 999px;border: 1px solid rgba(255,255,255,0.16);background: rgba(255,255,255,0.08);-webkit-backdrop-filter: blur(16px);backdrop-filter: blur(16px);cursor: pointer;-webkit-tap-highlight-color: transparent;}.mobui-fav__tab span{font: 600 12px/16px var(--mu-mono);text-transform: uppercase;color: rgba(255,255,255,0.64);}.mobui-fav__tab b{font: 500 12px/16px var(--mu-mono);color: #fff;padding: 2px 8px;border-radius: 999px;background: rgba(255,255,255,0.12);}.mobui-fav__tab.on{background: #fff;border-color: #fff;}.mobui-fav__tab.on span{color: #292929;}.mobui-fav__tab.on b{background: #292929;color: #fff;}.mobui-fav__sec{display: flex;flex-direction: column;gap: 16px;}.mobui-fav__head{display: flex;align-items: center;justify-content: space-between;gap: 16px;padding: 0 24px;}.mobui-fav__title{font: 500 20px/24px var(--mu-sans);color: #fff;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;}.mobui-fav__title span{color: rgba(255,255,255,0.48);margin-left: 4px;}.mobui-fav__all{flex: none;display: flex;align-items: center;gap: 4px;padding: 7px 5px 7px 12px;border-radius: 8px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 400 14px/16px var(--mu-mono);color: #fff;cursor: pointer;}.mobui-fav__all svg{width: 16px;height: 16px;}.mobui-fav__row{display: flex;gap: 16px;padding: 0 24px;overflow-x: auto;-webkit-overflow-scrolling: touch;scrollbar-width: none;}.mobui-fav__row::-webkit-scrollbar{display: none;}.mobui-fav--empty .mobui-fav__body{min-height: calc(100vh - 260px);justify-content: center;}.mobui-fav__empty{display: flex;flex-direction: column;align-items: center;text-align: center;padding: 0 24px;}.mobui-fav__empty-t{font: 500 32px/40px var(--mu-sans);color: #fff;}.mobui-fav__empty-d{font: 400 16px/24px var(--mu-sans);color: rgba(255,255,255,0.64);margin-top: 24px;max-width: 338px;}.mobui-fav__update{margin-top: 32px;}.mobui-fav__update svg{width: 20px;height: 20px;}.mobui-tabbar__tabs{position: relative;}.mobui-tabbar__pill{--i: 0;--n: 4;position: absolute;top: 3px;bottom: 3px;border-radius: 24px;background: #fff;left: calc(4px + var(--i) * (100% - 8px) / var(--n));width: calc((100% - 8px) / var(--n));transition: left 0.32s cubic-bezier(0.2,0.8,0.2,1),opacity 0.2s;pointer-events: none;z-index: 0;}.mobui-tabbar__back{display: flex !important;width: 0 !important;margin-right: -8px;opacity: 0;transform: scale(0.6);border-width: 0 !important;overflow: hidden;pointer-events: none;transition: width 0.32s cubic-bezier(0.2,0.8,0.2,1),margin-right 0.32s cubic-bezier(0.2,0.8,0.2,1),opacity 0.32s cubic-bezier(0.2,0.8,0.2,1),transform 0.32s cubic-bezier(0.2,0.8,0.2,1);}.mobui-tabbar.with-back .mobui-tabbar__back{width: 56px !important;margin-right: 0;opacity: 1;transform: none;border-width: 1px !important;pointer-events: auto;}.mobui-tabbar__pill--off{opacity: 0;}.mobui-tab{position: relative;z-index: 1;transition: color 0.2s;}.mobui-tab.active{background: transparent !important;}body.mobui .activity{transition: none !important;}body.mobui .activity--active{animation: mobui-page-in 0.22s cubic-bezier(0.2,0.8,0.2,1);}@keyframes mobui-page-in{from{opacity: 0;transform: translateY(8px);}to{opacity: 1;transform: none;}}body.mobui .activity--active.mobui-reveal{animation: mobui-page-in 0.22s cubic-bezier(0.2,0.8,0.2,1);}@media (prefers-reduced-motion: reduce){body.mobui .activity--active{animation: none;}.mobui-tabbar__pill,.mobui-tabbar__back{transition: none;}}.mobui-fav__update.mobui-busy{pointer-events: none;opacity: 0.8;}.mobui-fav__update.mobui-busy svg{animation: mobui-spin-cw 0.9s linear infinite;}@keyframes mobui-spin-cw{to{transform: rotate(360deg);}}.mobui-online.mobui-online--full{position: relative;z-index: 0;}.mobui-online--full .mobui-online__cover{margin: 0 -16px;position: relative;height: calc(150vw - 192px);}.mobui-online--full .mobui-online__poster{position: static;height: 100%;border-radius: 0;overflow: visible;background: none;}.mobui-online--full .mobui-online__poster::before,.mobui-online--full .mobui-online__poster::after,.mobui-online--full .mobui-online__logo{display: none;}.activity.mobui-act-full{top: calc(-1 * var(--mu-head)) !important;height: calc(100% + var(--mu-head)) !important;}.mobui-online--full .mobui-online__img{top: 0;left: 0;right: 0;bottom: auto;height: 150vw;z-index: -1;-webkit-mask-image: linear-gradient(180deg,#000 50%,rgba(0,0,0,.998) 54.17%,rgba(0,0,0,.981) 58.33%,rgba(0,0,0,.938) 62.5%,rgba(0,0,0,.852) 66.67%,rgba(0,0,0,.711) 70.83%,rgba(0,0,0,.5) 75%,rgba(0,0,0,.289) 79.17%,rgba(0,0,0,.148) 83.33%,rgba(0,0,0,.063) 87.5%,rgba(0,0,0,.019) 91.67%,rgba(0,0,0,.01) 95.83%,transparent 100%);mask-image: linear-gradient(180deg,#000 50%,rgba(0,0,0,.998) 54.17%,rgba(0,0,0,.981) 58.33%,rgba(0,0,0,.938) 62.5%,rgba(0,0,0,.852) 66.67%,rgba(0,0,0,.711) 70.83%,rgba(0,0,0,.5) 75%,rgba(0,0,0,.289) 79.17%,rgba(0,0,0,.148) 83.33%,rgba(0,0,0,.063) 87.5%,rgba(0,0,0,.019) 91.67%,rgba(0,0,0,.01) 95.83%,transparent 100%);}.mobui-online--full .mobui-online__badges{top: calc(var(--mu-full-head,64px) + 24px);left: 16px;right: 72px;gap: 8px;}.mobui-online--full .mobui-online__poster>.mobui-online__favs{position: absolute;top: calc(var(--mu-full-head,64px) + 24px);right: 16px;z-index: 3;}.mobui-online--full .mobui-online__bottom{left: 16px;right: 16px;bottom: 0;}.mobui-online--full .mobui-online__watch{padding: 16px 24px;gap: 12px;}.mobui-online--full .mobui-online__title{font: 500 24px/32px var(--mu-sans);margin-top: 0;}.mobui-online--full .mobui-online__rates{margin-top: 8px;}.mobui-online--full .mobui-online__descr{font-size: 14px;-webkit-line-clamp: 3;}.mobui-online--full.mobui-online--open .mobui-online__descr{-webkit-line-clamp: unset;}.mobui-bg--solid .mobui-bg__img{opacity: 0 !important;}.mobui-bg--solid .mobui-bg__overlay{background-color: rgba(0,0,0,0.24);}body.mobui-full-head .mobui-head{background: rgba(41,41,41,0.32);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);border-bottom: 1px solid rgba(255,255,255,0.08);box-shadow: 0 8px 15px rgba(0,0,0,0.28);}body.mobui .activity .scroll:not(.scroll--horizontal),body.mobui .scroll__content{overscroll-behavior-y: none;}html,body{overscroll-behavior-y: none;}.mobui-skel--full .mobui-skel__cover{margin-left: -16px;margin-right: -16px;height: calc(150vw - 192px);border-radius: 0;}.mobui-yt-sound{position: fixed;left: 50%;bottom: calc(150px + var(--mu-safe-bottom));transform: translateX(-50%);z-index: 100000;display: flex;align-items: center;gap: 8px;height: 48px;padding: 0 20px 0 16px;box-sizing: border-box;border-radius: 999px;border: 1px solid var(--mu-glass-border);background: var(--mu-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);color: #fff;font: 600 16px/20px var(--mu-sans);white-space: nowrap;}.mobui-yt-sound svg{width: 24px;height: 24px;}.mobui-nova-off .nova-plus-root{display: none !important;}body.mobui-onl .scroll__body>.online-prestige--folder{grid-column: 1 / -1;}body.mobui-onl .online-prestige--folder.mobui-fold{display: flex !important;align-items: center;gap: 16px;width: auto !important;min-width: 0;margin: 0 !important;padding: 12px 16px 12px 12px !important;box-sizing: border-box;border-radius: 16px !important;border: 1px solid var(--mu-glass-border);background: rgba(255,255,255,0.04) !important;-webkit-tap-highlight-color: transparent;}body.mobui-onl .online-prestige--folder.mobui-fold:active{background: rgba(255,255,255,0.08) !important;}body.mobui-onl .mobui-fold .online-prestige__folder{flex-shrink: 0;width: 64px !important;height: 96px !important;padding: 0 !important;margin: 0 !important;border-radius: 8px;overflow: hidden;background: rgba(255,255,255,0.06);display: flex;align-items: center;justify-content: center;}body.mobui-onl .mobui-fold .online-prestige__folder>img{width: 100% !important;height: 100% !important;object-fit: cover;border-radius: 0 !important;display: block;}body.mobui-onl .mobui-fold .online-prestige__folder>img[src*=\"img_broken\"]{width: 32px !important;height: 32px !important;object-fit: contain;opacity: 0.3;}body.mobui-onl .mobui-fold .online-prestige__folder>svg{width: 32px !important;height: 32px !important;opacity: 0.5;}body.mobui-onl .mobui-fold .online-prestige__body{flex: 1;min-width: 0;padding: 0 !important;display: flex;flex-direction: column;gap: 4px;}body.mobui-onl .mobui-fold .online-prestige__head{display: block;margin: 0 !important;}body.mobui-onl .mobui-fold .online-prestige__title{font: 600 16px/20px var(--mu-sans) !important;color: #fff;white-space: normal !important;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}body.mobui-onl .mobui-fold .online-prestige__time:empty{display: none;}body.mobui-onl .mobui-fold .online-prestige__time{font: 500 12px/16px var(--mu-mono);color: var(--mu-text-3);margin: 4px 0 0 !important;}body.mobui-onl .mobui-fold .online-prestige__footer{margin: 0 !important;display: block;}body.mobui-onl .mobui-fold .online-prestige__info{font: 500 12px/16px var(--mu-mono) !important;color: var(--mu-text-2) !important;white-space: normal;}body.mobui-onl .mobui-fold .online-prestige-split{margin: 0 6px;opacity: 0.6;}.mobui-fold__go{flex-shrink: 0;width: 24px;height: 24px;display: flex;align-items: center;justify-content: center;opacity: 0.48;}.mobui-fold__go svg{width: 24px;height: 24px;}body.mobui-onl .scroll__body>.mobui-fold-title{grid-column: 1 / -1;font: 600 20px/28px var(--mu-sans);color: #fff;margin: 8px 0 0;}body.mobui{--mu-head: calc(104px * var(--dk,1));--fd-pad: calc(80px * var(--dk,1));--fd-glass: rgba(41,41,41,0.32);--fd-glass-border: rgba(255,255,255,0.08);}body.mobui .mobui-tabbar{display: none !important;}body.mobui .activity__body>div>.scroll>.scroll__content{padding-bottom: calc(80px * var(--dk,1));}.fd-pill{display: flex;align-items: center;box-sizing: border-box;height: calc(80px * var(--dk,1));padding: calc(7px * var(--dk,1));border-radius: 999px;border: 1px solid var(--fd-glass-border);background: var(--fd-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);}.fd-hbtn{flex-shrink: 0;width: calc(64px * var(--dk,1));height: calc(64px * var(--dk,1));border-radius: 999px;display: flex;align-items: center;justify-content: center;gap: calc(8px * var(--dk,1));color: #fff;cursor: pointer;transition: background 0.15s,color 0.15s;}.fd-hbtn svg{width: calc(32px * var(--dk,1)) !important;height: calc(32px * var(--dk,1)) !important;}.fd-hbtn:hover{background: rgba(255,255,255,0.12);}.fd-hbtn--text{width: calc(128px * var(--dk,1));box-sizing: border-box;padding: 0 calc(12px * var(--dk,1)) 0 calc(8px * var(--dk,1));font: 500 calc(20px * var(--dk,1))/calc(24px * var(--dk,1)) var(--mu-sans);}.fd-hbtn--text svg{width: calc(24px * var(--dk,1)) !important;height: calc(24px * var(--dk,1)) !important;}.fd-pill__div{flex-shrink: 0;width: 1px;height: calc(32px * var(--dk,1));margin: 0 calc(8px * var(--dk,1));background: rgba(255,255,255,0.16);}body.mobui .head{pointer-events: none;}body.mobui .fd-head{pointer-events: auto;}.mobui-head.fd-head{height: var(--mu-head);padding: calc(24px * var(--dk,1)) calc(32px * var(--dk,1)) 0;align-items: center;}.fd-head .mobui-head__leading{gap: calc(48px * var(--dk,1));}.fd-head .mobui-head__menu{width: calc(64px * var(--dk,1));height: calc(64px * var(--dk,1));}.fd-head .mobui-head__title{font: 400 calc(32px * var(--dk,1))/calc(40px * var(--dk,1)) var(--mu-sans);}.fd-head .mobui-head__sub{font: 600 calc(16px * var(--dk,1))/calc(20px * var(--dk,1)) var(--mu-mono);}.fd-head .mobui-head__actions{gap: calc(16px * var(--dk,1));padding: calc(7px * var(--dk,1)) calc(7px * var(--dk,1)) calc(7px * var(--dk,1)) calc(7px * var(--dk,1));}.fd-head .mobui-head__bell{width: calc(64px * var(--dk,1));height: calc(64px * var(--dk,1));position: relative;}.fd-head .mobui-head__bell.has-new::after{content: '';position: absolute;top: calc(14px * var(--dk,1));right: calc(15px * var(--dk,1));width: calc(10px * var(--dk,1));height: calc(10px * var(--dk,1));border-radius: 50%;background: #76e67a;}.fd-head .mobui-head__avatar{width: calc(64px * var(--dk,1));height: calc(64px * var(--dk,1));font: 400 calc(28px * var(--dk,1))/calc(32px * var(--dk,1)) var(--mu-mono);border-color: rgba(255,255,255,0.16);cursor: pointer;}body.mobui:has(.activity--active .mobui-hero) .wrap__content{padding-top: 0 !important;}body.mobui:has(.activity--active .mobui-hero) .activity--active .activity__body,body.mobui:has(.activity--active .mobui-hero) .activity--active .activity__body>div,body.mobui:has(.activity--active .mobui-hero) .activity--active .activity__body>div>.scroll{height: 100% !important;}body.mobui .mobui-hero{position: relative;height: calc(893px * var(--dk,1));margin: -11px 0 0;overflow: visible;}body.mobui .mobui-hero__track{position: absolute;left: 0;right: 0;top: 0;height: calc(1180px * var(--dk,1));display: block;transform: none !important;transition: none;pointer-events: none;}body.mobui .mobui-hero__slide{position: absolute;inset: 0;padding: 0;opacity: 0;visibility: hidden;transition: opacity 0.7s ease,visibility 0s linear 0.7s;}body.mobui .mobui-hero__slide.on{opacity: 1;visibility: visible;transition: opacity 0.7s ease,visibility 0s;}.fd-hero__bd{position: absolute;inset: 0;width: 100%;height: 100%;object-fit: cover;object-position: center top;opacity: 0;transition: opacity 0.4s;-webkit-mask-image: linear-gradient(to bottom,#000 50%,rgba(0,0,0,0.98) 58.3%,rgba(0,0,0,0.85) 66.7%,rgba(0,0,0,0.5) 75%,rgba(0,0,0,0.15) 83.3%,rgba(0,0,0,0.02) 91.7%,transparent 100%);mask-image: linear-gradient(to bottom,#000 50%,rgba(0,0,0,0.98) 58.3%,rgba(0,0,0,0.85) 66.7%,rgba(0,0,0,0.5) 75%,rgba(0,0,0,0.15) 83.3%,rgba(0,0,0,0.02) 91.7%,transparent 100%);}.fd-hero__bd.loaded{opacity: 1;}body.mobui .mobui-hero__slide::after{content: '';position: absolute;inset: 0;background: rgba(0,0,0,0.24);-webkit-mask-image: linear-gradient(to bottom,#000 50%,transparent 100%);mask-image: linear-gradient(to bottom,#000 50%,transparent 100%);pointer-events: none;}.fd-hero__info{position: absolute;left: var(--fd-pad);bottom: calc(351px * var(--dk,1));width: calc(912px * var(--dk,1));z-index: 2;display: flex;flex-direction: column;pointer-events: auto;}.fd-hero__title{font: 500 calc(64px * var(--dk,1))/1.2 var(--mu-sans);color: #fff;cursor: pointer;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;}.fd-hero__meta{display: flex;align-items: center;gap: calc(17px * var(--dk,1));margin-top: calc(24px * var(--dk,1));font: 500 calc(20px * var(--dk,1))/calc(24px * var(--dk,1)) var(--mu-sans);color: rgba(255,255,255,0.64);white-space: nowrap;}.fd-hero__meta .mobui-sep{width: calc(6px * var(--dk,1));height: calc(6px * var(--dk,1));border-radius: calc(3px * var(--dk,1));background: rgba(255,255,255,0.64);}.fd-hero__descr{margin-top: calc(24px * var(--dk,1));font: 400 calc(20px * var(--dk,1))/calc(32px * var(--dk,1)) var(--mu-sans);color: #fff;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;overflow: hidden;}.fd-hero__btns{display: flex;align-items: center;gap: calc(16px * var(--dk,1));margin-top: calc(40px * var(--dk,1));}.fd-btn{display: inline-flex;align-items: center;justify-content: center;gap: calc(16px * var(--dk,1));box-sizing: border-box;width: calc(240px * var(--dk,1));height: calc(64px * var(--dk,1));padding: 0 calc(32px * var(--dk,1));border-radius: calc(48px * var(--dk,1));border: 1px solid var(--fd-glass-border);background: var(--fd-glass);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);font: 500 calc(20px * var(--dk,1))/calc(24px * var(--dk,1)) var(--mu-sans);color: #fff;white-space: pre;cursor: pointer;transition: background 0.15s,color 0.15s,transform 0.15s;}.fd-btn svg{width: calc(24px * var(--dk,1)) !important;height: calc(24px * var(--dk,1)) !important;flex-shrink: 0;}.fd-btn:hover{background: rgba(255,255,255,0.16);}.fd-btn--white{background: #fff;border-color: #fff;color: #292929;}.fd-btn--white:hover{background: rgba(255,255,255,0.88);}.fd-btn--white svg{width: calc(14px * var(--dk,1)) !important;height: calc(18px * var(--dk,1)) !important;}.fd-btn--icon{width: calc(64px * var(--dk,1));padding: 0;}.fd-btn.mobui-hero__book.on path{fill: #fff;}.fd-hero__trailer{display: none;}.fd-hero__trailer.on{display: inline-flex;width: auto;min-width: calc(240px * var(--dk,1));}body.mobui .mobui-hero__pager{position: absolute;right: var(--fd-pad);bottom: calc(64px * var(--dk,1));margin: 0;z-index: 2;gap: calc(16px * var(--dk,1));padding: calc(12px * var(--dk,1)) calc(17px * var(--dk,1));pointer-events: auto;}body.mobui .mobui-hero__dots{gap: calc(16px * var(--dk,1));}body.mobui .mobui-hero__dot{width: calc(10px * var(--dk,1));height: calc(10px * var(--dk,1));border-radius: 999px;background: rgba(255,255,255,0.24);}body.mobui .mobui-hero__dot.active{width: calc(48px * var(--dk,1));}body.mobui .mobui-hero__dot::after{border-radius: 999px;}body.mobui .mobui-hero__dot:hover:not(.active){background: rgba(255,255,255,0.64);}body.mobui .mobui-hero__pause,body.mobui .mobui-hero__pause svg{width: calc(24px * var(--dk,1));height: calc(24px * var(--dk,1));}body.mobui .mobui-hero--wait .mobui-hero__track,body.mobui .mobui-hero--wait .mobui-hero__pager{display: none;}body.mobui .activity__body .items-line{position: relative;z-index: 1;padding-bottom: calc(48px * var(--dk,1));}body.mobui .items-line__head{padding: 0 var(--fd-pad);margin-bottom: calc(16px * var(--dk,1));min-height: calc(40px * var(--dk,1));}body.mobui .items-line__title,body.mobui .items-line__title .full-person__name{font: 500 calc(32px * var(--dk,1))/calc(40px * var(--dk,1)) var(--mu-sans) !important;}body.mobui .items-line__more{gap: calc(8px * var(--dk,1));padding: calc(12px * var(--dk,1)) calc(12px * var(--dk,1)) calc(12px * var(--dk,1)) calc(20px * var(--dk,1));border-radius: calc(12px * var(--dk,1));font: 400 calc(20px * var(--dk,1))/calc(24px * var(--dk,1)) var(--mu-mono);cursor: pointer;}body.mobui .items-line__more svg{width: calc(24px * var(--dk,1));height: calc(24px * var(--dk,1));}body.mobui .items-line__more:hover{background: rgba(255,255,255,0.16);}body.mobui .items-line .scroll__body{gap: calc(32px * var(--dk,1));padding: calc(16px * var(--dk,1)) var(--fd-pad);}body.mobui .card.mobui-card-el{width: calc(340px * var(--dk,1)) !important;gap: 0;cursor: pointer;}body.mobui .card.mobui-card-el .card__view{height: calc(510px * var(--dk,1));border-radius: calc(16px * var(--dk,1));overflow: visible;box-shadow: 0 0 calc(8px * var(--dk,1)) rgba(0,0,0,0.32);transition: transform 0.2s ease;}body.mobui .card.mobui-card-el .card__img,body.mobui .card.mobui-card-el .card__view::after{border-radius: calc(16px * var(--dk,1));}body.mobui .card.mobui-card-el .card__view::after{border-color: rgba(255,255,255,0.06);box-shadow: inset 0 calc(2px * var(--dk,1)) calc(8px * var(--dk,1)) rgba(255,255,255,0.16),inset 0 calc(-4px * var(--dk,1)) calc(8px * var(--dk,1)) rgba(0,0,0,0.16);}body.mobui .card.mobui-card-el .card__view,body.mobui .card.mobui-card-el.mobui-press .card__view{transition: transform 0.35s cubic-bezier(0.22,0.61,0.36,1) !important;will-change: transform;-webkit-backface-visibility: hidden;backface-visibility: hidden;}body.mobui .card.mobui-card-el.mobui-press .card__view{transform: none !important;box-shadow: 0 0 calc(8px * var(--dk,1)) rgba(0,0,0,0.32) !important;}body.mobui .card.mobui-card-el.fd-cur .card__view{transform: perspective(calc(1600px * var(--dk,1))) rotateX(var(--fd-rx,0deg)) rotateY(var(--fd-ry,0deg)) scale(1.0588) !important;}body.mobui .card.mobui-card-el .card__view.fd-tilt{transition: transform 0.12s ease-out !important;}.fd-glare{position: absolute;inset: 0;z-index: 5;border-radius: inherit;pointer-events: none;background: radial-gradient(circle at var(--fd-gx,50%) var(--fd-gy,50%),rgba(255,255,255,var(--fd-go,0.2)),rgba(255,255,255,0) 60%);opacity: 0;transition: opacity 0.3s;}body.mobui .card.mobui-card-el.fd-cur .card__view.fd-tilt .fd-glare{opacity: 1;}body.mobui .card.mobui-card-el.focus .card__view{box-shadow: 0 calc(24px * var(--dk,1)) calc(56px * var(--dk,1)) rgba(0,0,0,0.72) !important;}body.mobui .card.mobui-card-el.focus .card__view::after,body.mobui .card.mobui-card-el.hover .card__view::after{border-color: rgba(255,255,255,0.06);}body.mobui .card .card__view,body.mobui .card.focus .card__view,body.mobui .card.hover .card__view,body.mobui .card.animate-trigger-enter .card__view,body.mobui .card-episode .full-episode{animation: none !important;}body.mobui .card-watched{display: none !important;}body.mobui .card.mobui-card-el .mobui-badges{left: calc(16px * var(--dk,1));top: calc(16px * var(--dk,1));gap: calc(8px * var(--dk,1));}body.mobui .card.mobui-card-el .mobui-badge{padding: calc(5px * var(--dk,1)) calc(8px * var(--dk,1));border-radius: calc(8px * var(--dk,1));font: 500 calc(16px * var(--dk,1))/calc(20px * var(--dk,1)) var(--mu-mono);}body.mobui .card.mobui-card-el .mobui-card__rating{left: calc(16px * var(--dk,1));bottom: calc(16px * var(--dk,1));}body.mobui .card.mobui-card-el .mobui-rating{gap: calc(8px * var(--dk,1));padding: calc(7px * var(--dk,1)) calc(12px * var(--dk,1));border-radius: calc(12px * var(--dk,1));font: 500 calc(20px * var(--dk,1))/calc(24px * var(--dk,1)) var(--mu-mono);}body.mobui .card.mobui-card-el .mobui-rating svg{width: calc(24px * var(--dk,1));height: calc(24px * var(--dk,1));}body.mobui .card.mobui-card-el .card__title{margin-top: calc(24px * var(--dk,1));font: 500 calc(24px * var(--dk,1))/calc(32px * var(--dk,1)) var(--mu-sans) !important;max-height: calc(64px * var(--dk,1));}body.mobui .card.mobui-card-el .mobui-meta,body.mobui .card.mobui-card-el .mobui-meta-row{margin-top: calc(8px * var(--dk,1));}body.mobui .card.mobui-card-el .mobui-meta{gap: calc(12px * var(--dk,1));font: 500 calc(16px * var(--dk,1))/calc(20px * var(--dk,1)) var(--mu-mono);color: rgba(255,255,255,0.64);}body.mobui .card.mobui-card-el .mobui-meta .mobui-sep{width: calc(4px * var(--dk,1));height: calc(4px * var(--dk,1));}body.mobui .mobui-line--wide .card.mobui-card-el{width: calc(440px * var(--dk,1)) !important;}body.mobui .mobui-line--wide .card.mobui-card-el .card__view{height: calc(248px * var(--dk,1));}body.mobui .mobui-line--wide .card.mobui-card-el>:not(.card__view){display: none !important;}body.mobui .mobui-line--wide .card.mobui-card-el.fd-cur .card__view{transform: perspective(calc(1600px * var(--dk,1))) rotateX(var(--fd-rx,0deg)) rotateY(var(--fd-ry,0deg)) scale(1.04545) !important;}body.mobui .mobui-line--wide .mobui-wide-img{border-radius: calc(16px * var(--dk,1));}body.mobui .mobui-line--wide .card.mobui-card-el .card__view::before{content: '';display: block !important;position: absolute;inset: 0;border: 0;border-radius: calc(16px * var(--dk,1));background: linear-gradient(to bottom,transparent 50%,rgba(0,0,0,0.48)) !important;opacity: 1 !important;z-index: 2;pointer-events: none;}body.mobui .mobui-line--wide .mobui-badges,body.mobui .mobui-line--wide .mobui-card__rating,body.mobui .mobui-line--wide .mobui-progress{z-index: 3;}body.mobui .mobui-line--wide .mobui-badge{padding: calc(5px * var(--dk,1)) calc(8px * var(--dk,1));font: 500 calc(14px * var(--dk,1))/calc(16px * var(--dk,1)) var(--mu-mono);}body.mobui .mobui-line--wide .mobui-wide-logo{max-width: calc(336px * var(--dk,1));max-height: calc(78px * var(--dk,1));-webkit-filter: drop-shadow(0 0 calc(2px * var(--dk,1)) rgba(0,0,0,0.6)) drop-shadow(0 calc(2px * var(--dk,1)) calc(16px * var(--dk,1)) rgba(0,0,0,0.72));filter: drop-shadow(0 0 calc(2px * var(--dk,1)) rgba(0,0,0,0.6)) drop-shadow(0 calc(2px * var(--dk,1)) calc(16px * var(--dk,1)) rgba(0,0,0,0.72));}body.mobui .mobui-line--wide .mobui-wide-logo.mobui-wide-logo--light{-webkit-filter: brightness(0) invert(1) drop-shadow(0 0 calc(2px * var(--dk,1)) rgba(0,0,0,0.6)) drop-shadow(0 calc(2px * var(--dk,1)) calc(16px * var(--dk,1)) rgba(0,0,0,0.72));filter: brightness(0) invert(1) drop-shadow(0 0 calc(2px * var(--dk,1)) rgba(0,0,0,0.6)) drop-shadow(0 calc(2px * var(--dk,1)) calc(16px * var(--dk,1)) rgba(0,0,0,0.72));}body.mobui .mobui-line--wide .mobui-rating{gap: calc(6px * var(--dk,1));padding: calc(5px * var(--dk,1)) calc(8px * var(--dk,1));border-radius: calc(8px * var(--dk,1));font: 500 calc(16px * var(--dk,1))/calc(20px * var(--dk,1)) var(--mu-mono);}body.mobui .mobui-line--wide .mobui-rating svg{width: calc(16px * var(--dk,1));height: calc(16px * var(--dk,1));}body.mobui .mobui-line--wide .mobui-card__rating{bottom: calc(16px * var(--dk,1));}body.mobui .mobui-line--wide .mobui-has-progress .mobui-card__rating{bottom: calc(38px * var(--dk,1));}body.mobui .mobui-line--wide .mobui-wide-watch{right: calc(16px * var(--dk,1));bottom: calc(22px * var(--dk,1));gap: calc(8px * var(--dk,1));}body.mobui .mobui-line--wide .mobui-has-progress .mobui-wide-watch{bottom: calc(44px * var(--dk,1));}body.mobui .mobui-line--wide .mobui-wide-watch svg{width: calc(20px * var(--dk,1));height: calc(20px * var(--dk,1));}body.mobui .mobui-line--wide .mobui-wide-watch__text{gap: calc(6px * var(--dk,1));font: 500 calc(16px * var(--dk,1))/calc(20px * var(--dk,1)) var(--mu-mono);}body.mobui .mobui-line--wide .mobui-progress{left: calc(16px * var(--dk,1));right: calc(16px * var(--dk,1));bottom: calc(16px * var(--dk,1));height: calc(6px * var(--dk,1));background: rgba(255,255,255,0.24);box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08);}body.mobui .mobui-bg__img{display: none;}body.mobui .mobui-bg__overlay{background-color: rgba(0,0,0,0.24);}.fd-rarr{position: absolute;z-index: 5;width: calc(64px * var(--dk,1));height: calc(64px * var(--dk,1));margin-top: calc(-32px * var(--dk,1));box-sizing: border-box;border-radius: 50%;border: 1px solid rgba(255,255,255,0.08);background: rgba(41,41,41,0.32);-webkit-backdrop-filter: blur(14px);backdrop-filter: blur(14px);cursor: pointer;opacity: 0;visibility: hidden;transition: opacity 0.2s,visibility 0s linear 0.2s,background 0.15s;}.fd-rarr svg{width: 100% !important;height: 100% !important;}.fd-rarr--next{right: var(--fd-pad);}.fd-rarr--prev{left: var(--fd-pad);transform: rotate(180deg);}.fd-shelf:hover>.fd-rarr.on{opacity: 1;visibility: visible;transition: opacity 0.2s,visibility 0s,background 0.15s;}.fd-rarr:hover{background: rgba(41,41,41,0.64);}body.mobui .scroll>.scroll__content>.scroll__body:not(.notransition){transition: transform 0.45s cubic-bezier(0.25,0.8,0.25,1) !important;}.fd-hbtn.focus,.fd-hbtn.hover{background: #fff;color: #292929;}.fd-hbtn.focus svg [stroke=\"white\"],.fd-hbtn.hover svg [stroke=\"white\"]{stroke: #292929;}.fd-hbtn.focus svg [fill=\"white\"],.fd-hbtn.hover svg [fill=\"white\"]{fill: #292929;}.fd-head .mobui-head__avatar.focus{box-shadow: 0 0 0 calc(4px * var(--dk,1)) #fff;}.fd-btn.focus{background: #fff;border-color: #fff;color: #292929;transform: scale(1.06);}.fd-btn.focus svg [stroke=\"white\"]{stroke: #292929;}.fd-btn.focus svg [fill=\"white\"]{fill: #292929;}.fd-btn--white.focus{box-shadow: 0 0 0 calc(4px * var(--dk,1)) rgba(255,255,255,0.32);}body.mobui:has(.activity--active .mobui-hero) .activity--active .activity__body>div>.scroll>.scroll__content{padding-top: 0 !important;}body.mobui .mobui-hero{margin-top: 0 !important;}";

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

    /* ------------------------------------------------------------------ */
    /* Фон                                                                 */
    /* ------------------------------------------------------------------ */

    // Размытый фон рисуем через маленький canvas, а не CSS blur: в iOS размытие
    // обрезается по краю окна и края уходят в тень — сверху это выглядело как
    // тёмный градиент под статус-баром. Уменьшенная картинка, растянутая обратно,
    // даёт то же размытие, но цвет доходит до самого края
    var Bg = {
        el: null,
        src: '',
        image: null,
        init: function () {
            var self = this;
            // Два слоя: новый меш рисуется в скрытом и плавно проявляется поверх старого
            this.el = $('<div class="mobui-bg"><canvas class="mobui-bg__img"></canvas><canvas class="mobui-bg__img"></canvas><div class="mobui-bg__overlay"></div></div>');
            $('body').prepend(this.el);

            // Лёгкое зерно поверх, как «Noise» в генераторе меш-градиентов: убирает полосы
            try {
                var nz = document.createElement('canvas');
                nz.width = nz.height = 96;
                var nc = nz.getContext('2d'), nd = nc.createImageData(96, 96);
                for (var q = 0; q < nd.data.length; q += 4) {
                    var vq = 96 + Math.random() * 64;
                    nd.data[q] = nd.data[q + 1] = nd.data[q + 2] = vq;
                    nd.data[q + 3] = 6;
                }
                nc.putImageData(nd, 0, 0);
                // Зерно в один физический пиксель экрана, а не крупными точками
                var dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
                this.el.find('.mobui-bg__overlay').css({
                    'background-image': 'url(' + nz.toDataURL() + ')',
                    'background-size': Math.round(96 / dpr) + 'px'
                });
            } catch (e) { }

            // Фон принадлежит открытой странице: на главной — текущий слайд,
            // на странице фильма/сериала — его собственный постер
            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                if (e.component === 'main') self.fromHero();
                else if (e.component === 'full') self.fromCard(e.object && e.object.card);
                else if (isOnlineComponent(e.component) || e.component === 'uakino_online') {
                    var ost = e.object && e.object.mobuiOnline;
                    if (ost && ost.solidBg) self.solid(ost.solidBg);
                    else if (coverMode() !== 'full') self.fromCard(e.object && e.object.movie, true);
                }
            });

            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || !e.data || !e.data.movie) return;
                var act = Lampa.Activity.active();
                if (act && act.component === 'full') self.fromCard(e.data.movie);
            });

            var timer;
            window.addEventListener('resize', function () {
                clearTimeout(timer);
                timer = setTimeout(function () { self.draw(); }, 200);
            });
        },
        fromHero: function () {
            var src = $('.mobui-hero').filter(function () { return $(this).data('bg'); }).last().data('bg');
            if (src) this.set(src);
        },

        fromCard: function (card, wide) {
            if (!card) return;
            var path = wide ? (card.backdrop_path || card.poster_path) : (card.poster_path || card.backdrop_path);
            if (path) this.set(tmdbImg(path, 'w500'));
        },

        // Сплошной фон усреднённого цвета картинки — для «Постера на всю ширину»: постер
        // растворяется ровно в этот цвет (как в макете: заливка + затемнение 24%)
        solid: function (src) {
            if (!src || this.src === 'solid:' + src) return;
            this.src = 'solid:' + src;
            var self = this;
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function () {
                if (self.src !== 'solid:' + src) return;
                var rgb = null;
                try {
                    var cv = document.createElement('canvas');
                    cv.width = 24; cv.height = 36;
                    var cx = cv.getContext('2d');
                    cx.drawImage(img, 0, 0, 24, 36);
                    // усреднённый цвет всего постера (низ часто почти чёрный)
                    var d = cx.getImageData(0, 0, 24, 36).data, r = 0, g = 0, b = 0, n = 0;
                    for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
                    rgb = [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
                } catch (e) { }
                if (!rgb) rgb = [20, 20, 20];
                self.el.addClass('mobui-bg--solid').css('background-color', 'rgb(' + rgb.join(',') + ')');
                // статус-бар — тот же цвет с затемнением 24%
                self.color = 'rgb(' + rgb.map(function (v) { return Math.round(v * 0.76); }).join(',') + ')';
                self.paint();
            };
            img.src = src;
        },

        set: function (src) {
            if (!src || src === this.src) return;
            this.src = src;
            if (this.el) this.el.removeClass('mobui-bg--solid');
            var self = this;
            var load = function (cors) {
                var img = new Image();
                if (cors) img.crossOrigin = 'anonymous';
                img.onload = function () {
                    if (self.src !== src) return;
                    self.image = img;
                    self.draw();
                };
                // Сервер картинок без CORS — грузим как обычно, только без подбора цвета
                img.onerror = function () { if (cors && self.src === src) load(false); };
                img.src = src;
            };
            load(true);
        },
        // Фон как в макете: первый экран — меш-градиент из трёх цветов картинки,
        // ниже — один цвет по картинке. Поверх — тёмный слой 64%.
        // Меш едет вверх вместе с прокруткой страницы
        draw: function () {
            var img = this.image;
            if (!img || !this.el) return;

            // Фон как в макете (кадр 2560): сплошной глубокий цвет по картинке — оттенок главного
            // цвета кадра, яркость как у #270918 из макета, сверху затемнение 24%
            var pal0 = this.palette(img);
            var rgb = pal0 ? this.deep(pal0.raw) : [39, 9, 24];
            this.el.find('.mobui-bg__img').removeClass('ready');
            this.el.css('background-color', 'rgb(' + rgb.join(',') + ')');
            this.color = 'rgb(' + rgb.map(function (v) { return Math.round(v * 0.76); }).join(',') + ')';
            this.paint();
        },

        // Цвет из картинки → тот же оттенок с яркостью и насыщенностью фона из макета
        // (#270918: яркость 15%, насыщенность 77%). Серые кадры остаются серыми
        deep: function (c) {
            var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
            var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
            var sv = mx ? d / mx : 0;
            if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
            h = (h * 60 + 360) % 360;
            sv = sv < 0.08 ? sv : Math.max(0.45, Math.min(0.8, sv * 1.2));
            var v = 0.153;
            var C = v * sv, X = C * (1 - Math.abs((h / 60) % 2 - 1)), m = v - C, q;
            q = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
            return q.map(function (t) { return Math.round((t + m) * 255); });
        },

        drawMesh: function () {
            var img = this.image;
            if (!img || !this.el) return;

            var layers = this.el.find('.mobui-bg__img');
            var canvas = layers.filter(':not(.ready)')[0] || layers[0];
            var old = layers.not(canvas);
            var w = window.innerWidth;
            var h = window.innerHeight;
            var pal = this.palette(img);

            canvas.width = Math.round(w / 2);
            canvas.height = Math.round(h / 2);
            var c = canvas.getContext('2d');
            var W = canvas.width, H = canvas.height;

            if (pal) {
                this.mesh(c, W, H, pal);
                this.el.css('background-color', 'rgb(' + pal.base.join(',') + ')');
            }
            else {
                // Картинку не дали прочитать (нет CORS) — размытая картинка, как раньше
                var iw = img.naturalWidth, ih = img.naturalHeight;
                if (!iw || !ih) return;
                var small = document.createElement('canvas');
                small.width = Math.max(4, Math.round(w / 32));
                small.height = Math.max(4, Math.round(h / 32));
                var scale = Math.max(w / iw, h / ih);
                var sw = w / scale, sh = h / scale;
                try {
                    small.getContext('2d').drawImage(img, (iw - sw) / 2, 0, sw, sh, 0, 0, small.width, small.height);
                    c.imageSmoothingEnabled = true;
                    c.drawImage(small, 0, 0, W, H);
                } catch (e) { }
            }

            old.removeClass('ready');
            $(canvas).addClass('ready');
            this.scrollFollow();

            this.tint(pal ? pal.top : null);
        },

        // Палитра как у генераторов меш-градиентов: k-средних по уменьшенной обложке.
        // Самый большой кластер (то, чего в обложке больше всего) — сверху, два других
        // заметных цвета — внизу слева (светлее) и справа. Основа ниже первого экрана —
        // главный цвет, сильно затемнённый
        palette: function (img) {
            try {
                var cw = 32, ch = 48;
                var cv = document.createElement('canvas');
                cv.width = cw; cv.height = ch;
                var cx = cv.getContext('2d');
                cx.drawImage(img, 0, 0, cw, ch);
                var d = cx.getImageData(0, 0, cw, ch).data;

                var px = [];
                for (var i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);

                var dist = function (a, b) { var r = a[0] - b[0], g = a[1] - b[1], bl = a[2] - b[2]; return r * r * 0.3 + g * g * 0.59 + bl * bl * 0.11 + (r * r + g * g + bl * bl) * 0.3; };
                var sat = function (c) { var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx ? (mx - mn) / mx : 0; };
                var lum = function (c) { return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; };

                // Центры: самые далёкие друг от друга пиксели (детерминированно)
                var K = 6, cent = [px[Math.floor(px.length / 2)].slice()];
                while (cent.length < K) {
                    var far = null, fd = -1;
                    for (var p = 0; p < px.length; p += 3) {
                        var md = Infinity;
                        for (var k = 0; k < cent.length; k++) md = Math.min(md, dist(px[p], cent[k]));
                        if (md > fd) { fd = md; far = px[p]; }
                    }
                    cent.push(far.slice());
                }

                var count = [];
                for (var it = 0; it < 8; it++) {
                    var sum = cent.map(function () { return [0, 0, 0]; });
                    count = cent.map(function () { return 0; });
                    px.forEach(function (c) {
                        var bi = 0, bd = Infinity;
                        for (var k = 0; k < cent.length; k++) { var dd = dist(c, cent[k]); if (dd < bd) { bd = dd; bi = k; } }
                        sum[bi][0] += c[0]; sum[bi][1] += c[1]; sum[bi][2] += c[2]; count[bi]++;
                    });
                    cent = cent.map(function (c, k) { return count[k] ? sum[k].map(function (v) { return v / count[k]; }) : c; });
                }

                var cl = cent.map(function (c, k) { return { c: c.map(Math.round), n: count[k] }; })
                    .filter(function (x) { return x.n > 0; });

                // Почти чёрное и почти белое без цвета — не в приоритете
                cl.forEach(function (x) {
                    var l = lum(x.c), sv = sat(x.c);
                    x.w = x.n * (0.4 + sv) * ((l < 28 || (l > 225 && sv < 0.15)) ? 0.25 : 1);
                });
                cl.sort(function (a, b) { return b.w - a.w; });

                var top = cl[0].c;
                var rest = [];
                for (var j = 1; j < cl.length && rest.length < 2; j++) {
                    if (dist(cl[j].c, top) > 1500 && rest.every(function (r) { return dist(r, cl[j].c) > 1500; })) rest.push(cl[j].c);
                }
                while (rest.length < 2) rest.push(cl[Math.min(rest.length + 1, cl.length - 1)].c);
                rest.sort(function (a, b) { return lum(b) - lum(a); });

                // Как в генераторах — чуть сочнее исходника: больше насыщенности и яркости
                var vivid = function (c) {
                    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
                    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), v = mx, sv = mx ? (mx - mn) / mx : 0;
                    var h = 0, dd = mx - mn;
                    if (dd) h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
                    h = (h * 60 + 360) % 360;
                    sv = Math.min(1, sv * 1.35 + 0.05);
                    v = Math.min(1, Math.max(v * 1.15, 0.42));
                    var C = v * sv, X = C * (1 - Math.abs((h / 60) % 2 - 1)), m = v - C, q;
                    q = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
                    return q.map(function (t) { return Math.round((t + m) * 255); });
                };

                return {
                    raw: top,
                    top: vivid(top),
                    left: vivid(rest[0]),
                    right: vivid(rest[1]),
                    base: top.map(function (v) { return Math.round(v * 0.32); })
                };
            } catch (e) { return null; }
        },

        // Мягкий меш: цвет в каждой точке — смесь трёх цветов с весами по расстоянию
        // (как «Soft Bézier»). Считаем на маленькой сетке и растягиваем со сглаживанием
        mesh: function (c, W, H, pal) {
            var gw = 24, gh = Math.max(24, Math.round(24 * H / W));
            var grid = document.createElement('canvas');
            grid.width = gw; grid.height = gh;
            var gx = grid.getContext('2d');
            var img = gx.createImageData(gw, gh);
            var asp = H / W;

            // Два ярких цвета — в верхних углах, главный цвет обложки — ниже, и он же
            // плавно темнеет в основу: шва между первым экраном и заливкой нет
            var pts = [
                { x: -0.1, y: 0.02 * asp, c: pal.left, k: 1 },
                { x: 1.1, y: -0.02 * asp, c: pal.right, k: 1 },
                { x: 0.5, y: 0.85 * asp, c: pal.top, k: 1.8 }
            ];

            for (var y = 0; y < gh; y++) {
                for (var x = 0; x < gw; x++) {
                    var u = x / (gw - 1), v = y / (gh - 1) * asp;
                    var r = 0, g = 0, b = 0, ws = 0;
                    for (var i = 0; i < 3; i++) {
                        var dx = u - pts[i].x, dy = v - pts[i].y;
                        var w = pts[i].k / Math.pow(dx * dx + dy * dy + 0.02, 1.25);
                        r += pts[i].c[0] * w; g += pts[i].c[1] * w; b += pts[i].c[2] * w; ws += w;
                    }
                    var o = (y * gw + x) * 4;
                    img.data[o] = r / ws; img.data[o + 1] = g / ws; img.data[o + 2] = b / ws; img.data[o + 3] = 255;
                }
            }
            gx.putImageData(img, 0, 0);

            c.imageSmoothingEnabled = true;
            try { c.imageSmoothingQuality = 'high'; } catch (e) { }
            c.drawImage(grid, 0, 0, W, H);

            // Низ первого экрана плавно уходит в основу, ниже — ровная заливка
            var base = 'rgba(' + pal.base.join(',') + ',';
            var fade = c.createLinearGradient(0, H * 0.45, 0, H);
            fade.addColorStop(0, base + '0)');
            fade.addColorStop(1, base + '1)');
            c.fillStyle = fade;
            c.fillRect(0, 0, W, H);
        },

        // Меш занимает первый экран и уезжает вместе со страницей
        scrollFollow: function () {
            var self = this;
            if (this.following) return;
            this.following = true;

            var canvas = this.el.find('.mobui-bg__img');
            var raf = 0;
            var update = function () {
                raf = 0;
                var act = Lampa.Activity.active();
                var top = 0;
                try {
                    var box = act && act.activity && $(act.activity.render()).find('.scroll--over, .scroll').first()[0];
                    if (box) top = box.scrollTop || 0;
                    if (!top && box) {
                        var content = box.querySelector('.scroll__content, .scroll__body');
                        var m = content && /translate3?d?\(\s*[-\d.]+px\s*,\s*(-?[\d.]+)px/.exec(content.style.transform || '');
                        if (m) top = -parseFloat(m[1]);
                    }
                } catch (e) { }
                canvas.css('transform', 'translate3d(0,' + (-Math.max(0, top)) + 'px,0)');
            };

            document.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(update); }, { capture: true, passive: true });
            Lampa.Listener.follow('activity', function (e) { if (e.type === 'start') setTimeout(update, 50); });
            setInterval(function () { if (!raf) raf = requestAnimationFrame(update); }, 500);
        },

        // iOS рисует под статус-баром градиент цветом фона страницы (html/body), поверх
        // шапки. Красим фон страницы в цвет верха фона (с учётом затемнения 64%)
        tint: function (col) {
            var color = StatusBar.color;
            if (col) color = 'rgb(' + Math.round(col[0] * 0.36) + ',' + Math.round(col[1] * 0.36) + ',' + Math.round(col[2] * 0.36) + ')';
            this.color = color;
            this.paint();
        },

        paint: function () {
            if (!this.color) return;
            // Пока открыт плеер — чёрный: iOS заливает этим цветом поля по бокам видео на повёрнутом экране
            var c = document.documentElement.classList.contains('mobui-player-black') ? '#000' : Bg.color;
            [document.documentElement, document.body].forEach(function (el) {
                if (el) el.style.setProperty('background-color', c, 'important');
            });

            // Непрозрачный статус-бар iOS красит цветом theme-color — ставим тот же цвет,
            // что у фона под шапкой, чтобы статус-бар и шапка были одной полосой
            if (StatusBar.lockTheme) StatusBar.lockTheme();
        }
    };

    /* ------------------------------------------------------------------ */
    /* Шапка                                                               */
    /* ------------------------------------------------------------------ */

    var Header = {
        el: null,
        init: function () {
            var self = this;

            // Шапка по макету «lampa-new-way» (кадр 2560): слева меню и «Назад», рядом название
            // раздела; справа поиск, уведомления, настройки, полный экран и профиль
            this.el = $(
                '<div class="mobui-head fd-head">' +
                    '<div class="mobui-head__leading">' +
                        '<div class="fd-pill fd-head__nav">' +
                            '<div class="selector fd-hbtn mobui-head__menu">' + icon('fd-menu') + '</div>' +
                            '<i class="fd-pill__div"></i>' +
                            '<div class="selector fd-hbtn fd-hbtn--text fd-head__back">' + icon('fd-back') + '<span>' + esc(t('back')) + '</span></div>' +
                        '</div>' +
                        '<div class="mobui-head__titles"><div class="mobui-head__title"></div><div class="mobui-head__sub"></div></div>' +
                    '</div>' +
                    '<div class="fd-pill mobui-head__actions">' +
                        '<div class="selector fd-hbtn fd-head__search">' + icon('fd-search') + '</div>' +
                        '<div class="selector fd-hbtn mobui-head__bell">' + icon('fd-bell') + '</div>' +
                        '<div class="selector fd-hbtn fd-head__settings">' + icon('fd-bolt') + '</div>' +
                        '<div class="selector fd-hbtn fd-head__full">' + icon('fd-maximize') + '</div>' +
                        '<div class="selector mobui-avatar mobui-head__avatar"></div>' +
                    '</div>' +
                '</div>'
            );

            $('.head').append(this.el);

            this.el.find('.mobui-head__menu').on('hover:enter', function () { Drawer.open(); });
            this.el.find('.fd-head__back').on('hover:enter', function () { Lampa.Controller.back(); });
            this.el.find('.fd-head__search').on('hover:enter', function () { TabBar.go('search'); });
            this.el.find('.mobui-head__bell').on('hover:enter', function () { Notify.open(); });
            this.el.find('.fd-head__settings').on('hover:enter', function () { TabBar.go('settings'); });
            this.el.find('.fd-head__full').on('hover:enter', function () {
                var d = document, el = d.documentElement;
                try {
                    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
                    else (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
                } catch (e) { }
            });
            this.el.find('.mobui-head__avatar').on('hover:enter', function () {
                var p = $('.head .open--profile');
                if (p.length) p.trigger('hover:enter');
                else Lampa.Controller.toggle('settings');
            });

            var title = $('.head .head__title');
            var sync = function () { self.setTitle(title.text()); };

            if (title.length && window.MutationObserver) {
                new MutationObserver(sync).observe(title[0], { childList: true, characterData: true, subtree: true });
            }

            sync();
            this.updateProfile();
            this.updateBell();

            setInterval(function () { self.updateBell(); }, 10000);
            window.addEventListener('resize', function () { self.fitTitle(); });
            setTimeout(function () { self.fitTitle(); }, 300);
        },
        // Подзаголовок под названием раздела — на странице онлайна там название фильма
        setSub: function (text) {
            this.el.find('.mobui-head__sub').text(text || '');
            this.el.toggleClass('mobui-head--sub', !!text);
        },
        setTitle: function (text) {
            text = (text || '').split(' - ')[0].trim();
            this.el.find('.mobui-head__title').text(text);
            this.fitTitle();
        },
        // На компьютере название раздела всегда одного размера (по макету)
        fitTitle: function () { },
        profileName: function () {
            var custom = Lampa.Storage.get('mobui_profile_name', '');
            if (custom) return custom;

            var acc = Lampa.Storage.get('account', '{}') || {};
            if (acc.profile && acc.profile.name) return acc.profile.name;
            if (acc.email) return acc.email.split('@')[0];

            return 'Lampa';
        },
        updateProfile: function () {
            var active = Profiles.active();
            var name = active && active.name ? String(active.name) : this.profileName();
            $('.mobui-avatar').not('.mobui-profiles__avatar').each(function () {
                Profiles.paint($(this), active && active.avatar, name);
            });
            $('.mobui-profile__name').text(name);
        },
        updateBell: function () {
            var count = 0;
            try { count = Feed.unread(); } catch (e) { }
            var bell = this.el.find('.mobui-head__bell').toggleClass('has-new', count > 0);

            // Вырез под точку: iOS не перерисовывает маску, если просто спрятать круг в ней,
            // и колокольчик оставался «надкушенным». Поэтому маску снимаем с иконки целиком
            var g = bell.find('[mask], [data-mask]');
            g.each(function () {
                if (!this.getAttribute('data-mask')) this.setAttribute('data-mask', this.getAttribute('mask'));
                if (count > 0) this.setAttribute('mask', this.getAttribute('data-mask'));
                else this.removeAttribute('mask');
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Нижняя панель                                                       */
    /* ------------------------------------------------------------------ */

    var TabBar = {
        el: null,
        init: function () {
            var self = this;
            var tabs = [
                { id: 'main', icon: 'tab-home', label: Lampa.Lang.translate('title_main') },
                { id: 'search', icon: 'tab-search', label: Lampa.Lang.translate('search') },
                { id: 'favorite', icon: 'tab-bookmark', label: Lampa.Lang.translate('settings_input_links') },
                { id: 'settings', icon: 'tab-settings', label: Lampa.Lang.translate('menu_settings') }
            ];

            this.el = $('<div class="mobui-tabbar"><div class="mobui-tabbar__back">' + icon('chevron-left') + '</div><div class="mobui-tabbar__tabs"></div></div>');

            // Белая «пилюля» активного таба — отдельный слой, который плавно переезжает к нажатому табу
            this.el.find('.mobui-tabbar__tabs').append('<div class="mobui-tabbar__pill"></div>');
            tabs.forEach(function (tab) {
                var item = $('<div class="mobui-tab" data-tab="' + tab.id + '"><div class="mobui-tab__icon">' + icon(tab.icon) + '</div><div class="mobui-tab__label">' + esc(tab.label) + '</div></div>');
                // Пилюля едет сразу по нажатию, не дожидаясь, пока страница соберётся
                onTap(item, function () { self.mark(tab.id); self.go(tab.id); });
                self.el.find('.mobui-tabbar__tabs').append(item);
            });
            $(window).on('resize orientationchange', function () { setTimeout(function () { self.pill(); }, 50); });

            onTap(this.el.find('.mobui-tabbar__back'), function () { Lampa.Controller.back(); });

            $('body').append(this.el);

            Lampa.Listener.follow('activity', function (e) {
                if (e.type === 'start' || e.type === 'archive' || e.type === 'destroy') setTimeout(function () { self.update(); }, 50);
            });

            if (Lampa.Controller.listener) {
                Lampa.Controller.listener.follow('toggle', function () { setTimeout(function () { self.update(); }, 50); });
            }

            this.update();
        },
        // Закрывает всё, что открыто поверх страниц: меню, уведомления, поиск, настройки,
        // «Расширения», модальные окна. Идём «назад», пока не вернёмся к контенту
        closeOverlays: function () {
            Drawer.close(true);
            Notify.close(true);

            if ($('body').hasClass('search--open')) {
                try { Lampa.Search.close(); } catch (e) { }
            }

            for (var guard = 0; guard < 8; guard++) {
                var name = this.controller();
                if (!name || name === 'content' || name === 'head' || name.indexOf('mobui_') === 0) break;

                Lampa.Controller.back();
            }

            if (this.controller() !== 'content') Lampa.Controller.toggle('content');
        },
        controller: function () {
            try { return (Lampa.Controller.enabled() || {}).name || ''; }
            catch (e) { return ''; }
        },
        // Открыто что-то поверх страниц (окно Lampa, «Расширения» и т.п.)
        overlay: function () {
            var name = this.controller();
            return !!name && ['content', 'head', 'menu', 'mobui_drawer', 'mobui_sheet'].indexOf(name) < 0;
        },
        go: function (id) {
            if (id === 'search') {
                if ($('body').hasClass('search--open')) return;
                this.closeOverlays();
                Lampa.Search.open();
                return;
            }

            if (id === 'settings') {
                if ($('body').hasClass('settings--open')) return;
                this.closeOverlays();
                Lampa.Controller.toggle('settings');
                return;
            }

            var act = Lampa.Activity.active();
            var onMain = id === 'main' && act && act.component === 'main' && !$('body').hasClass('search--open') && !this.overlay();
            // Главная уже открыта под поиском или настройками — закрываем их и показываем её,
            // а не собираем главную заново (из-за этого возврат из поиска дёргался)
            var underOverlay = id === 'main' && act && act.component === 'main' && !onMain;

            this.closeOverlays();

            if (underOverlay) {
                var page = act.activity && act.activity.render ? $(act.activity.render()) : $();
                page.removeClass('mobui-reveal');
                if (page[0]) void page[0].offsetWidth;
                page.addClass('mobui-reveal');
                setTimeout(function () { page.removeClass('mobui-reveal'); }, 300);
                this.update();
                return;
            }

            // Уже на главной — не пересоздаём её, а просто поднимаемся наверх
            if (onMain) {
                var scroller = $('.activity--active .activity__body .scroll').eq(0)[0];
                if (scroller) {
                    try { scroller.scrollTo({ top: 0, behavior: 'smooth' }); }
                    catch (e) { MainScroll.set(scroller, 0); }
                }
                return;
            }

            var item = $('.menu .menu__item[data-action="' + id + '"]').eq(0);

            if (item.length) item.trigger('hover:enter');
            else if (id === 'main') {
                Lampa.Activity.push({ url: '', title: Lampa.Lang.translate('title_main'), component: 'main', source: Lampa.Storage.field('source') });
            }
        },
        current: function () {
            var body = $('body');
            if (body.hasClass('search--open')) return 'search';
            if (body.hasClass('settings--open')) return 'settings';

            var ctrl = this.controller();
            if (ctrl.indexOf('extensions') === 0 || ctrl.indexOf('settings') === 0) return 'settings';
            if (this.overlay()) return '';

            var act = Lampa.Activity.active();
            var comp = act && act.component;

            if (comp === 'main') return 'main';
            if (comp === 'bookmarks' || comp === 'mobui_favorites' || (comp === 'favorite' && act.type === 'book')) return 'favorite';

            return '';
        },
        update: function () {
            var cur = this.current();
            var body = $('body');

            // Только что нажали таб, а страница ещё собирается — не дёргаем пилюлю назад
            if (this.pending && Date.now() < this.pendingUntil && cur !== this.pending) cur = this.pending;
            else this.pending = '';

            this.el.find('.mobui-tab').each(function () {
                $(this).toggleClass('active', $(this).data('tab') === cur);
            });

            var canBack = body.hasClass('search--open') || body.hasClass('settings--open') || cur !== 'main';
            this.el.toggleClass('with-back', !!canBack);
            this.pill();

            Drawer.markActive();
        },

        mark: function (id) {
            this.pending = id;
            this.pendingUntil = Date.now() + 1500;
            this.el.find('.mobui-tab').each(function () { $(this).toggleClass('active', $(this).data('tab') === id); });
            this.pill();
        },

        pill: function () {
            var pill = this.el && this.el.find('.mobui-tabbar__pill');
            if (!pill || !pill.length) return;
            var tabs = this.el.find('.mobui-tab');
            var i = tabs.index(tabs.filter('.active'));
            if (i < 0) { pill.addClass('mobui-tabbar__pill--off'); return; }
            pill.removeClass('mobui-tabbar__pill--off');
            // Положение — в долях ряда (табы одинаковой ширины), чтобы пилюля сама подстраивалась,
            // пока ряд плавно сужается под выезжающую кнопку «Назад»
            pill[0].style.setProperty('--i', i);
            pill[0].style.setProperty('--n', tabs.length);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Боковое меню                                                        */
    /* ------------------------------------------------------------------ */

    var MENU_ICONS = {
        main: 'm-home', movie: 'm-movies', tv: 'm-series', cartoon: 'm-cartoons', myperson: 'm-persons',
        catalog: 'm-catalogue', filter: 'm-filter', favorite: 'm-favorites', history: 'm-history',
        subscribes: 'm-subscriptions', timetable: 'm-schedule', mytorrents: 'm-torrents',
        settings: 'm-settings', about: 'm-info', console: 'm-console', edit: 'm-edit'
    };

    var DEFAULT_ORDER = ['main', 'feed', 'movie', 'cartoon', 'tv', 'myperson', 'catalog', 'filter', 'relise', 'anime', 'favorite', 'history', 'subscribes', 'timetable', 'mytorrents'];

    var Drawer = {
        el: null,
        menu: null,
        home: null,
        opened: false,
        editing: false,
        active: 'main',

        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-drawer">' +
                    '<div class="mobui-drawer__scrim"></div>' +
                    '<div class="mobui-drawer__panel">' +
                        '<div class="mobui-drawer__body">' +
                            '<div class="mobui-profile"><div class="mobui-avatar"></div><div class="mobui-profile__name"></div></div>' +
                            // Место для профилей других плагинов — постоянный id, см. Profiles
                            '<div id="fluidity-profiles" class="mobui-profiles"></div>' +
                            '<div class="mobui-divider"></div>' +
                            '<div class="mobui-drawer__menu"></div>' +
                        '</div>' +
                        '<div class="mobui-edit">' +
                            '<div class="mobui-edit__head">' + esc(t('edit_menu')) + '</div>' +
                            '<div class="mobui-edit__list"></div>' +
                            '<div class="mobui-edit__buttons">' +
                                '<div class="mobui-btn mobui-btn--ghost mobui-edit__reset">' + esc(t('reset')) + '</div>' +
                                '<div class="mobui-btn mobui-btn--white mobui-edit__done">' + esc(t('done')) + '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>'
            );

            $('body').append(this.el);

            onTap(this.el.find('.mobui-drawer__scrim'), function () {
                if (self.editing) self.stopEdit(false);
                self.close();
            });

            onTap(this.el.find('.mobui-edit__reset'), function () { self.resetEdit(); });
            onTap(this.el.find('.mobui-edit__done'), function () { self.stopEdit(true); });

            // Пункт меню выбран — сначала возвращаем меню на место, потом срабатывают обработчики пункта
            this.el[0].addEventListener('hover:enter', function (e) {
                var item = $(e.target).closest('.menu__item');
                if (!item.length || !self.opened) return;

                var action = item.data('action');
                if (action === 'edit') return;

                // Запоминаем пункт: следующая открытая страница будет «его»
                if (action) {
                    self.pending = action;
                    clearTimeout(self.pendingTimer);
                    self.pendingTimer = setTimeout(function () { self.pending = ''; }, 3000);
                }

                self.close();
            }, true);

            // Перехватываем стандартный редактор меню
            Lampa.Listener.follow('menu', function (e) {
                if (e.type === 'action' && e.action === 'edit') {
                    e.abort();
                    if (!self.opened) self.open();
                    self.startEdit();
                }
            });

            // Lampa сама вызывает меню (например, кнопкой «влево» с края) — открываем наше
            this.patchMenuController();

            // Страница, открытая из меню, помнит свой пункт — и при возврате «назад» тоже
            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start' || !e.object) return;
                if (self.pending && !e.object.mobuiMenu) {
                    e.object.mobuiMenu = self.pending;
                    self.pending = '';
                }
            });

            this.decorate();
        },

        patchMenuController: function () {
            var self = this;

            Lampa.Controller.add('mobui_drawer', {
                toggle: function () {
                    var panel = self.editing ? self.el.find('.mobui-edit') : self.el.find('.mobui-drawer__body');
                    Lampa.Controller.collectionSet(panel);
                    Lampa.Controller.collectionFocus(false, panel);
                },
                up: function () { if (Navigator.canmove('up')) Navigator.move('up'); },
                down: function () { if (Navigator.canmove('down')) Navigator.move('down'); },
                right: function () { self.close(); },
                back: function () {
                    if (self.editing) self.stopEdit(false);
                    else self.close();
                }
            });

            Lampa.Controller.add('menu', {
                toggle: function () { self.open(); },
                back: function () { self.close(); }
            });
        },

        getMenu: function () {
            if (!this.menu || !this.menu.length) this.menu = $('.menu').eq(0);
            return this.menu;
        },

        decorate: function () {
            var menu = this.getMenu();

            menu.find('.menu__item').each(function () {
                var item = $(this);
                var action = item.data('action');
                var name = MENU_ICONS[action];

                if (name && !item.data('mobui-icon')) {
                    item.find('.menu__ico').html(icon(name));
                    item.data('mobui-icon', true);
                }
            });
        },

        markActive: function () {
            var menu = this.getMenu();
            if (!menu) return;

            // Активен только пункт текущего раздела. На странице фильма, в поиске и т. п.
            // не подсвечиваем ничего
            var cur = TabBar.current ? TabBar.current() : '';
            var act = Lampa.Activity.active();
            var active = '';
            if (cur !== 'search' && cur !== 'settings' && act && act.mobuiMenu) active = act.mobuiMenu;
            else if (cur === 'main' || cur === 'favorite') active = cur;

            menu.find('.menu__item').removeClass('mobui-active');
            menu.find('.menu__item[data-action="' + active + '"]').eq(0).addClass('mobui-active');
        },

        open: function () {
            if (this.opened) return;

            var menu = this.getMenu();
            if (!menu.length) return;

            Notify.close(true);

            this.decorate();
            this.markActive();
            Profiles.render();
            Header.updateProfile();

            this.home = menu.parent();
            this.el.find('.mobui-drawer__menu').append(menu);

            this.opened = true;
            this.el.addClass('open');
            $('body').addClass('mobui-drawer-open');

            Lampa.Controller.toggle('mobui_drawer');
        },

        close: function (silent) {
            if (!this.opened) return;

            if (this.editing) this.stopEdit(false, true);

            if (this.home && this.home.length) this.home.append(this.getMenu());

            this.opened = false;
            this.el.removeClass('open');
            $('body').removeClass('mobui-drawer-open');

            if (!silent) Lampa.Controller.toggle('content');
        },

        /* --- Редактирование меню --- */

        startEdit: function () {
            var self = this;
            var list = this.el.find('.mobui-edit__list').empty();

            this.getMenu().find('.menu__list').eq(0).find('.menu__item').each(function () {
                list.append(self.editRow($(this)));
            });

            this.editing = true;
            this.el.addClass('editing');

            Lampa.Controller.toggle('mobui_drawer');
        },

        editRow: function (orig) {
            var self = this;
            var action = orig.data('action');
            var checked = !orig.hasClass('hidden');
            var ico = MENU_ICONS[action] ? icon(MENU_ICONS[action]) : orig.find('.menu__ico').html();

            var row = $(
                '<div class="mobui-edit-item selector' + (checked ? ' checked' : '') + '">' +
                    '<div class="mobui-edit-item__content">' +
                        '<div class="mobui-edit-item__check">' + icon('checkbox-on') + icon('checkbox-off') + '</div>' +
                        '<div class="mobui-edit-item__main">' +
                            '<div class="mobui-edit-item__icon">' + ico + '</div>' +
                            '<div class="mobui-edit-item__name"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mobui-edit-item__handle">' + icon('drag-handle') + '</div>' +
                '</div>'
            );

            row.find('.mobui-edit-item__name').text(orig.find('.menu__text').text().trim());
            row.data('orig', orig);
            row.data('action', action);

            var toggle = function () { row.toggleClass('checked'); };

            row.on('hover:enter', toggle);
            row.on('click', function (e) {
                if ($(e.target).closest('.mobui-edit-item__handle').length) return;
                if (e.originalEvent && e.originalEvent.mobuiHandled) return;
            });

            this.bindDrag(row);

            return row;
        },

        bindDrag: function (row) {
            var self = this;
            var handle = row.find('.mobui-edit-item__handle')[0];

            handle.addEventListener('pointerdown', function (e) {
                e.preventDefault();
                e.stopPropagation();

                var list = self.el.find('.mobui-edit__list');
                var startY = e.clientY;
                var rowH = row.outerHeight();
                var offset = 0;

                row.addClass('dragging');
                list.addClass('is-dragging');

                try { handle.setPointerCapture(e.pointerId); } catch (err) { }

                var move = function (ev) {
                    ev.preventDefault();
                    offset = ev.clientY - startY;

                    var prev = row.prev('.mobui-edit-item');
                    var next = row.next('.mobui-edit-item');

                    if (offset < -rowH / 2 && prev.length) {
                        row.insertBefore(prev);
                        startY -= rowH;
                        offset += rowH;
                    }
                    else if (offset > rowH / 2 && next.length) {
                        row.insertAfter(next);
                        startY += rowH;
                        offset -= rowH;
                    }

                    row.css('transform', 'translateY(' + offset + 'px)');
                };

                var up = function () {
                    handle.removeEventListener('pointermove', move);
                    handle.removeEventListener('pointerup', up);
                    handle.removeEventListener('pointercancel', up);

                    row.removeClass('dragging').css('transform', '');
                    list.removeClass('is-dragging');
                };

                handle.addEventListener('pointermove', move);
                handle.addEventListener('pointerup', up);
                handle.addEventListener('pointercancel', up);
            });

            handle.addEventListener('click', function (e) {
                e.stopPropagation();
            }, true);
        },

        resetEdit: function () {
            var list = this.el.find('.mobui-edit__list');
            var rows = list.children('.mobui-edit-item').get();

            rows.sort(function (a, b) {
                var ia = DEFAULT_ORDER.indexOf($(a).data('action'));
                var ib = DEFAULT_ORDER.indexOf($(b).data('action'));
                if (ia < 0) ia = 100 + rows.indexOf(a);
                if (ib < 0) ib = 100 + rows.indexOf(b);
                return ia - ib;
            });

            rows.forEach(function (r) { list.append(r); });
            list.children('.mobui-edit-item').addClass('checked');
        },

        stopEdit: function (save, silent) {
            if (!this.editing) return;

            if (save) {
                var target = this.getMenu().find('.menu__list').eq(0);
                var sort = [];
                var hide = [];

                this.el.find('.mobui-edit__list .mobui-edit-item').each(function () {
                    var row = $(this);
                    var orig = row.data('orig');
                    var name = orig.find('.menu__text').text().trim();
                    var visible = row.hasClass('checked');

                    target.append(orig);
                    orig.toggleClass('hidden', !visible);

                    sort.push(name);
                    if (!visible) hide.push(name);
                });

                Lampa.Storage.set('menu_sort', sort);
                Lampa.Storage.set('menu_hide', hide);
            }

            this.editing = false;
            this.el.removeClass('editing');

            if (!silent) Lampa.Controller.toggle('mobui_drawer');
        }
    };

    /* ------------------------------------------------------------------ */
    /* Карточки и ряды                                                     */
    /* ------------------------------------------------------------------ */

    var Cards = {
        wideTitles: [],

        init: function () {
            var self = this;

            this.wideTitles = ['title_continue', 'title_watched'].map(function (k) { return Lampa.Lang.translate(k); });

            this.scan(document.body);

            if (window.MutationObserver) {
                new MutationObserver(function (mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                        var added = mutations[i].addedNodes;
                        for (var j = 0; j < added.length; j++) {
                            if (added[j].nodeType === 1) self.scan(added[j]);
                        }
                    }
                }).observe(document.body, { childList: true, subtree: true });
            }
        },

        scan: function (root) {
            var self = this;

            if (root.classList && root.classList.contains('items-line')) this.line(root);
            if (root.classList && root.classList.contains('card')) this.card(root);
            if (root.classList && root.classList.contains('items-line__more')) this.more(root);

            if (root.querySelectorAll) {
                var lines = root.querySelectorAll('.items-line');
                for (var i = 0; i < lines.length; i++) this.line(lines[i]);

                var cards = root.querySelectorAll('.card');
                for (var j = 0; j < cards.length; j++) this.card(cards[j]);

                var mores = root.querySelectorAll('.items-line__more');
                for (var k = 0; k < mores.length; k++) this.more(mores[k]);
            }
        },

        // Свой ряд «Продолжить просмотр» есть — стандартный (только сериалы) на этой странице прячем
        ownContinue: function (cardEl) {
            var line = $(cardEl).closest('.items-line');
            if (!line.length || line.hasClass('mobui-own-continue')) return;

            line.addClass('mobui-own-continue');
            var il = line.parent().children('.mobui-interested-line').first();
            if (il.length && line.next()[0] !== il[0]) il.insertAfter(line);
            this.hideDuplicates(line.parent());
        },

        // Ряд «Вы интересовались» — сразу под «Продолжить просмотр» (Lampa ставит ряды плагинов
        // по очереди регистрации, и он уезжал вниз). Ряд «Продолжить» может дорисоваться позже —
        // тогда его ownContinue подтянет этот ряд следом
        afterContinue: function (cardEl) {
            var line = $(cardEl).closest('.items-line');
            if (!line.length) return;
            line.addClass('mobui-interested-line');
            var cont = line.parent().children('.mobui-own-continue').first();
            if (cont.length && cont.next()[0] !== line[0]) line.insertAfter(cont);
        },

        hideDuplicates: function (body) {
            if (!body.children('.mobui-own-continue').length) return;
            body.children('.items-line.mobui-line--wide').not('.mobui-own-continue').addClass('mobui-hidden-line');
        },

        more: function (el) {
            var more = $(el);
            if (!more.find('.mobui-chevron').length) more.append('<span class="mobui-chevron">' + icon('chevron-right') + '</span>');
        },

        // Ставит «Продолжить просмотр» сразу после карусели
        moveWide: function (body) {
            var hero = body.children('.mobui-hero');
            if (!hero.length) return;

            var wide = body.children('.items-line.mobui-line--wide').not('.mobui-hidden-line');
            if (!wide.length) return;
            // Переставляем, только если ряд не на месте: перенос элемента сбрасывает
            // прокрутку ряда вбок и перерисовку — ряды дёргались при каждом возврате на главную
            if (hero.next()[0] !== wide[0]) hero.after(wide.eq(0));

            // «Вы интересовались» едет следом за «Продолжить просмотр»
            var il = body.children('.mobui-interested-line').first();
            if (il.length && wide.eq(0).next()[0] !== il[0]) il.insertAfter(wide.eq(0));
        },

        isWide: function (el) {
            var title = $(el).find('.items-line__title').eq(0).text().trim();
            return this.wideTitles.indexOf(title) >= 0;
        },

        line: function (el) {
            if (el.mobui_line) return;
            el.mobui_line = true;

            // Ряд, который заменяет слайдер, прячем сразу, как только Lampa его вставила: иначе он
            // успевал показаться, а Lampa прокручивала главную к нему (он первый в её списке рядов)
            try {
                if (Hero.on()) {
                    var tt = $(el).find('.items-line__title').eq(0).text().trim();
                    if (tt && tt === Lampa.Lang.translate('title_now_watch')) el.classList.add('mobui-hero-source');
                    // «Вы интересовались» — сразу на место, под «Продолжить просмотр»
                    if (tt && tt === t('interested')) {
                        el.classList.add('mobui-interested-line');
                        var cont = $(el).parent().children('.mobui-own-continue, .items-line.mobui-line--wide').not('.mobui-hidden-line').first();
                        if (cont.length && cont.next()[0] !== el) $(el).insertAfter(cont);
                    }
                }
            } catch (e) { }

            if (this.isWide(el)) {
                el.classList.add('mobui-line--wide');
                // карточки, которые успели оформить как обычные постеры, переделываем (широкие не трогаем)
                $(el).find('.card').each(function () { if (this.mobui_card && !this.mobui_wide) { this.mobui_card = false; $(this).find('.mobui-card').remove(); } });
                this.scan(el);

                // Ряд Lampa «Продолжить просмотр» (только сериалы) успевал показаться раньше нашего
                // (фильмы и сериалы) и через мгновение подменялся им — карточки «скакали». Если наш
                // ряд будет, ряд Lampa прячем сразу, как только он появился
                var own = false, any = false;
                $(el).find('.card').each(function () { any = true; if (this.card_data && this.card_data.mobui_continue) own = true; });
                try { if (any && !own && Continue.items().length) el.classList.add('mobui-hidden-line'); } catch (e) { }

                var self = this;
                self.hideDuplicates($(el).parent());
                self.moveWide($(el).parent());
                setTimeout(function () {
                    self.hideDuplicates($(el).parent());
                    self.moveWide($(el).parent());
                }, 0);
            }
        },

        card: function (el) {
            if (el.mobui_card) return;

            var data = el.card_data;
            if (!data) return;

            el.mobui_card = true;
            el.classList.add('mobui-card-el');

            // Полный список (сетка): TMDB в трендах отдаёт один и тот же фильм на соседних страницах,
            // Lampa дописывает страницы подряд — повтор прячем
            var grid = el.parentNode;
            if (grid && grid.classList && (grid.classList.contains('mapping--grid') || grid.classList.contains('category-full')) && data.id) {
                var seen = grid.mobui_seen || (grid.mobui_seen = {});
                var gkey = (isSeries(data) ? 'tv' : 'movie') + ':' + data.id;
                if (seen[gkey] && seen[gkey] !== el && document.body.contains(seen[gkey])) { el.classList.add('mobui-dup'); return; }
                seen[gkey] = el;
            }

            if (data.mobui_continue) this.ownContinue(el);
            if (data.mobui_interested) this.afterContinue(el);

            var view = $(el).find('.card__view');
            // Ряд мог ещё не получить класс широкого — проверяем по названию, чтобы не оформлять
            // карточку дважды (сначала постером, потом широкой): это и было дёрганье в «Продолжить»
            var lineEl = $(el).closest('.items-line')[0];
            var wide = !!lineEl && (lineEl.classList.contains('mobui-line--wide') || this.isWide(lineEl));
            el.mobui_wide = wide;
            var person = isPerson(data);

            // Бейджи: тип + качество
            if (!person) {
                var badges = badge(isSeries(data) ? t('series') : t('movie'));
                var q = cardQuality(data);
                if (q) badges += badge(q);

                var box = $('<div class="mobui-card mobui-badges">' + badges + '</div>');
                view.append(box);

                if (!q) {
                    el.mobui_qkey = Quality.key(data);
                    el.mobui_qapply = function (quality) {
                        var b = box.find('.mobui-badge--q');
                        if (b.length) b.text(quality);
                        else box.append(badge(quality, 'mobui-badge--q'));
                    };
                    Quality.watch(el, data, el.mobui_qapply);
                }
            }

            // Рейтинг со звездой
            var vote = cardVote(data);
            if (vote && !person) view.append('<div class="mobui-card mobui-card__rating">' + rating(vote) + '</div>');

            // Подпись: жанр • год
            if (!person) {
                var meta = metaLine([cardGenre(data), cardYear(data)]);
                var metaEl = $('<div class="mobui-card mobui-meta">' + meta + '</div>');
                $(el).find('.card__title').after(metaEl);
                // Карточки из закладок и истории Lampa хранит без жанров — берём жанр из TMDB
                if (!cardGenre(data) && !wide && data.id) {
                    try { Art.get(data, function (art) { if (art && art.genre) metaEl.html(metaLine([art.genre.charAt(0).toUpperCase() + art.genre.slice(1), cardYear(data)])); }); } catch (e) { }
                }
            }

            if (wide) this.wide(el, data, view);
        },

        widePick: {},
        logoLight: {},
        shown: {},

        // Картинка, которую уже показывали в этом запуске, появляется сразу, без проявления
        setShown: function (img, src) {
            img.attr('src', src);
            if (this.shown[src]) img.addClass('loaded');
            else img.one('load', function () { Cards.shown[src] = true; });
        },

        wide: function (el, data, view) {
            // Кадр — случайный из первых трёх на TMDB (без текста), по центру — логотип
            var img = $('<img class="mobui-card mobui-wide-img" />');
            var logo = $('<img class="mobui-card mobui-wide-logo" />');

            img.on('load', function () { img.addClass('loaded'); });
            // Логотип в своих цветах: читаемость обеспечивает выбор пары по контрасту
            logo.on('load', function () { logo.addClass('loaded'); });

            // Логотип читаем на любом кадре: картинку загружаем с CORS, чтобы узнать её яркость.
            // Если сервер картинок CORS не даёт — грузим как обычно, без проверки
            logo[0].crossOrigin = 'anonymous';
            logo.on('error', function () {
                if (logo[0].crossOrigin) {
                    var src = logo.attr('src');
                    logo[0].removeAttribute('crossorigin');
                    logo.attr('src', src);
                }
            });

            view.prepend(img);
            view.append(logo);

            Art.get(data, function (art) {
                // Жанр перед годом (в истории Lampa жанров нет)
                var meta = $(el).find('.mobui-meta');
                if (art.genre && meta.length && !cardGenre(data)) meta.html(metaLine([art.genre, cardYear(data)])).show();

                // Пара «кадр + логотип» выбрана один раз по контрасту и дальше не меняется
                Art.pair(data, function (p) {
                    if (p.bd) Cards.setShown(img, tmdbImg(p.bd, 'w1280'));
                    if (p.logo) Cards.setShown(logo, tmdbImg(p.logo, 'w500'));
                });
            });

            var percent = 0;
            var episode = '';
            var times = '';

            try {
                var tl = Lampa.Timeline.watched(data, true);

                if (isSeries(data)) {
                    var info = (Feed.tvinfo || {})[data.id];
                    var last = resumeAt(data, info && info.seasons);
                    if (last) {
                        percent = last.percent || 0;
                        episode = metaLine(['S' + last.season, 'E' + last.episode]);
                    }
                }
                else if (tl) {
                    // Lampa хранит целый процент: меньше 1% — это 0, и шкалы не было.
                    // Считаем по времени, а совсем короткому просмотру даём заметный минимум
                    percent = tl.duration > 0 && tl.time > 0 ? tl.time / tl.duration * 100 : (tl.percent || 0);
                    if (tl.time > 0) percent = Math.max(percent, 2);

                    // Где остановился и сколько идёт фильм: 00:30:00 • 01:45:00
                    if (tl.time > 0) times = esc(hms(tl.time));
                }
            } catch (e) { }

            // Прогресс — только у фильмов: у сериалов вместо него сезон и серия
            if (percent && !isSeries(data)) {
                view.addClass('mobui-has-progress');
                view.append('<div class="mobui-card mobui-progress"><div style="width:' + Math.min(100, percent) + '%"></div></div>');
            }

            // На обложке справа, в ряд с рейтингом: глазик + где остановился (фильм) или сезон/серия
            var watch = isSeries(data) ? episode : times;
            if (watch) {
                view.append('<div class="mobui-card mobui-wide-watch' + (isSeries(data) ? ' mobui-wide-watch--series' : '') + '">' + icon('episode') + '<div class="mobui-wide-watch__text">' + watch + '</div></div>');
            }
        }
    };


    /* ------------------------------------------------------------------ */
    /* Кадры и логотипы с TMDB                                             */
    /* ------------------------------------------------------------------ */

    var Art = {
        CACHE_KEY: 'mobui_art_v2',
        TTL: 7 * 24 * 3600 * 1000,
        cache: null,
        waiting: {},

        load: function () {
            if (this.cache) return;
            // кэш 0.3.75–0.3.78 больше не нужен
            try { localStorage.removeItem('mobui_art_v3'); } catch (e) { }
            try { this.cache = JSON.parse(localStorage.getItem(this.CACHE_KEY) || '{}') || {}; }
            catch (e) { this.cache = {}; }
        },

        save: function () {
            var self = this;
            clearTimeout(this.timer);
            this.timer = setTimeout(function () {
                var keys = Object.keys(self.cache);
                if (keys.length > 400) {
                    keys.sort(function (a, b) { return self.cache[a].t - self.cache[b].t; });
                    keys.slice(0, keys.length - 300).forEach(function (k) { delete self.cache[k]; });
                }
                try { localStorage.setItem(self.CACHE_KEY, JSON.stringify(self.cache)); } catch (e) { }
            }, 1000);
        },

        // Тёмный логотип (как синяя надпись The Odyssey) на кадре не читается —
        // такие перекрашиваем в белый
        isDark: function (img) {
            try {
                var w = 48, h = Math.max(8, Math.round(48 * img.naturalHeight / Math.max(1, img.naturalWidth)));
                var canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);

                var px = ctx.getImageData(0, 0, w, h).data;
                var sum = 0, n = 0, soft = 0;

                for (var i = 0; i < px.length; i += 4) {
                    var a = px[i + 3];
                    if (a > 10 && a < 200) soft++;
                    if (a < 128) continue;
                    sum += (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
                    n++;
                }

                if (!(n > 0 && sum / n < 0.55)) return false;
                // Белый силуэт годится только для «чистых» логотипов-надписей. Если у логотипа есть
                // подложка (закрашена большая часть кадра) или мягкие тени и свечение
                // (много полупрозрачных пикселей), силуэт превращается в белое пятно — такой не трогаем
                var cover = n / (w * h);
                if (cover > 0.5 || soft > n * 0.35) return false;
                return true;
            } catch (e) { return false; }
        },

        // Логотип: на языке интерфейса, затем английский, затем на языке оригинала (у русского
        // сериала при украинском интерфейсе часто есть только русский логотип), затем любой
        // Возвращает логотип (объект TMDB) или null — нужен и язык логотипа
        pickLogo: function (logos, orig) {
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            var order = [lang, 'en', orig || 'en', null];

            for (var i = 0; i < order.length; i++) {
                var found = logos.filter(function (l) { return (l.iso_639_1 || null) === order[i] && !/\.svg$/i.test(l.file_path); });
                if (found.length) return found[0];
            }

            return logos.length ? logos[0] : null;
        },

        // Постер без текста для «Постера на всю ширину». В старых записях кэша его нет —
        // дозапрашиваем только его, а не сбрасываем весь кэш (иначе все карточки грузились заново)
        poster: function (card, cb) {
            var self = this;
            this.get(card, function (art) {
                if (art.poster !== undefined) return cb(art.poster);
                var method = (isSeries(card) ? 'tv' : 'movie') + '/' + card.id + '/images?include_image_language=null';
                var done = function (p) {
                    art.poster = p || '';
                    var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
                    if (self.cache[key]) { self.cache[key].poster = art.poster; self.save(); }
                    cb(art.poster);
                };
                try {
                    Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                        var list = (json.posters || []).filter(function (b) { return !b.iso_639_1; });
                        done(list.length ? list[0].file_path : '');
                    }, function () { done(''); });
                } catch (e) { done(''); }
            });
        },

        // Пара «кадр + логотип» для карточки «Продолжить просмотр»: выбирается один раз и дальше
        // не меняется. Сначала главный кадр и главный логотип; если логотип на кадре не читается
        // (мало контраста под ним) — следующий логотип, потом следующий кадр
        PAIR_KEY: 'fldesk_pair_v1',
        pairs: null,

        pair: function (card, cb) {
            var self = this;
            var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
            if (!this.pairs) {
                try { this.pairs = JSON.parse(localStorage.getItem(this.PAIR_KEY) || '{}') || {}; } catch (e) { this.pairs = {}; }
            }
            if (this.pairs[key]) return cb(this.pairs[key]);

            this.get(card, function (art) {
                // Местное название уже нарисовано на кадре — логотип не нужен
                if (art.titled && art.backdrops.length) return cb(self.keep(key, { bd: art.backdrops[0], logo: '' }));
                var bds = (art.bds && art.bds.length) ? art.bds : (card.backdrop_path ? [card.backdrop_path] : []);
                var lgs = (art.lgs && art.lgs.length) ? art.lgs : (art.logo ? [art.logo] : []);
                if (!bds.length) return cb({ bd: '', logo: lgs[0] || '' });
                if (!lgs.length) return cb(self.keep(key, { bd: bds[0], logo: '' }));

                var pairs = [];
                lgs.slice(0, 3).forEach(function (l) { bds.slice(0, 5).forEach(function (b) { pairs.push([b, l]); }); });
                var best = null, i = 0;
                var next = function () {
                    if (i >= pairs.length) return cb(self.keep(key, best ? best.p : { bd: bds[0], logo: lgs[0] }));
                    var pr = pairs[i++];
                    self.contrast(pr[0], pr[1], function (ratio) {
                        var p = { bd: pr[0], logo: pr[1] };
                        if (ratio === null) return cb(self.keep(key, p, true));
                        if (!best || ratio > best.r) best = { p: p, r: ratio };
                        if (ratio >= 2.5) return cb(self.keep(key, p));
                        next();
                    });
                };
                next();
            });
        },

        keep: function (key, p, temp) {
            if (!temp) {
                this.pairs[key] = p;
                try { localStorage.setItem(this.PAIR_KEY, JSON.stringify(this.pairs)); } catch (e) { }
            }
            return p;
        },

        // Картинки для проверки — маленькие (w300) и с CORS, чтобы прочитать их пиксели
        pix: {},
        image: function (path, cb) {
            var self = this;
            if (this.pix[path]) return cb(this.pix[path]);
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function () { self.pix[path] = img; cb(img); };
            img.onerror = function () { cb(null); };
            img.src = tmdbImg(path, 'w300');
        },

        // Контраст (как WCAG) между логотипом и кадром в середине, где логотип лежит.
        // null — пиксели прочитать нельзя (нет CORS)
        contrast: function (bd, logo, cb) {
            var self = this;
            var lum = function (r, g, b) {
                var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
                return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
            };
            this.image(bd, function (bi) {
                self.image(logo, function (li) {
                    if (!bi || !li) return cb(null);
                    try {
                        // кадр: средняя яркость середины (76% ширины, 32% высоты — место логотипа)
                        var cv = document.createElement('canvas'); cv.width = 64; cv.height = 36;
                        var cx = cv.getContext('2d'); cx.drawImage(bi, 0, 0, 64, 36);
                        var d = cx.getImageData(8, 12, 48, 12).data, sb = 0, nb = 0;
                        for (var k = 0; k < d.length; k += 4) { sb += lum(d[k], d[k + 1], d[k + 2]); nb++; }
                        // логотип: средняя яркость непрозрачных пикселей
                        var lw = 64, lh = Math.max(8, Math.round(64 * li.naturalHeight / Math.max(1, li.naturalWidth)));
                        var cl = document.createElement('canvas'); cl.width = lw; cl.height = lh;
                        var lx = cl.getContext('2d'); lx.drawImage(li, 0, 0, lw, lh);
                        var e = lx.getImageData(0, 0, lw, lh).data, sl = 0, nl = 0;
                        for (var j = 0; j < e.length; j += 4) { if (e[j + 3] < 160) continue; sl += lum(e[j], e[j + 1], e[j + 2]); nl++; }
                        if (!nb || !nl) return cb(0);
                        var a = sb / nb, b = sl / nl;
                        cb((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05));
                    } catch (x) { cb(null); }
                });
            });
        },

        get: function (card, cb) {
            this.load();

            var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
            var c = this.cache[key];

            // в старых записях без логотипа не спрашивали логотип на языке оригинала — дозапрашиваем один раз
            var orig = String(card.original_language || '').toLowerCase();
            // старые записи без логотипа: тогда не искали логотип на языке оригинала и кадры с названием — один раз дозапрашиваем
            if (c && c.bds && Date.now() - c.t < this.TTL && (c.ti === 2 || (c.logo && (!orig || orig === 'en')))) return cb(c);

            if (this.waiting[key]) return this.waiting[key].push(cb);
            this.waiting[key] = [cb];

            var self = this;
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            // Одним запросом: карточка (жанры — в истории Lampa их не хранит) + кадры и логотипы
            var langs = [lang, 'en'];
            if (orig && langs.indexOf(orig) < 0) langs.push(orig);
            var method = (isSeries(card) ? 'tv' : 'movie') + '/' + card.id + '?append_to_response=images&include_image_language=' + langs.join(',') + ',null';

            var finish = function (art) {
                var cbs = self.waiting[key] || [];
                delete self.waiting[key];
                cbs.forEach(function (f) { try { f(art); } catch (e) { } });
            };

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    var images = json.images || json;

                    // Кадры без текста — в том порядке, как на сайте TMDB, первые три
                    var backs = (images.backdrops || []).filter(function (b) { return !b.iso_639_1; });
                    if (!backs.length) backs = images.backdrops || [];

                    // Постер без текста — для обложки «Полный кавер» на странице онлайна
                    var posters = (images.posters || []).filter(function (b) { return !b.iso_639_1; });

                    // Местный фильм или сериал (логотипа нет или он только на языке оригинала) — берём
                    // кадры TMDB, где название уже нарисовано, на языке интерфейса или оригинала
                    // (у русского сериала — «Backdrops: Russian»): это официальные обложки
                    var lg = self.pickLogo(images.logos || [], orig);
                    var lgLang = lg ? (lg.iso_639_1 || null) : null;
                    var logo = lg ? lg.file_path : '';
                    var titled = [];
                    // логотип на местном языке оригинала (русский у русского сериала) — тоже берём
                    // официальные кадры с названием; английский или логотип на языке интерфейса
                    // для иностранного фильма — оставляем логотип
                    if (!logo || (lgLang && lgLang !== 'en' && (lgLang === orig || lgLang !== lang))) {
                        var pref = [lang, orig].filter(Boolean);
                        titled = (images.backdrops || []).filter(function (b) { return b.iso_639_1 && pref.indexOf(b.iso_639_1) >= 0; });
                        titled.sort(function (a, b) { return pref.indexOf(a.iso_639_1) - pref.indexOf(b.iso_639_1); });
                        // есть кадры с названием — логотип поверх не нужен
                        if (titled.length) logo = '';
                    }

                    // Кандидаты для пары «кадр + логотип» в «Продолжить просмотр»: главный (Primary) кадр
                    // TMDB — первым, дальше кадры без текста по рейтингу; логотипы — в порядке языков
                    var prim = json.backdrop_path || '';
                    var bds = backs.map(function (b) { return b.file_path; });
                    if (prim) bds = [prim].concat(bds.filter(function (f) { return f !== prim; }));
                    var lgs = [];
                    [lang, 'en', orig || 'en', null].forEach(function (lc) {
                        (images.logos || []).forEach(function (l) {
                            if ((l.iso_639_1 || null) === lc && !/\.svg$/i.test(l.file_path) && lgs.indexOf(l.file_path) < 0) lgs.push(l.file_path);
                        });
                    });

                    var art = {
                        bds: bds.slice(0, 6),
                        lgs: lgs.slice(0, 4),
                        backdrops: (titled.length ? titled : backs).slice(0, 3).map(function (b) { return b.file_path; }),
                        titled: titled.length > 0,
                        ti: 2,
                        poster: posters.length ? posters[0].file_path : '',
                        logo: logo,
                        lo: 1,
                        genre: json.genres && json.genres.length ? json.genres[0].name : '',
                        t: Date.now()
                    };

                    self.cache[key] = art;
                    self.save();
                    finish(art);
                }, function () {
                    finish({ backdrops: [], logo: '' });
                });
            } catch (e) { finish({ backdrops: [], logo: '' }); }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Качество из торрентов                                               */
    /* ------------------------------------------------------------------ */

    // Лучшее качество, в котором фильм уже раздают, берётся из того же парсера,
    // что и торренты в Lampa (у Lampac это JacRed). Результат кешируется на сутки
    var Quality = {
        CACHE_KEY: 'mobui_quality_v6',
        TTL_FOUND: 24 * 3600 * 1000,
        TTL_EMPTY: 2 * 3600 * 1000,
        KEEP: 30 * 24 * 3600 * 1000,
        MAX_PARALLEL: 6,
        RETRY_DELAYS: [8000, 25000],

        cache: null,
        queue: [],
        waiting: {},
        retries: {},
        active: 0,
        observer: null,
        saveTimer: null,

        init: function () {
            var self = this;

            // Старый кэш (до учёта экранок с разрешением 1080) — убираем, качество спросим заново
            try { localStorage.removeItem('mobui_quality_v5'); } catch (e) { }
            try { this.cache = JSON.parse(localStorage.getItem(this.CACHE_KEY) || '{}') || {}; }
            catch (e) { this.cache = {}; }

            if (window.IntersectionObserver) {
                this.observer = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        self.observer.unobserve(entry.target);
                        var job = entry.target.mobui_quality_job;
                        if (job) job();
                    });
                }, { rootMargin: '200px' });
            }
        },

        enabled: function () {
            var v = Lampa.Storage.get('mobui_quality', 'true');
            return v !== false && v !== 'false';
        },

        parser: function () {
            var url = Lampa.Storage.field('jackett_url') || '';
            if (!url) return null;

            try { url = Lampa.Utils.checkEmptyUrl(url); }
            catch (e) { if (!/^https?:/.test(url)) url = location.protocol + '//' + url; }

            return { url: url.replace(/\/+$/, '').replace('jacred.xyz', 'jac.red'), key: Lampa.Storage.field('jackett_key') || '' };
        },

        key: function (card) {
            return (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
        },

        // Запись из кеша: показываем сразу, даже устаревшую; fresh — можно не перепроверять
        entry: function (card) {
            var c = this.cache[this.key(card)];
            if (!c) return null;
            var age = Date.now() - c.t;
            if (age > this.KEEP) return null;
            return { q: c.q, fresh: age < (c.q ? this.TTL_FOUND : this.TTL_EMPTY) };
        },

        store: function (card, q) {
            var self = this;
            this.cache[this.key(card)] = { q: q || '', t: Date.now() };

            clearTimeout(this.saveTimer);
            this.saveTimer = setTimeout(function () {
                var keys = Object.keys(self.cache);
                if (keys.length > 1500) {
                    keys.sort(function (a, b) { return self.cache[a].t - self.cache[b].t; });
                    keys.slice(0, keys.length - 1200).forEach(function (k) { delete self.cache[k]; });
                }
                try { localStorage.setItem(self.CACHE_KEY, JSON.stringify(self.cache)); } catch (e) { }
            }, 1000);
        },

        /* Разбор названий раздач */
        resolution: function (item) {
            var info = item.Info || {};
            if (info.quality) return info.quality;

            var t = item.Title || '';
            if (/\b(2160p|4k|uhd)\b/i.test(t)) return 2160;
            if (/\b(1080[pi]|fhd)\b/i.test(t)) return 1080;
            if (/\b720p\b/i.test(t)) return 720;
            if (/\b(480p|576p|dvdrip|satrip|tvrip|vhsrip)\b/i.test(t)) return 480;
            return 0;
        },

        isCam: function (item) {
            return /\b(cam|camrip|hdcam|ts|hdts|telesync|tc|telecine|screener|scr)\b/i.test(item.Title || '');
        },

        best: function (results, card) {
            var self = this;
            var year = parseInt(cardYear(card), 10);
            var res = 0;
            var cam = false;
            var any = false;

            results.forEach(function (item) {
                var title = item.Title || '';

                // Чужие раздачи с другим годом выпуска отбрасываем
                if (year) {
                    var years = title.match(/\b(19[2-9]\d|20[0-4]\d)\b/g);
                    if (years && !years.some(function (y) { return Math.abs(parseInt(y, 10) - year) <= 1; })) return;
                }

                if (item.Seeders === 0 && results.length > 5) return;

                any = true;

                if (self.isCam(item)) { cam = true; return; }

                var r = self.resolution(item);
                if (r > res) res = r;
            });

            if (res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';
            if (res > 0) return 'SD';
            if (cam && any) return 'CamRip';
            return '';
        },

        // Публичный JacRed: сам разбирает качество раздач (поле quality) и ищет точно
        // по названию и году — так же получают качество другие плагины Lampa
        JACRED: 'https://jac.red',

        bestJac: function (list, card) {
            var self = this;
            var year = parseInt(cardYear(card), 10);
            var series = isSeries(card);
            var res = 0, cam = false, any = false;

            list.forEach(function (item) {
                // У сериала каждый сезон со своим годом: отбрасываем только раздачи старше премьеры
                if (year && item.relased && (series ? item.relased < year - 1 : Math.abs(item.relased - year) > 1)) return;

                any = true;

                if (self.isCam({ Title: item.title })) { cam = true; return; }

                var q = item.quality || self.resolution({ Title: item.title });
                if (q > res) res = q;
            });

            if (res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';
            if (res > 0) return 'SD';
            if (cam && any) return 'CamRip';
            return '';
        },

        request: function (url, parse, done) {
            var finished = false;
            var finish = function (q) { if (finished) return; finished = true; done(q); };

            var xhr = new XMLHttpRequest();
            xhr.open('GET', url, true);
            xhr.timeout = 15000;
            xhr.onload = function () {
                if (xhr.status !== 200) return finish(null);
                try { finish(parse(JSON.parse(xhr.responseText))); }
                catch (e) { finish(null); }
            };
            xhr.onerror = xhr.ontimeout = function () { finish(null); };
            xhr.send();
        },

        // Порядок: Alloha (по TMDB ID, если задан токен) → JacRed
        fetch: function (card, done) {
            var self = this;

            this.fetchAlloha(card, function (q) {
                if (q) done(q);
                else self.fetchJac(card, done);
            });
        },

        ALLOHA: 'https://apbugall.org',

        bestAlloha: function (data) {
            if (!data) return '';

            var CAM = /\b(cam|camrip|ts|telesync|tc|hdcam|hdts)\b/i;
            var top = [].concat(data.quality || []).join(' ');
            var res = 0, cam = false, good = false, names = [];
            var uhd = data.flags && data.flags.uhd;

            // Экранка с разрешением 1080 («TS», 1080/720/…) — всё равно экранка: её разрешения не считаем.
            // У озвучки без своей пометки качества берём общую пометку фильма
            (data.translations || []).forEach(function (tr) {
                var q = tr.quality || top;
                if (CAM.test(q)) { cam = true; return; }
                good = true;
                names.push(q);
                if (tr.uhd) uhd = true;
                (tr.resolutions || []).forEach(function (r) { if (r > res) res = r; });
            });

            if (!(data.translations || []).length) {
                if (CAM.test(top)) return 'CamRip';
                names.push(top);
            }
            if (cam && !good) return 'CamRip';

            if (uhd || res >= 2160) return '4K';
            if (res >= 1080) return 'FHD';
            if (res >= 720) return 'HD';

            names = names.join(' ');
            if (/2160|4k|uhd/i.test(names)) return '4K';
            if (/1080/i.test(names)) return 'FHD';
            if (/720/i.test(names)) return 'HD';
            if (res > 0) return 'SD';

            return '';
        },

        // Сериалы в Alloha бывают в разных категориях (serial, tv-show, anime-serial) —
        // пробуем по очереди, пока не найдём
        fetchAlloha: function (card, done) {
            var self = this;
            Alloha.get(card, function (data) { done(data ? self.bestAlloha(data) : ''); });
        },

        fetchJac: function (card, done) {
            var self = this;
            var title = card.title || card.name || '';
            var original = card.original_title || card.original_name || title;
            var year = cardYear(card);

            var url = this.JACRED + '/api/v1.0/torrents?search=' + encodeURIComponent(original || title) +
                (title && title !== original ? '&altname=' + encodeURIComponent(title) : '') +
                '&exact=true&type=' + (isSeries(card) ? 'serial' : 'movie') +
                (year && !isSeries(card) ? '&relased=' + year : '');

            this.request(url, function (json) {
                return self.bestJac(Array.isArray(json) ? json : [], card);
            }, function (q) {
                // JacRed недоступен — спрашиваем парсер из настроек Lampa
                if (q === null) self.fetchParser(card, done);
                else done(q);
            });
        },

        fetchParser: function (card, done) {
            var p = this.parser();
            if (!p) return done(null);

            var title = card.title || card.name || '';
            var original = card.original_title || card.original_name || title;
            var year = cardYear(card);

            var url = p.url + '/api/v2.0/indexers/all/results?apikey=' + encodeURIComponent(p.key) +
                '&Query=' + encodeURIComponent(original || title) +
                '&title=' + encodeURIComponent(title) +
                '&title_original=' + encodeURIComponent(original) +
                '&year=' + encodeURIComponent(year || '0000') +
                '&is_serial=' + (isSeries(card) ? '2' : '1') +
                '&Category[]=' + (isSeries(card) ? '5000' : '2000');

            var self = this;

            this.request(url, function (json) {
                return self.best(json.Results || [], card);
            }, done);
        },

        pump: function () {
            var self = this;

            while (this.active < this.MAX_PARALLEL && this.queue.length) {
                var card = this.queue.shift();
                var key = this.key(card);

                this.active++;

                (function (card, key) {
                    self.fetch(card, function (q) {
                        self.active--;

                        // null — парсер не ответил (таймаут, 502): не кешируем и пробуем позже ещё раз
                        if (q === null) {
                            var n = self.retries[key] || 0;
                            if (n < self.RETRY_DELAYS.length) {
                                self.retries[key] = n + 1;
                                setTimeout(function () { self.queue.push(card); self.pump(); }, self.RETRY_DELAYS[n]);
                                self.pump();
                                return;
                            }
                        }
                        else self.store(card, q);

                        delete self.retries[key];

                        var cbs = self.waiting[key] || [];
                        delete self.waiting[key];
                        cbs.forEach(function (cb) { try { cb(q || ''); } catch (e) { } });

                        if (q) self.broadcast(key, q);

                        self.pump();
                    });
                })(card, key);
            }
        },

        // Сразу отдаёт качество из кеша (если есть) и в фоне обновляет устаревшее
        get: function (card, cb, first) {
            if (!card || !card.id || !this.enabled()) return;

            var c = this.entry(card);
            if (c && c.q) cb(c.q);
            if (c && c.fresh) return;

            var key = this.key(card);

            if (this.waiting[key]) { this.waiting[key].push(function (v) { if (v) cb(v); }); return; }

            this.waiting[key] = [function (v) { if (v) cb(v); }];
            if (first) this.queue.unshift(card);
            else this.queue.push(card);
            this.pump();
        },

        // Один и тот же фильм бывает в нескольких рядах: бейдж получают все его карточки
        broadcast: function (key, q) {
            $('.mobui-card-el').each(function () {
                if (this.mobui_qkey === key && this.mobui_qapply) this.mobui_qapply(q);
            });
            $('.mobui-hero__slide').each(function () {
                if (this.mobui_qkey === key && this.mobui_qapply) this.mobui_qapply(q);
            });
        },

        // Запрос — только когда карточка попала на экран
        // Запрашиваем сразу при появлении карточки, не дожидаясь прокрутки до неё
        watch: function (el, card, cb) {
            this.get(card, cb);
        }
    };

    /* ------------------------------------------------------------------ */
    /* «Продолжить просмотр» на главной: фильмы и сериалы                  */
    /* ------------------------------------------------------------------ */

    // В Lampa на главной этот ряд показывает только сериалы. Как в макете,
    // собираем свой: всё из истории просмотра (кроме досмотренного и брошенного)
    var Continue = {
        registered: false,

        // Покажет ли Lampa ряд «Рекомендуем посмотреть» (та же проверка, что в её recomend.js)
        hasRecomend: function (params) {
            try {
                if (params && params.url == 'anime') return false;
                var on = Lampa.Storage.get('content_rows_recomend_watch', 'true');
                if (on === false || on === 'false') return false;
                var all = Lampa.Storage.get('recomends_list', '[]') || [];
                var hist = Lampa.Favorite.get({ type: 'history' }) || [];
                return all.some(function (e) {
                    return !(e.number_of_seasons || e.first_air_date) && !hist.some(function (h) { return h.id == e.id; });
                });
            } catch (e) { return false; }
        },

        register: function () {
            if (this.registered || !Lampa.ContentRows || !Lampa.ContentRows.add) return;
            this.registered = true;

            Lampa.ContentRows.add({
                name: 'mobui_continue',
                title: Lampa.Lang.translate('title_continue'),
                index: 1,
                screen: ['main'],
                call: function (params) {
                    // Встаём туда же, где Lampa ставит свой ряд: после «Сейчас смотрят»
                    // и «Рекомендуем посмотреть» (если он есть)
                    this.index = 1 + (Continue.hasRecomend(params) ? 1 : 0);
                    // со слайдером — в самое начало, чтобы ряд рисовался сразу (см. «Вы интересовались»)
                    try { if (Hero.on()) this.index = 0; } catch (e) { }
                    var results = Continue.items();
                    if (!results.length) return;

                    return function (call) {
                        call({ results: results, title: Lampa.Lang.translate('title_continue') });
                    };
                }
            });

            // «Вы интересовались»: открывали и нажимали серию, но смотреть не начали
            Lampa.ContentRows.add({
                name: 'mobui_interested',
                title: t('interested'),
                index: 2,
                screen: ['main'],
                call: function (params) {
                    var results = Continue.interested();
                    this.index = 1 + (Continue.hasRecomend(params) ? 1 : 0) + (Continue.items().length ? 1 : 0);
                    // Со слайдером Lampa рисует первыми лишь несколько рядов, а скрытые (заменённый
                    // слайдером «Сейчас смотрят» и её «Продолжить») занимают в них места — «Вы
                    // интересовались» дорисовывался только при прокрутке и вклинивался под
                    // «Продолжить», карточки ниже прыгали. Ставим его в самое начало списка — он
                    // рисуется сразу, а на место под «Продолжить» его тут же переносит Cards.line
                    try { if (Hero.on()) this.index = 0; } catch (e) { }
                    if (!results.length) return;

                    return function (call) {
                        call({ results: results, title: t('interested') });
                    };
                }
            });
        },

        // none — не начинали, active — смотрят, done — досмотрено до титров
        progress: function (c) {
            if (isSeries(c)) return stoppedAt(c) ? 'active' : 'none';
            try {
                var tl = Lampa.Timeline.watched(c, true);
                if (!tl || !(tl.percent > 0 || tl.time > 0)) return 'none';
                if (tl.percent > 0 && tl.percent >= doneAt(tl.duration > 0 ? tl.duration / 60 : c.runtime)) return 'done';
            } catch (e) { }
            return 'active';
        },

        // Lampa кладёт в историю только то, что начали играть, а страницу онлайна, открытую
        // нашей кнопкой «Смотреть», не запоминает — поэтому открытые фильмы сюда не попадали.
        // Свой короткий список открытых страниц (историю Lampa и CUB не трогаем)
        OPENED: 'mobui_opened',

        opened: function () {
            try {
                var a = JSON.parse(localStorage.getItem(this.OPENED) || '[]');
                // жанры берём только по genre_ids: в карточку страницы онлайна Lampa дописывает заглушки
                return Array.isArray(a) ? a.map(function (c) { if (c) delete c.genres; return c; }) : [];
            } catch (e) { return []; }
        },

        // open(card) — с карточки, по которой нажали (чистые данные TMDB).
        // touch — со страницы онлайна: только поднять наверх, данные карточки не трогать
        open: function (m, touch) {
            if (!m || !m.id || !(m.poster_path || m.backdrop_path)) return;
            var key = (isSeries(m) ? 'tv' : 'movie') + m.id;
            var list = this.opened();
            var old = list.filter(function (x) { return (isSeries(x) ? 'tv' : 'movie') + x.id === key; })[0];
            if (touch && old && list[0] === old) return;
            var c = old;
            if (!touch || !old) {
                var keep = ['id', 'title', 'name', 'original_title', 'original_name', 'poster_path', 'backdrop_path', 'release_date',
                    'first_air_date', 'vote_average', 'genre_ids', 'original_language', 'number_of_seasons', 'source', 'imdb_id'];
                c = {};
                keep.forEach(function (k) { if (m[k] !== undefined) c[k] = m[k]; });
            }
            list = list.filter(function (x) { return (isSeries(x) ? 'tv' : 'movie') + x.id !== key; });
            list.unshift(c);
            try { localStorage.setItem(this.OPENED, JSON.stringify(list.slice(0, 40))); } catch (e) { }
            // ряд на главной обновляем, пока она скрыта, — при возврате всё уже на месте
            this.pending = c;
            this.flushSoon();
        },

        // Главная может ещё быть на экране (новая страница только создаётся, на iPhone это
        // заметно дольше) — ждём, пока она уйдёт, и только тогда меняем ряд
        flushSoon: function () {
            var self = this;
            clearTimeout(this.flushTimer);
            var tries = 0;
            var go = function () {
                if (!self.pending) return;
                if (self.inject(self.pending)) { self.pending = null; return; }
                if (++tries < 30) self.flushTimer = setTimeout(go, 250);
            };
            this.flushTimer = setTimeout(go, 350);
        },

        // true — сделано (или делать нечего), false — главная ещё на экране
        inject: function (m) {
            if (this.progress(m) !== 'none') return true;
            var visible = false;
            try {
                (Lampa.Activity.all() || []).forEach(function (a) {
                    if (!a || a.component !== 'main' || !a.activity) return;
                    var root = $(a.activity.render());
                    if (root.hasClass('activity--active') || root.closest('.activity').is('.activity--active')) { visible = true; return; }
                    var line = root.find('.mobui-interested-line').first();
                    if (!line.length) return;
                    var body = line.find('.scroll__body').first();
                    var same = function () { var d = this.card_data; return d && d.id == m.id && isSeries(d) === isSeries(m); };
                    var ex = body.children('.card').filter(same).first();
                    if (ex.length) {
                        if (body.children('.card').first()[0] !== ex[0]) body.prepend(ex);
                    } else {
                        var data = $.extend(true, {}, m);
                        data.mobui_interested = true;
                        var at = 0;
                        var open = function () {
                            if (Date.now() - at < 800) return;
                            at = Date.now();
                            Lampa.Activity.push({ url: '', component: 'full', id: data.id, method: isSeries(data) ? 'tv' : 'movie', card: data, source: data.source || 'tmdb' });
                        };
                        data.params = { emit: { onEnter: open } };
                        var c = Lampa.Maker.make('Card', data);
                        c.create();
                        var el = c.render(true);
                        if (!el.card_data) el.card_data = data;
                        el.addEventListener('click', function () { open(); });
                        body.prepend(el);
                        try { if (c.visible) c.visible(); } catch (e) { }
                    }
                    var sc = body.closest('.scroll')[0];
                    if (sc) sc.scrollLeft = 0;
                });
            } catch (e) { }
            return !visible;
        },

        interested: function () {
            var self = this;
            var skip = {};
            try {
                (Lampa.Favorite.get({ type: 'viewed' }) || []).concat(Lampa.Favorite.get({ type: 'thrown' }) || []).forEach(function (c) { if (c) skip[c.id] = true; });
            } catch (e) { }
            // открытые недавно — первыми, потом история Lampa; без повторов
            var seen = {}, out = [];
            this.opened().concat(this.base()).forEach(function (c) {
                if (!c || !c.id || skip[c.id]) return;
                var k = (isSeries(c) ? 'tv' : 'movie') + c.id;
                if (seen[k]) return;
                seen[k] = true;
                if ((c.poster_path || c.backdrop_path) && self.progress(c) === 'none') out.push(c);
            });
            return out.slice(0, 20).map(function (c) { var card = $.extend({}, c); card.mobui_interested = true; return card; });
        },

        // Список берём у самой Lampa (Favorite.continues: история без «просмотрено» и «брошено»).
        // Её ряд на главной — только сериалы, поэтому складываем сериалы, аниме и фильмы
        // в порядке истории. Фильм уходит из ряда, когда досмотрен до титров (doneAt)
        base: function () {
            var history = [], list = [];
            try { history = Lampa.Favorite.get({ type: 'history' }) || []; } catch (e) { return []; }

            var F = Lampa.Favorite;
            if (F && typeof F.continues === 'function') {
                var keep = {};
                ['tv', 'anime', 'movie'].forEach(function (k) {
                    try { (F.continues(k) || []).forEach(function (c) { if (c) keep[c.id] = true; }); } catch (e) { }
                });
                list = history.filter(function (c) { return c && keep[c.id]; });
            } else {
                var skip = {};
                try {
                    (F.get({ type: 'viewed' }) || []).concat(F.get({ type: 'thrown' }) || []).forEach(function (c) { if (c) skip[c.id] = true; });
                } catch (e) { }
                list = history.filter(function (c) { return c && !skip[c.id]; });
            }
            return list;
        },

        // Lampac кладёт в историю уже по нажатию на серию, даже если видео не пошло.
        // В ряд «Продолжить» — только то, что реально начали смотреть и не досмотрели
        items: function () {
            var self = this;
            return this.base().filter(function (c) {
                return c.id && (c.poster_path || c.backdrop_path) && self.progress(c) === 'active';
            }).slice(0, 20).map(function (c) {
                var card = $.extend({}, c);
                card.mobui_continue = true;
                return card;
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Hero-карусель на главной                                            */
    /* ------------------------------------------------------------------ */

    var SLIDE_TIME = 7000;

    var Hero = {
        timer: null,
        paused: false,

        init: function () {
            var self = this;

            Lampa.Listener.follow('activity', function (e) {
                if (e.component === 'main' && e.type === 'start' && self.stale) self.rebuild(e.object);
                if (e.component === 'main' && (e.type === 'start' || e.type === 'create')) self.wait(e.object);
                if (e.component === 'main' && e.type === 'start') self.resume();
            });

            // Последний список слайдов из кэша: слайдер строится сразу при запуске, не дожидаясь
            // ответа TMDB и рядов главной. Свежий список приходит в фоне и показывается
            // при следующем заходе на главную
            var cached = this.fromCache();

            var act = Lampa.Activity.active();
            if (act && act.component === 'main') this.wait(act);

            var before = this.signature();
            this.loadSeries();
            this.loadMovies();
            // Есть кэш — слайдер уже собран из него (случайные из запаса), свежий запас TMDB
            // сохраняется и пойдёт в дело при следующем запуске. Кэша нет — ждём TMDB, как раньше
            void before;

            // Приложение на iPhone может висеть открытым днями: раз в 3 часа обновляем
            // список, а слайдер пересобираем при следующем заходе на главную
            setInterval(function () {
                var was = self.signature();
                self.loadMovies();
                self.loadSeries();
                setTimeout(function () { if (self.signature() !== was) self.stale = true; }, 15000);
            }, 3 * 3600 * 1000);
        },

        stale: false,
        CACHE: 'mobui_hero_cache',

        // Только нужные слайдеру поля TMDB — кэш маленький
        slim: function (c) {
            var keep = ['id', 'title', 'name', 'original_title', 'original_name', 'poster_path', 'backdrop_path', 'release_date',
                'first_air_date', 'vote_average', 'genre_ids', 'original_language', 'overview', 'media_type', 'source'];
            var o = {};
            keep.forEach(function (k) { if (c[k] !== undefined) o[k] = c[k]; });
            return o;
        },

        fromCache: function () {
            try {
                var c = Lampa.Storage.get(this.CACHE, '{}');
                if (typeof c === 'string') c = JSON.parse(c || '{}');
                // Не старше суток, на том же языке
                var lang = Lampa.Storage.get('language', 'ru');
                if (!c || !c.ts || Date.now() - c.ts > 24 * 3600 * 1000 || c.lang !== lang) return false;
                if (!(c.movies || []).length) return false;
                this.movies = c.movies;
                this.series = c.series || [];
                this.moviesDone = this.seriesDone = true;
                return true;
            } catch (e) { return false; }
        },

        saveCache: function () {
            if (!this.movies.length) return;
            var self = this;
            try {
                Lampa.Storage.set(this.CACHE, {
                    ts: Date.now(),
                    lang: Lampa.Storage.get('language', 'ru'),
                    movies: this.movies.map(function (c) { return self.slim(c); }),
                    series: this.series.map(function (c) { return self.slim(c); })
                });
            } catch (e) { }
        },

        signature: function () {
            return this.movies.concat(this.series).map(function (c) { return c.id; }).join(',');
        },

        rebuild: function (object) {
            this.stale = false;
            this.pickM = this.pickS = null;
            if (!object || !object.activity) return;
            $(object.activity.render()).find('.mobui-hero').remove();
        },

        movies: [],
        moviesDone: false,

        // Фильмы для слайдера берём прямо из TMDB («Сегодня в тренде»), а не из ряда на
        // странице: Lampa рисует в ряду только первые несколько карточек, и слайдер
        // получал 3 фильма. Старые фильмы из тренда не берём
        loadMovies: function () {
            var self = this;
            var minYear = new Date().getFullYear() - 1;
            try {
                Lampa.Api.sources.tmdb.get('trending/movie/day', {}, function (json) {
                    var list = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path && parseInt(cardYear(c), 10) >= minYear;
                    }).slice(0, 20).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    if (list.length) self.movies = list;
                    self.moviesDone = true;
                    self.saveCache();
                }, function () { self.moviesDone = true; });
            } catch (e) { this.moviesDone = true; }
        },

        series: [],
        seriesDone: false,

        // Новые сериалы для слайдера: вышли за последние ~4 месяца, по популярности.
        // Новости, реалити и ток-шоу не берём
        loadSeries: function () {
            var self = this;
            var d = new Date();
            var to = d.toISOString().slice(0, 10);
            d.setDate(d.getDate() - 120);
            var from = d.toISOString().slice(0, 10);

            var method = 'discover/tv?sort_by=popularity.desc&first_air_date.gte=' + from +
                '&first_air_date.lte=' + to + '&vote_count.gte=20&without_genres=10763,10764,10767';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    var list = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path;
                    }).slice(0, 10).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    if (list.length) self.series = list;
                    self.seriesDone = true;
                    self.saveCache();
                }, function () { self.seriesDone = true; });
            } catch (e) { this.seriesDone = true; }
        },

        // Слайдер можно выключить в настройках — тогда главная как у Lampa, с её рядом «Сейчас смотрят»
        on: function () {
            var v = Lampa.Storage.get('mobui_hero', 'true');
            return v === true || v === 'true';
        },

        off: function (object) {
            if (!object || !object.activity) return;
            var render = $(object.activity.render());
            render.find('.mobui-hero').remove();
            render.find('.mobui-hero-source').removeClass('mobui-hero-source');
            this.restoreOrder(render.find('.scroll__body').eq(0));
        },

        // Без слайдера «Продолжить просмотр» и «Вы интересовались» возвращаются туда,
        // где их ставит Lampa: после «Сейчас смотрят» и «Рекомендуем посмотреть»
        restoreOrder: function (body) {
            if (!body.length) return;
            var cont = body.children('.mobui-own-continue').first();
            if (!cont.length) cont = body.children('.items-line.mobui-line--wide').not('.mobui-hidden-line').first();
            var il = body.children('.mobui-interested-line').first();
            var titles = ['title_now_watch', 'title_recomend_watch'].map(function (k) { return Lampa.Lang.translate(k); });
            var anchor = $();
            body.children('.items-line').each(function () {
                var tt = $(this).find('.items-line__title').eq(0).text().trim();
                if (titles.indexOf(tt) >= 0) anchor = $(this);
            });
            if (!anchor.length) return;
            var last = anchor;
            if (cont.length) { if (last.next()[0] !== cont[0]) cont.insertAfter(last); last = cont; }
            if (il.length && last.next()[0] !== il[0]) il.insertAfter(last);
        },

        // Главная может быть не на переднем плане (настройки открыты поверх) — ищем её среди всех
        mains: function () {
            var list = [];
            try { (Lampa.Activity.all() || []).forEach(function (a) { if (a && a.component === 'main') list.push(a); }); } catch (e) { }
            if (!list.length) { var act = Lampa.Activity.active(); if (act && act.component === 'main') list.push(act); }
            return list;
        },

        toggle: function () {
            var self = this;
            this.mains().forEach(function (act) {
                if (self.on()) {
                    var body = $(act.activity.render()).find('.scroll__body').eq(0);
                    // Слайдер есть в памяти — ставим его сразу, без заглушки и ожидания
                    if (!body.children('.mobui-hero').length) self.wait(act);
                }
                else self.off(act);
            });
        },

        wait: function (object) {
            var self = this;
            var tries = 0;
            if (!this.on()) { this.off(object); return; }

            var check = function () {
                if (!object || !object.activity) return;

                var render = $(object.activity.render());
                var body = render.find('.scroll__body').eq(0);
                var line = self.sourceLine(render);

                // Через ~4 с без нужного ряда — берём первый обычный ряд
                if (!line.length && tries > 80) {
                    line = render.find('.items-line').filter(function () {
                        return !Cards.isWide(this) && $(this).find('.card').length >= 3;
                    }).eq(0);
                }

                // Ждём новые сериалы (до ~2,5 с), чтобы слайдер не пересобирался потом
                var ready = (self.seriesDone && self.moviesDone) || tries > 50;

                // Свои фильмы уже есть (из кэша или TMDB) — ряд главной не нужен, строим сразу
                var own = self.movies.length >= 3;
                // Пока слайдера нет — заглушка его размера, чтобы он потом не сдвигал страницу вниз
                if (body.length && !body.children('.mobui-hero').length) { self.placeholder(body); self.keepTop(body); }
                // Ряд-источник слайдера потом прячется — прячем сразу, иначе страница подпрыгнет вверх
                var src = self.sourceLine(render);
                if (src.length) src.addClass('mobui-hero-source');

                if (ready && body.length && (own || (line.length && line.find('.card').length >= 3))) {
                    if (!body.children('.mobui-hero:not(.mobui-hero--wait)').length) self.build(body, line);
                }
                else if (tries++ < 400) setTimeout(check, 50);
                // Так и не дождались — заглушку убираем
                else {
                    body.children('.mobui-hero--wait').remove();
                    body.find('.mobui-hero-source').removeClass('mobui-hero-source');
                }
            };

            check();
        },

        // Lampa при открытии главной фокусирует первый ряд и прокручивает к нему — слайдер над ним
        // оказывался выше экрана, и к нему приходилось доскролливать. Первые секунды, пока человек
        // сам не тронул экран, держим главную в самом верху
        keepTop: function (body) {
            var sc = scrollerOf(body[0]) || body.closest('.scroll')[0];
            if (!sc) return;
            sc.mobuiHeroTop = Date.now() + 8000;
            if (!sc.mobuiHeroBound) {
                sc.mobuiHeroBound = true;
                var off = function () { sc.mobuiHeroTop = 0; };
                sc.addEventListener('touchstart', off, { passive: true });
                sc.addEventListener('wheel', off, { passive: true });
                sc.addEventListener('mousedown', off, { passive: true });
                sc.addEventListener('scroll', function () {
                    if (Date.now() < (sc.mobuiHeroTop || 0) && sc.scrollTop > 0) MainScroll.set(sc, 0);
                }, { passive: true });
            }
            var top = function () { if (Date.now() < (sc.mobuiHeroTop || 0) && sc.scrollTop > 0) MainScroll.set(sc, 0); };
            top();
            [100, 400, 1000, 2000, 4000].forEach(function (ms) { setTimeout(top, ms); });
        },

        placeholder: function (body) {
            // Скелетон того же размера и раскладки, что слайдер: постер, «Смотреть», закладка, точки
            body.prepend('<div class="mobui-hero mobui-hero--wait"><div class="mobui-hero__track"><div class="mobui-hero__slide">' +
                '<div class="mobui-hero__poster mobui-skel__b">' +
                    '<div class="mobui-hero__bottom"><span class="mobui-skel__b mobui-hero-skel__watch"></span><span class="mobui-skel__b mobui-hero-skel__book"></span></div>' +
                '</div></div></div>' +
                '<div class="mobui-hero__pager"><div class="mobui-hero__dots"><span class="mobui-hero__dot active"></span></div>' +
                '<div class="mobui-hero__pause">' + icon('pause') + '</div></div></div>');
        },

        // Источник слайдера — новинки: ряд «Сейчас смотрят» (в кино/цифре сейчас),
        // если его нет — «Сегодня в тренде». Рекомендации и прочие ряды не берём
        sourceLine: function (render) {
            var lines = render.find('.items-line').filter(function () {
                return !Cards.isWide(this) && $(this).find('.card').length >= 3;
            });

            var titles = ['title_now_watch', 'title_trend_day', 'title_trend_week'].map(function (k) { return Lampa.Lang.translate(k); });

            for (var i = 0; i < titles.length; i++) {
                var found = lines.filter(function () {
                    return $(this).find('.items-line__title').eq(0).text().trim() === titles[i];
                }).eq(0);

                if (found.length) return found;
            }

            // Пока нужный ряд не загрузился — ждём (Lampa подгружает ряды по очереди)
            return $();
        },

        collect: function (line) {
            var items = [];

            var minYear = new Date().getFullYear() - 1;
            var all = [];

            line.find('.card').each(function () {
                var d = this.card_data;
                if (d && d.poster_path && !all.find(function (i) { return i.id === d.id; })) all.push(d);
            });

            // Только свежие релизы; если таких мало — берём ряд как есть
            var fresh = all.filter(function (d) { return parseInt(cardYear(d), 10) >= minYear; });

            // Запас — до 20 фильмов в тренде и 10 новых сериалов; на запуск берём случайные 6 и 4,
            // чтобы слайдер менялся, а не стоял днями с одними и теми же премьерами.
            // Выбор держим до следующего запуска (и после пересборки по свежему запасу)
            var sample = function (list, n) {
                var a = list.slice();
                for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
                return a.slice(0, n);
            };
            if (this.movies.length >= 3 && !this.pickM) this.pickM = sample(this.movies, 6);
            if (this.series.length && !this.pickS) this.pickS = sample(this.series, 4);
            var movies = this.pickM || (fresh.length >= 3 ? fresh : all);

            // Чередуем: фильм, фильм, сериал… — всего до 8 слайдов
            var series = (this.pickS || []).filter(function (c) {
                return !movies.find(function (m) { return m.id === c.id; });
            });
            var m = 0, t = 0;
            while (items.length < 8 && (m < movies.length || t < series.length)) {
                if (m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && t < series.length) items.push(series[t++]);
            }

            return items;
        },

        build: function (body, line) {
            var self = this;
            var items = this.collect(line);

            // Слайдер не из чего собрать — убираем заглушку и возвращаем ряд
            if (!items.length) {
                body.children('.mobui-hero--wait').remove();
                body.find('.mobui-hero-source').removeClass('mobui-hero-source');
                return;
            }

            var hero = $('<div class="mobui-hero"><div class="mobui-hero__track"></div><div class="mobui-hero__pager"><div class="mobui-hero__dots"></div><div class="mobui-hero__pause">' + icon('fd-pause') + icon('play-16') + '</div></div></div>');
            var track = hero.find('.mobui-hero__track');
            var dots = hero.find('.mobui-hero__dots');

            items.forEach(function (card, i) {
                // Слайд по макету: кадр фильма на весь экран, слева название, год • жанры •
                // длительность, описание и кнопки «Смотреть», «Трейлер», закладка
                var year = cardYear(card);
                var genres = '';
                try { genres = Lampa.Api.sources.tmdb.getGenresNameFromIds(isSeries(card) ? 'tv' : 'movie', card.genre_ids || []).slice(0, 3).join(', '); } catch (e) { }
                var slide = $(
                    '<div class="mobui-hero__slide">' +
                        '<img class="fd-hero__bd" />' +
                        '<div class="fd-hero__info">' +
                            '<div class="fd-hero__title">' + esc(card.title || card.name || '') + '</div>' +
                            '<div class="fd-hero__meta">' + metaLine([year, genres]) + '</div>' +
                            (card.overview ? '<div class="fd-hero__descr">' + esc(card.overview) + '</div>' : '') +
                            '<div class="fd-hero__btns">' +
                                '<div class="selector fd-btn fd-btn--white mobui-hero__watch">' + icon('fd-play') + '<span>' + esc(t('watch')) + '</span></div>' +
                                '<div class="selector fd-btn fd-hero__trailer">' + icon('fd-film') + '<span></span></div>' +
                                '<div class="selector fd-btn fd-btn--icon mobui-hero__book">' + icon('fd-bookmark') + '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );

                // Кадр: на большом экране — оригинал, иначе w1280
                var bd = slide.find('.fd-hero__bd');
                bd.on('load', function () { bd.addClass('loaded'); });
                bd.attr('src', tmdbImg(card.backdrop_path, window.innerWidth * (window.devicePixelRatio || 1) > 1600 ? 'original' : 'w1280'));

                slide.find('.mobui-hero__watch').on('hover:enter', function () { watchOnline(card); });
                slide.find('.fd-hero__trailer').on('hover:enter', function () {
                    var tk = slide.data('mobuiTrailer');
                    if (tk) TrailerMute.play(tk, card.title || card.name || '');
                });
                onTap(slide.find('.fd-hero__title'), function () { openCard(card); });
                slide.find('.mobui-hero__book').on('hover:enter', function () {
                    try { Lampa.Favorite.toggle('book', card); } catch (e) { }
                    self.state(slide, card);
                    var on = false;
                    try { on = !!(Lampa.Favorite.check(card) || {}).book; } catch (e) { }
                    Toast.show(t(on ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                });

                slide.data('fdGenres', genres);
                self.state(slide, card);
                track.append(slide);
                dots.append('<div class="mobui-hero__dot' + (i === 0 ? ' active' : '') + '"></div>');
            });

            onTap(hero.find('.mobui-hero__pause'), function () {
                self.paused = !self.paused;
                hero.toggleClass('paused', self.paused);
                self.schedule(hero);
            });

            dots.on('click', '.mobui-hero__dot', function () {
                self.go(hero, $(this).index());
            });

            this.bindSwipe(hero, track);

            hero.data('items', items);
            hero.data('index', 0);
            // Встаём на место заглушки того же размера — страница не прыгает
            var hold = body.children('.mobui-hero--wait');
            if (hold.length) hold.first().replaceWith(hero);
            else { body.prepend(hero); this.keepTop(body); }

            // Первый ряд целиком показан в карусели — прячем его, как в макете
            line.addClass('mobui-hero-source');

            // «Продолжить просмотр» — сразу под каруселью, как в макете
            Cards.moveWide(body);

            this.position(track, 0);
            this.select(hero, 0, items);
            this.schedule(hero);
        },

        /* Свайп без вложенной прокрутки: трек двигается transform'ом.
           Вложенный scroll-snap в iOS давал мигание старой отрисовки страницы */
        bindSwipe: function (hero, track) {
            var self = this;
            var el = track[0];
            var sx = 0, sy = 0, dx = 0, mode = '', width = 0;

            el.addEventListener('touchstart', function (e) {
                var t = e.touches[0];
                sx = t.clientX; sy = t.clientY; dx = 0; mode = '';
                width = el.clientWidth || 1;
                clearTimeout(self.timer);
                hero.addClass('holding');
            }, { passive: true });

            el.addEventListener('touchmove', function (e) {
                var t = e.touches[0];
                var mx = t.clientX - sx;
                var my = t.clientY - sy;

                if (!mode) {
                    if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
                    mode = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
                    if (mode === 'x') track.addClass('dragging');
                }

                if (mode !== 'x') return;

                e.preventDefault();
                dx = mx;

                var index = hero.data('index') || 0;
                var count = track.children().length;
                if ((index === 0 && dx > 0) || (index === count - 1 && dx < 0)) dx = dx / 3;

                self.position(track, index, dx);
            }, { passive: false });

            var end = function () {
                track.removeClass('dragging');

                if (mode === 'x') {
                    hero.data('swiped', Date.now());

                    var index = hero.data('index') || 0;
                    var count = track.children().length;

                    if (dx < -width * 0.18 && index < count - 1) index++;
                    else if (dx > width * 0.18 && index > 0) index--;

                    self.go(hero, index);
                }
                else self.schedule(hero);

                mode = '';
                dx = 0;
            };

            el.addEventListener('touchend', end);
            el.addEventListener('touchcancel', end);

            // Тап сразу после свайпа не должен открывать карточку
            el.addEventListener('click', function (e) {
                if (Date.now() - (hero.data('swiped') || 0) < 350) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }, true);
        },

        // Слайды лежат друг на друге и сменяются плавным переходом (как в макете — один кадр на весь экран)
        position: function (track, index) {
            track.children().removeClass('on').eq(index).addClass('on');
        },

        state: function (slide, card) {
            var st = {};
            try { st = Lampa.Favorite.check(card) || {}; } catch (e) { }
            slide.find('.mobui-hero__book').toggleClass('on', !!st.book);
        },

        select: function (hero, index, items) {
            hero.find('.mobui-hero__dot').removeClass('active').eq(index).addClass('active');
            hero.data('index', index);

            var card = items[index];
            // Фон страницы подбирается по кадру слайда (как в макете), а не по постеру
            hero.data('bg', card ? tmdbImg(card.backdrop_path || card.poster_path, 'w300') : '');
            if (card) this.details(hero.find('.mobui-hero__slide').eq(index), card);
            try { TV.heroSlide(hero); } catch (e) { }

            // Фон за слайдером меняем только на главной: на странице фильма и в других
            // разделах слайдер продолжает жить в фоне, но фон страницы не трогает
            var act = Lampa.Activity.active();
            if (card && act && act.component === 'main') Bg.set(hero.data('bg'));
        },

        // Длительность и трейлер — только для показанного слайда, один раз
        details: function (slide, card) {
            if (!slide.length || slide.data('fdDetails')) return;
            slide.data('fdDetails', 1);
            var tv = isSeries(card);
            try {
                Lampa.Api.sources.tmdb.get((tv ? 'tv/' : 'movie/') + card.id, {}, function (d) {
                    var mins = tv ? ((d.episode_run_time || [])[0] || 0) : (d.runtime || 0);
                    if (!mins) return;
                    var meta = slide.find('.fd-hero__meta');
                    meta.html(metaLine([cardYear(card), slide.data('fdGenres'), fmtDur(mins)]));
                }, function () { });
            } catch (e) { }
            try {
                Trailers.list(card, function (keys) {
                    Trailers.probe(keys, function (key, dur) {
                        if (!key) return;
                        slide.data('mobuiTrailer', key);
                        slide.find('.fd-hero__trailer').addClass('on').find('span').text(t('trailer') + (dur ? '  •  ' + Trailers.time(dur) : ''));
                    });
                });
            } catch (e) { }
        },

        go: function (hero, index) {
            var track = hero.find('.mobui-hero__track');
            var count = track.children().length;
            if (!count) return;

            index = Math.max(0, Math.min(count - 1, index));

            this.position(track, index, 0);
            this.select(hero, index, hero.data('items') || []);
            this.schedule(hero);
        },

        schedule: function (hero) {
            var self = this;
            clearTimeout(this.timer);

            // Заполнение активной точки идёт столько же, сколько показывается слайд
            var dots = hero.find('.mobui-hero__dot').removeClass('run');
            hero.removeClass('holding');

            if (this.paused) return;

            var active = dots.filter('.active');
            if (active.length) {
                void active[0].offsetWidth;
                active.addClass('run');
            }

            this.timer = setTimeout(function () {
                if (!document.body.contains(hero[0])) return;

                if ($('body').hasClass('mobui-drawer-open') || $('body').hasClass('search--open') || $('body').hasClass('settings--open') || !hero.is(':visible')) {
                    return self.schedule(hero);
                }

                var count = hero.find('.mobui-hero__slide').length;
                var next = ((hero.data('index') || 0) + 1) % count;
                self.go(hero, next);
            }, SLIDE_TIME);
        },

        resume: function () {
            var hero = $('.activity--active .mobui-hero:not(.mobui-hero--wait)');
            if (hero.length) {
                hero.find('.mobui-hero__slide').each(function (i) {
                    var items = hero.data('items') || [];
                    if (items[i]) Hero.state($(this), items[i]);
                });
                this.select(hero, hero.data('index') || 0, hero.data('items') || []);
                this.schedule(hero);
            }
        }
    };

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

    /* ------------------------------------------------------------------ */
    /* Kino API (kinoapi.lampac.dev): ключ вводит сам пользователь         */
    /* ------------------------------------------------------------------ */

    // Пока только с личным ключом из настроек Fluidity. Без ключа модуль ничего не делает.
    // Даёт: рейтинги Кинопоиска / IMDb / Shikimori / MyAnimeList, русские описания и кадры
    // серий (в том числе аниме со сквозной нумерацией) и метки заставок/титров для плеера Lampa
    var Kino = {
        BASE: 'https://kinoapi.lampac.dev/api/v1',
        mem: {},
        wait: {},
        marks: {},

        key: function () {
            return String(Lampa.Storage.get('mobui_kino_key', '') || '').trim();
        },

        // Kino API отдаёт тексты на русском или английском
        lang: function () {
            var l = '';
            try { l = Lampa.Storage.field('tmdb_lang'); } catch (e) { }
            l = String(l || Lampa.Storage.get('language', 'ru') || 'ru');
            return l === 'en' ? 'en' : 'ru';
        },

        // Один запрос на адрес за сессию; одинаковые запросы ждут первый
        get: function (path, cb) {
            var key = this.key(), self = this;
            if (!key) return cb(null);
            if (Object.prototype.hasOwnProperty.call(this.mem, path)) return cb(this.mem[path]);
            if (this.wait[path]) return this.wait[path].push(cb);
            this.wait[path] = [cb];
            $.ajax({ url: this.BASE + path, headers: { 'X-API-Key': key }, dataType: 'json', timeout: 10000 })
                .done(function (j) { self.mem[path] = j || null; })
                .fail(function (x) {
                    // «не найдено» запоминаем; перегрузку и сбои сети — нет, спросим в следующий раз
                    if (x && x.status === 404) self.mem[path] = null;
                })
                .always(function () {
                    var list = self.wait[path] || [];
                    delete self.wait[path];
                    var v = self.mem[path] || null;
                    list.forEach(function (f) { try { f(v); } catch (e) { } });
                });
        },

        // Проверка ключа из настроек
        check: function (cb) {
            var key = this.key();
            if (!key) return cb(null);
            $.ajax({ url: this.BASE + '/titles/by/tmdb/27205?type=movie&view=compact', headers: { 'X-API-Key': key }, dataType: 'json', timeout: 10000 })
                .done(function () { cb(true); })
                .fail(function (x) { cb(false, x && x.status); });
        },

        tid: function (movie) {
            return Online.tmdbId(movie);
        },

        title: function (movie, cb) {
            var id = this.tid(movie);
            if (!id) return cb(null);
            this.get('/titles/by/tmdb/' + id + '?type=' + (isSeries(movie) ? 'tv' : 'movie') + '&lang=' + this.lang(), function (j) { cb(j && j.data); });
        },

        episodes: function (tid, season, cb) {
            this.get('/tv/by/tmdb/' + tid + '/seasons/' + season + '/episodes?lang=' + this.lang(), function (j) { cb((j && j.data) || []); });
        },

        // Кадр TMDB приходит полным адресом оригинала — берём путь, размер выберет Lampa
        still: function (url) {
            var m = String(url || '').match(/image\.tmdb\.org\/t\/p\/[^/]+(\/.+)$/);
            return m ? m[1] : (url || '');
        },

        // ---------- кадры серий аниме ----------

        // У TMDB кадры аниме часто не те (сезоны по аркам, сквозные номера). Kino API знает,
        // какая это серия на MyAnimeList / AniList (anime_mapping), а AniList отдаёт к сериям
        // кадры Crunchyroll («Episode 12 - …»). Один запрос на тайтл AniList, без ключа
        thumbs: {},
        thumbWait: {},
        anilist: function (id, cb) {
            var self = this;
            id = parseInt(id, 10);
            if (!id) return cb({});
            if (this.thumbs[id]) return cb(this.thumbs[id]);
            if (this.thumbWait[id]) return this.thumbWait[id].push(cb);
            this.thumbWait[id] = [cb];
            var map = {};
            $.ajax({
                url: 'https://graphql.anilist.co', type: 'POST', contentType: 'application/json', dataType: 'json', timeout: 10000,
                data: JSON.stringify({ query: 'query($id:Int){Media(id:$id,type:ANIME){streamingEpisodes{title thumbnail}}}', variables: { id: id } })
            }).done(function (j) {
                var list = (j && j.data && j.data.Media && j.data.Media.streamingEpisodes) || [];
                list.forEach(function (x) {
                    var m = String(x.title || '').match(/^\s*(?:Episode|Ep\.?)\s*(\d+)/i);
                    if (m && x.thumbnail && !map[+m[1]]) map[+m[1]] = x.thumbnail;
                });
                self.thumbs[id] = map;
            }).always(function () {
                var l = self.thumbWait[id] || [];
                delete self.thumbWait[id];
                l.forEach(function (f) { try { f(map); } catch (e) { } });
            });
        },

        // ---------- пропуск заставок ----------

        // Метки → формат плеера Lampa: { skip: [{ start, end }] } (Lampa сама пропускает
        // или предлагает пропустить — по своей настройке)
        segments: function (d) {
            if (!d) return null;
            var skip = [];
            [['introStart', 'introEnd'], ['recapStart', 'recapEnd'], ['creditsStart', 'creditsEnd'], ['previewStart', 'previewEnd']].forEach(function (p) {
                var a = parseFloat(d[p[0]]), b = parseFloat(d[p[1]]);
                if (!isNaN(a) && !isNaN(b) && b - a >= 3) skip.push({ start: a, end: b });
            });
            return skip.length ? { skip: skip } : null;
        },

        // Заранее, пока открыт онлайн: к нажатию на серию метки уже будут под рукой
        loadMarks: function (movie, season) {
            var id = this.tid(movie), self = this;
            if (!id || !this.key()) return;
            if (!isSeries(movie)) {
                this.get('/titles/by/tmdb/' + id + '/skip-markers?type=movie&view=compact', function (j) {
                    var s = j && self.segments(j.data);
                    if (s) self.marks['m' + id] = s;
                });
                return;
            }
            season = season || 1;
            this.get('/tv/by/tmdb/' + id + '/seasons/' + season + '/skip-markers?episodes=all&limit=500&view=compact', function (j) {
                var missing = [];
                ((j && j.data) || []).forEach(function (e) {
                    var s = self.segments(e && e.data);
                    if (s) self.marks[id + '|' + season + '|' + e.episodeNumber] = s;
                    else if (e && e.episodeNumber) missing.push(e.episodeNumber);
                });
                // Запрос по всему сезону отдаёт только то, что у Kino API уже есть в кэше (у новых
                // сериалов вроде «Nocturne» — ничего). Запрос по одной серии спрашивает базы меток
                // на месте — дозапрашиваем так недостающие серии, по три одновременно, не больше 30
                self.perEpisode(id, season, missing.slice(0, 30));
            });
        },

        perEpisode: function (id, season, list) {
            var self = this, i = 0, busy = 0;
            var next = function () {
                while (busy < 3 && i < list.length) {
                    var ep = list[i++];
                    busy++;
                    (function (ep) {
                        self.get('/tv/by/tmdb/' + id + '/seasons/' + season + '/episodes/' + ep + '/skip-markers', function (j) {
                            var s = j && self.segments(j.data);
                            if (s) self.marks[id + '|' + season + '|' + ep] = s;
                            busy--;
                            next();
                        });
                    })(ep);
                }
            };
            next();
        },

        // Lampac передаёт в плеер season/episode каждой серии — подставляем метки,
        // если у источника своих нет
        attach: function (item) {
            if (!item || typeof item !== 'object' || item.segments || !this.key()) return;
            // трейлер с YouTube — не сам фильм
            if (item.youtube || /youtube\.com|youtu\.be/.test(String(item.url || ''))) return;
            var act = null;
            try { act = Lampa.Activity.active(); } catch (e) { }
            var movie = act && act.movie;
            if (!movie) return;
            var id = this.tid(movie);
            var se = parseInt(item.season, 10) || 1, ep = parseInt(item.episode, 10);
            // UAFresh не передаёт в плеер номер сезона и серии — находим серию на своей странице по названию
            if (isSeries(movie) && !(ep > 0)) {
                var k = this.uafKey(item);
                if (k) { se = k[0]; ep = k[1]; }
            }
            var s = isSeries(movie)
                ? this.marks[id + '|' + se + '|' + ep]
                : this.marks['m' + id];
            if (s) item.segments = JSON.parse(JSON.stringify(s));
        },

        uafKey: function (item) {
            var title = String(item.title || '');
            if (!title) return null;
            var hits = $('.activity--active .uakino-online__item').filter(function () {
                return String(($(this).data('item') || {}).title || '') === title;
            });
            if (hits.length !== 1) return null;
            var m = String(hits.data('mobuiEpKey') || '').match(/^(\d+):(\d+)$/);
            return m ? [+m[1], +m[2]] : null;
        },

        init: function () {
            var self = this;
            var P = Lampa.Player;
            if (!P || P.mobuiKino) return;
            P.mobuiKino = true;
            if (typeof P.play === 'function') {
                var play = P.play;
                P.play = function (data) {
                    try { self.attach(data); (data && data.playlist || []).forEach(function (x) { self.attach(x); }); } catch (e) { }
                    return play.apply(this, arguments);
                };
            }
            if (typeof P.playlist === 'function') {
                var playlist = P.playlist;
                P.playlist = function (list) {
                    try { (list || []).forEach(function (x) { self.attach(x); }); } catch (e) { }
                    return playlist.apply(this, arguments);
                };
            }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Данные для онлайна: плашка, Alloha, рейтинги, «Похожие»             */
    /* ------------------------------------------------------------------ */

    // Плашка над табами: уведомления ленты, «Добавлено в закладки» и т. п.
    var Toast = {
        el: null,
        timer: null,
        tap: null,
        show: function (text, ic, tap, ms) {
            var self = this;
            if (!this.el || !document.body.contains(this.el[0])) {
                this.el = $('<div class="mobui-toast selector"><i class="mobui-toast__icon"></i><div class="mobui-toast__text"></div></div>');
                $('body').append(this.el);
                onTap(this.el, function () {
                    self.el.removeClass('show');
                    if (self.tap) self.tap();
                });
            }
            this.tap = tap || null;
            this.el.find('.mobui-toast__icon').html(icon(ic || 'bell')).toggleClass('mobui-toast__icon--sm', !!ic && ic !== 'bell');
            this.el.find('.mobui-toast__text').text(text);
            this.el.addClass('show');
            clearTimeout(this.timer);
            this.timer = setTimeout(function () { self.el.removeClass('show'); }, ms || 3000);
        }
    };

    // Alloha: качество, рейтинги Кинопоиска и IMDb. Токены публичные — работают у всех без
    // настройки; свой токен из настроек (если введён) идёт первым
    var Alloha = {
        URL: 'https://apbugall.org',
        TOKENS: ['7fda2b04f6ae5e0e228bda812b0dee', '9fd297e16a44f35a4dfdabacb309fb', '952c0171d022d032a13d1a5c7a99fa'],
        mem: {},
        wait: {},

        tokens: function () {
            var own = (Lampa.Storage.get('mobui_alloha_token', '') + '').trim();
            var list = this.TOKENS.slice();
            // разные пользователи начинают с разных токенов, чтобы не упираться в лимит одного
            var shift = Math.floor(Math.random() * list.length);
            list = list.slice(shift).concat(list.slice(0, shift));
            return own ? [own].concat(list) : list;
        },

        // done(data | null): data — объект фильма/сериала из Alloha
        get: function (card, done) {
            if (!card || !card.id) return done(null);
            var key = (isSeries(card) ? 'tv' : 'movie') + card.id;
            if (key in this.mem) return done(this.mem[key]);
            if (this.wait[key]) return this.wait[key].push(done);
            this.wait[key] = [done];

            var self = this;
            var cats = isSeries(card) ? ['serial', 'tv-show', 'anime-serial'] : ['movie', 'anime'];
            var tokens = this.tokens();
            var finish = function (data) {
                self.mem[key] = data;
                var list = self.wait[key] || [];
                delete self.wait[key];
                list.forEach(function (fn) { try { fn(data); } catch (e) { } });
            };

            var ask = function (ci, ti) {
                if (ci >= cats.length) return finish(null);
                if (ti >= tokens.length) return finish(null);
                var xhr = new XMLHttpRequest();
                xhr.open('GET', self.URL + '/v2/movies/tmdb/' + card.id + '?category=' + cats[ci], true);
                xhr.timeout = 10000;
                xhr.setRequestHeader('Authorization', 'Bearer ' + tokens[ti]);
                xhr.setRequestHeader('Accept', 'application/json');
                xhr.onload = function () {
                    if (xhr.status === 404) return ask(ci + 1, ti);
                    if (xhr.status === 401 || xhr.status === 403 || xhr.status === 429) return ask(ci, ti + 1);
                    if (xhr.status !== 200) return finish(null);
                    try {
                        var json = JSON.parse(xhr.responseText);
                        if (json && json.data) finish(json.data);
                        else ask(ci + 1, ti);
                    } catch (e) { finish(null); }
                };
                xhr.onerror = xhr.ontimeout = function () { ask(ci, ti + 1); };
                xhr.send();
            };
            ask(0, 0);
        }
    };

    // Рейтинги IMDb, Rotten Tomatoes, Metacritic, Trakt и Кинопоиска — без ключей у пользователя:
    // Trakt (публичный Client ID) и Alloha отвечают браузеру напрямую. ID даёт TMDB (imdb_id)
    var Ratings = {
        KEY: 'mobui_ratings_v3',
        // Все рейтинги, которые умеем показывать, в постоянном порядке
        LIST: [
            { id: 'imdb', name: 'IMDb', label: 'IMDb' },
            { id: 'rt', name: 'Rotten Tomatoes', label: 'RottenTomatoes' },
            { id: 'rtu', name: 'rate_rtu', label: 'RT Audience' },
            { id: 'kp', name: 'rate_kp', label: 'KinoPoisk' },
            { id: 'mc', name: 'Metacritic', label: 'Metacritic' },
            { id: 'trakt', name: 'Trakt', label: 'Trakt' },
            { id: 'lb', name: 'Letterboxd', label: 'Letterboxd' },
            { id: 'tmdb', name: 'TMDB', label: 'TMDB' },
            { id: 'shiki', name: 'Shikimori', label: 'Shikimori' },
            { id: 'mal', name: 'MyAnimeList', label: 'MyAnimeList' }
        ],

        // По умолчанию: для русского интерфейса — с Кинопоиском, иначе — с Metacritic
        chosen: function () {
            var v = Lampa.Storage.get('mobui_rates', '');
            if (typeof v === 'string' && v) { try { v = JSON.parse(v); } catch (e) { v = null; } }
            if (Array.isArray(v) && v.length) return v.slice(0, 4);
            return Lampa.Storage.get('language', 'ru') === 'ru' ? ['imdb', 'rt', 'kp'] : ['imdb', 'rt', 'mc'];
        },

        // Выбор в настройках: список с флажками, не больше 4
        pick: function (onDone) {
            var self = this;
            var sel = this.chosen();
            var items = this.LIST.map(function (r) {
                return { title: r.name.indexOf('rate_') === 0 ? t(r.name) : r.name, id: r.id, checkbox: true, checked: sel.indexOf(r.id) >= 0 };
            });
            Lampa.Select.show({
                title: t('rates'),
                items: items,
                onCheck: function (item, el) {
                    var on = items.filter(function (x) { return x.checked; });
                    if (on.length > 4) {
                        item.checked = false;
                        $(el).toggleClass('selectbox-item--checked', false);
                        Toast.show(t('rates_max'), 'star-16');
                        return;
                    }
                    Lampa.Storage.set('mobui_rates', JSON.stringify(on.map(function (x) { return x.id; })));
                    if (onDone) onDone();
                },
                onBack: function () { Lampa.Controller.toggle('settings_component'); }
            });
        },

        names: function () {
            var map = {};
            this.LIST.forEach(function (r) { map[r.id] = r.name.indexOf('rate_') === 0 ? t(r.name) : r.name; });
            return this.chosen().map(function (id) { return map[id]; }).filter(Boolean).join(', ');
        },
        // Client ID приложения Fluidity на Trakt: публичный, только чтение открытых данных
        TRAKT: 'fcTnU0EXkWqmmjnXZ2cZfr1W7el-7ygFJBK_hKhKJKU',
        TTL: 3 * 24 * 3600 * 1000,

        cache: function () {
            try { return JSON.parse(localStorage.getItem(this.KEY) || '{}') || {}; } catch (e) { return {}; }
        },

        save: function (id, data) {
            var c = this.cache();
            c[id] = { t: Date.now(), d: data };
            var keys = Object.keys(c);
            if (keys.length > 300) keys.sort(function (a, b) { return c[a].t - c[b].t; }).slice(0, keys.length - 300).forEach(function (k) { delete c[k]; });
            try { localStorage.setItem(this.KEY, JSON.stringify(c)); } catch (e) { }
        },

        get: function (movie, details, done) {
            var self = this;
            var imdb = movie.imdb_id || (details.external_ids || {}).imdb_id || details.imdb_id || '';
            var id = (isSeries(movie) ? 'tv' : 'movie') + movie.id;
            var hit = this.cache()[id];
            var out = hit && Date.now() - hit.t < this.TTL ? $.extend({}, hit.d) : {};
            if (out.imdb || out.rt || out.kp) done(out);

            // Показываем каждый рейтинг, как только он пришёл, а не ждём самого медленного источника
            var pending = 0;
            var finish = function () {
                if (--pending > 0) { if (out.imdb || out.rt || out.kp || out.trakt) done(out); return; }
                self.save(id, out);
                done(out);
            };

            // Trakt — без ключей у пользователя: IMDb, Rotten Tomatoes, Metacritic, Trakt
            if (!out.tr) {
                pending++;
                var kind = isSeries(movie) ? 'shows' : 'movies';
                var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': self.TRAKT };
                var ratingsOf = function (id) {
                    $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/ratings?extended=all', headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (j) {
                            if (!j) return;
                            out.tr = 1;
                            var n = function (o, f) { var v = o && parseFloat(o[f || 'rating']); return isNaN(v) ? 0 : v; };
                            if (n(j.imdb)) out.imdb = n(j.imdb);
                            if (n(j.rotten_tomatoes)) out.rt = Math.round(n(j.rotten_tomatoes));
                            if (n(j.metascore)) out.mc = Math.round(n(j.metascore));
                            if (n(j.trakt)) out.trakt = n(j.trakt);
                            if (n(j.rotten_tomatoes, 'user_rating')) out.rtu = Math.round(n(j.rotten_tomatoes, 'user_rating'));
                            if (n(j.letterboxd)) out.lb = n(j.letterboxd);
                        }).always(finish);
                };
                if (imdb) ratingsOf(imdb);
                else {
                    $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + movie.id + '?type=' + (isSeries(movie) ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (list) {
                            var it = list && list[0] && (list[0].show || list[0].movie);
                            if (it && it.ids && it.ids.trakt) ratingsOf(it.ids.trakt);
                            else finish();
                        }).fail(function () { finish(); });
                }
            }

            // Alloha — без ключей: Кинопоиск и IMDb
            if (!out.al) {
                pending++;
                Alloha.get(movie, function (data) {
                    var r = data && data.rating;
                    if (r) {
                        out.al = 1;
                        if (parseFloat(r.kp)) out.kp = out.kp || parseFloat(r.kp);
                        if (parseFloat(r.imdb)) out.imdb = out.imdb || parseFloat(r.imdb);
                    }
                    finish();
                });
            }

            // Kino API — только с личным ключом: Кинопоиск напрямую (и для русских фильмов,
            // которых нет у Alloha), IMDb, Shikimori и MyAnimeList для аниме
            if (Kino.key() && !out.kn) {
                pending++;
                Kino.title(movie, function (d) {
                    var R = d && d.ratings;
                    if (R) {
                        out.kn = 1;
                        var v = function (x) { var n = parseFloat(x && typeof x === 'object' ? x.value : x); return isNaN(n) ? 0 : n; };
                        if (v(R.kinopoisk)) out.kp = v(R.kinopoisk);
                        if (v(R.imdb)) out.imdb = out.imdb || v(R.imdb);
                        if (v(R.shikimori)) out.shiki = v(R.shikimori);
                        if (v(R.myAnimeList)) out.mal = v(R.myAnimeList);
                        (R.omdb || []).forEach(function (x) {
                            if (x.Source === 'Rotten Tomatoes' && !out.rt) out.rt = parseInt(x.Value, 10) || 0;
                            if (x.Source === 'Metacritic' && !out.mc) out.mc = parseInt(x.Value, 10) || 0;
                        });
                    }
                    finish();
                });
            }

            if (!pending && !(out.imdb || out.rt || out.kp)) done(out);
        }
    };

    // Источник данных Lampa для полного списка «Похожие»: category_full берёт карточки отсюда,
    // а открываются они как обычные карточки TMDB
    var RelSource = {
        name: 'mobui_related',
        store: {},
        init: function () {
            try {
                if (Lampa.Api.sources[this.name]) return;
                var self = this;
                Lampa.Api.sources[this.name] = {
                    list: function (params, done, fail) {
                        var items = self.store[params.url] || [];
                        if (!items.length) return fail && fail();
                        done({ results: items, page: 1, total_pages: 1, total_results: items.length });
                    },
                    full: function (params, done, fail) { Lampa.Api.sources.tmdb.full(params, done, fail); },
                    clear: function () { }
                };
            } catch (e) { }
        }
    };

    /* ------------------------------------------------------------------ */
    /* Трейлер в плеере Lampa: старт без звука («Смотреть трейлер»)        */
    /* ------------------------------------------------------------------ */

    // Плеер Lampa запускает YouTube со звуком — iPhone такое без нажатия на само видео не пускает,
    // и Lampa просит нажать Play. Без звука iOS запускает ролик сам. Поэтому для нашей кнопки
    // «Смотреть трейлер» просим у моста YouTube в Lampa (youtube.html) старт без звука,
    // а поверх плеера — кнопка «Включить звук». Мост лежит на том же сервере, что и Lampa,
    // поэтому до его плеера можно дотянуться напрямую
    var TrailerMute = {
        armed: 0,
        frame: null,
        btn: null,

        play: function (key, title) {
            if (!key) return;
            // На компьютере браузер пускает ролик со звуком сразу после нажатия — старт без звука
            // и кнопка «Включить звук» (нужные только iPhone) не используются
            Lampa.Player.play({ title: title || '', url: 'https://www.youtube.com/watch?v=' + key, youtube: true, id: key });
        },

        sameOrigin: function (url) {
            try { return new URL(url, location.href).origin === location.origin; } catch (e) { return false; }
        },

        // Lampa задаёт адрес моста одной строкой с mute=0 — подменяем на mute=1 только для
        // трейлера, запущенного нашей кнопкой (и только если мост на нашем сервере)
        hook: function (el, url) {
            if (!this.armed || Date.now() - this.armed > 10000) return url;
            if (typeof url !== 'string' || url.indexOf('youtube.html') < 0 || url.indexOf('bridgeId=') < 0) return url;
            if (!this.sameOrigin(url)) { this.armed = 0; return url; }
            this.armed = 0;
            this.frame = el;
            var self = this;
            setTimeout(function () { self.button(); }, 0);
            return url.replace(/([?&])mute=0/, '$1mute=1');
        },

        bridge: function () {
            try { return this.frame && this.frame.contentWindow && this.frame.contentWindow.player; } catch (e) { return null; }
        },

        button: function () {
            var self = this;
            this.drop();
            var btn = $('<div class="mobui-yt-sound">' + icon('volume-x') + '<span></span></div>');
            btn.find('span').text(t('tr_sound'));
            onTap(btn, function () {
                var p = self.bridge();
                try { if (p) { p.unMute(); p.setVolume(100); p.playVideo(); } } catch (e) { }
                self.drop();
            });
            $('body').append(btn);
            this.btn = btn;
        },

        drop: function () {
            if (this.btn) { this.btn.remove(); this.btn = null; }
        },

        init: function () {
            var self = this;
            try {
                var d = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src');
                if (d && d.set && !HTMLIFrameElement.prototype.mobuiTr) {
                    Object.defineProperty(HTMLIFrameElement.prototype, 'src', {
                        configurable: true,
                        enumerable: d.enumerable,
                        get: d.get,
                        set: function (v) { d.set.call(this, self.armed ? self.hook(this, v) : v); }
                    });
                    HTMLIFrameElement.prototype.mobuiTr = true;
                }
            } catch (e) { }
            try {
                Lampa.Player.listener.follow('destroy', function () { self.drop(); self.frame = null; self.armed = 0; });
            } catch (e) { }
        }
    };

    // Трейлеры фильма: список роликов TMDB в порядке предпочтения и проверка, что ролик
    // можно показать вне YouTube (владелец мог запретить встраивание — ошибка 150/101)
    var Trailers = {
        lists: {},
        found: {},

        lang: function () {
            var v = Lampa.Storage.get('mobui_trailer_lang', 'auto');
            if (v === 'auto' || !v) v = Lampa.Storage.get('language', 'ru') || 'ru';
            return v;
        },

        // Ключи роликов YouTube: сначала на языке трейлеров, потом английские; трейлер > тизер; официальные выше
        list: function (m, cb) {
            var id = (isSeries(m) ? 'tv' : 'movie') + m.id, self = this;
            if (this.lists[id]) return cb(this.lists[id]);
            var lang = this.lang();
            // TMDB отдаёт ролики на языке запроса плюс перечисленные в include_video_language
            var url = (isSeries(m) ? 'tv/' : 'movie/') + m.id + '/videos?include_video_language=' + lang + ',en,null';
            var rank = function (v) {
                var r = 0;
                if (v.iso_639_1 === lang) r += 100;
                else if (v.iso_639_1 === 'en') r += 50;
                if (v.type === 'Trailer') r += 10;
                if (v.official) r += 5;
                return r;
            };
            var fail = function () { cb([]); };
            try {
                Lampa.Api.sources.tmdb.get(url, {}, function (json) {
                    var list = (json.results || []).filter(function (v) { return v.site === 'YouTube' && /trailer|teaser/i.test(v.type || ''); });
                    list.sort(function (a, b) { return rank(b) - rank(a); });
                    self.lists[id] = list.map(function (v) { return v.key; });
                    cb(self.lists[id]);
                }, fail);
            } catch (e) { fail(); }
        },

        // Первый ролик из списка, который можно встроить, и его длительность. YouTube без ключа
        // длительность не отдаёт — на полсекунды открываем невидимый плеер и спрашиваем его
        probe: function (keys, cb) {
            keys = (keys || []).slice();
            var k = keys.shift();
            if (!k) return cb(null, 0);
            if (this.found[k]) return cb(k, this.found[k]);
            var self = this, origin = encodeURIComponent(location.origin), fin = false;
            var f = $('<iframe referrerpolicy="strict-origin-when-cross-origin" frameborder="0" tabindex="-1" aria-hidden="true"></iframe>');
            f.css({ position: 'fixed', left: '-4000px', top: 0, width: '320px', height: '180px', opacity: 0, pointerEvents: 'none' });
            var end = function (ok, dur) {
                if (fin) return;
                fin = true;
                window.removeEventListener('message', onMsg);
                clearTimeout(timer);
                f.remove();
                if (ok) { self.found[k] = dur; cb(k, dur); }
                else self.probe(keys, cb);
            };
            var onMsg = function (e) {
                if (!f[0] || e.source !== f[0].contentWindow) return;
                var d;
                try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
                if (d && d.event === 'onError') return end(false);
                var dur = d && d.info && d.info.duration;
                if (dur > 0) end(true, dur);
            };
            // молчит 12 с — считаем, что ролик не годится, пробуем следующий
            var timer = setTimeout(function () { end(false); }, 12000);
            window.addEventListener('message', onMsg);
            f.on('load', function () {
                var ping = function () { try { f[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui-dur' }), '*'); } catch (e) { } };
                ping(); setTimeout(ping, 600); setTimeout(ping, 1800);
            });
            f.attr('src', 'https://www.youtube-nocookie.com/embed/' + k + '?mute=1&playsinline=1&controls=0&enablejsapi=1&origin=' + origin);
            $('body').append(f);
        },

        // «2:36»
        time: function (sec) {
            sec = Math.round(sec || 0);
            if (!sec) return '';
            var h = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
            return (h ? h + ':' + pad2(mm) : mm) + ':' + pad2(ss);
        },

        // Ещё не вышел: даты нет (и статус не «вышел») или она позже сегодняшней
        upcoming: function (m, d) {
            d = d || {};
            var date = isSeries(m) ? (d.first_air_date || m.first_air_date) : (d.release_date || m.release_date);
            if (!date) return !!(d.status && d.status !== 'Released' && d.status !== 'Returning Series' && d.status !== 'Ended' && d.status !== 'Canceled');
            var t = new Date(date + 'T00:00:00').getTime();
            return !isNaN(t) && t > Date.now();
        }
    };

    /* ------------------------------------------------------------------ */
    /* Онлайн (страница Lampac): структура из макетов, стили — наши        */
    /* ------------------------------------------------------------------ */

    // Страница онлайна остаётся родной страницей Lampac: источники, озвучки, сезоны,
    // запуск серий — всё его. Мы только перестраиваем вид: сверху обложка (кадр +
    // логотип или трейлер), название, рейтинги, описание, ряд выбора источника,
    // сортировки и вида, выбор сезона и озвучки, а серии — сеткой или списком.

    // Настоящее качество файла. Подписи источников врут («Filmix - 2160p» — это лучшее у источника,
    // а не у файла), поэтому при запуске узнаём сами: по списку качеств ссылки, а если его нет —
    // по размеру кадра в плеере. Запоминаем и показываем на бейдже в следующий раз
    var RealQ = {
        KEY: 'mobui_realq',
        RANK: { SD: 1, HD: 2, FHD: 3, '4K': 4 },
        pending: null,
        last: null,
        timer: 0,

        all: function () {
            var o = null;
            try { o = Lampa.Storage.get(this.KEY, '{}'); } catch (e) { }
            return o && typeof o === 'object' ? o : {};
        },

        get: function (k) { return k ? this.all()[k] || '' : ''; },

        put: function (k, q) {
            if (!k || !q) return;
            var o = this.all();
            if (o[k] === q) return;
            delete o[k];
            o[k] = q;
            var keys = Object.keys(o);
            if (keys.length > 400) keys.slice(0, 100).forEach(function (x) { delete o[x]; });
            try { Lampa.Storage.set(this.KEY, o); } catch (e) { }
            try { var a = Lampa.Activity.active(); if (a && a.mobuiOnline) Online.sync(a); } catch (e) { }
        },

        // 3840×1600 у широкоэкранного фильма — тоже 4K: смотрим и на ширину, и на высоту
        dim: function (w, h) {
            if (!w || !h) return '';
            if (w >= 3200 || h >= 1800) return '4K';
            if (w >= 1800 || h >= 1000) return 'FHD';
            if (w >= 1200 || h >= 700) return 'HD';
            return 'SD';
        },

        // Список качеств у ссылки («2160p», «1080p» …) — берём наибольшее
        fromMap: function (map) {
            if (!map || typeof map !== 'object') return '';
            var best = 0;
            Object.keys(map).forEach(function (k) { var n = parseInt(k, 10) || (/4k/i.test(k) ? 2160 : 0); if (n > best) best = n; });
            return Object.keys(map).length > 1 && best ? (best >= 2160 ? '4K' : best >= 1080 ? 'FHD' : best >= 720 ? 'HD' : 'SD') : '';
        },

        // Нажатие на файл и запуск плеера бывают в любом порядке — сводим их, если рядом по времени
        tap: function (k) {
            this.pending = { k: k, t: Date.now() };
            if (this.last && Date.now() - this.last.t < 1500) this.bind(k, this.last.data);
        },

        play: function (data) {
            if (!data || typeof data !== 'object' || data.youtube || /youtube\.com|youtu\.be/.test(String(data.url || ''))) return;
            this.last = { data: data, t: Date.now() };
            if (this.pending && Date.now() - this.pending.t < 60000) this.bind(this.pending.k, data);
        },

        bind: function (k, data) {
            var self = this;
            this.pending = null;
            this.last = null;
            var q = this.fromMap(data.quality);
            if (q) return this.put(k, q);
            // Ссылки без списка качеств — меряем кадр, пока плеер открыт (до минуты, лучшее из увиденного)
            clearInterval(this.timer);
            var best = '', n = 0;
            this.timer = setInterval(function () {
                n++;
                var v = null;
                try { v = Lampa.PlayerVideo.video(); } catch (e) { }
                var d = v ? self.dim(v.videoWidth, v.videoHeight) : '';
                if (d && (!best || self.RANK[d] > self.RANK[best])) { best = d; self.put(k, d); }
                var open = true;
                try { open = Lampa.Player.opened(); } catch (e) { }
                if (n >= 30 || !open) clearInterval(self.timer);
            }, 2000);
        },

        init: function () {
            var self = this;
            var P = Lampa.Player;
            if (!P || P.mobuiRealQ || typeof P.play !== 'function') return;
            P.mobuiRealQ = true;
            var play = P.play;
            P.play = function (data) {
                try { self.play(data); } catch (e) { }
                return play.apply(this, arguments);
            };
            $(document).on('hover:enter', '.online-prestige', function () {
                var k = $(this).data('mobuiQKey');
                if (k) self.tap(k);
            });
        }
    };

    var Online = {
        init: function () {
            var self = this;
            try { RealQ.init(); } catch (e) { }

            // Фильтр Lampac нужен, чтобы открывать его меню из своих кнопок
            try {
                var Orig = Lampa.Filter;
                if (Orig && !Orig.mobui) {
                    var Wrapped = function (object) {
                        var f = new Orig(object);
                        if (object) object.mobuiFilter = f;
                        return f;
                    };
                    Wrapped.prototype = Orig.prototype;
                    Wrapped.mobui = true;
                    Lampa.Filter = Wrapped;
                }
            } catch (e) { }

            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                // UAFresh — та же наша страница: его данные и плеер, наш вид
                var uaf = e.component === 'uakino_online' && !!e.object;
                var on = (isOnlineComponent(e.component) && e.object && !self.nova()) || uaf;
                document.body.classList.toggle('mobui-onl', !!on);
                document.body.classList.toggle('mobui-uaf', !!uaf);
                syncHead(); setTimeout(syncHead, 0);
                if (uaf) e.object.mobuiUaf = true;
                var mv = on ? (e.object.movie || {}) : null;
                // «Вы интересовались»: запоминаем открытую страницу онлайна
                if (on && mv && mv.id && !e.object.mobuiOpened) { e.object.mobuiOpened = true; try { Continue.open(mv, true); } catch (err) { } }
                Header.setSub(on ? (mv.name || mv.title || mv.original_name || mv.original_title || '') : '');
                if (on) self.attach(e.object);
            });
        },

        attach: function (object) {
            var self = this;
            var root = $(object.activity && object.activity.render ? object.activity.render() : []);
            if (!root.length) return;
            if (object.mobuiOnline) {
                // Lampac при смене источника пересоздаёт страницу: объект новый (копия старого),
                // а наше состояние переезжает вместе с ним
                var old = object.mobuiOnline;
                Object.defineProperty(old, 'obj', { value: object, writable: true, configurable: true, enumerable: false });
                if (old.bg) Bg.set(old.bg);
                if (old.root[0] !== root[0]) {
                    old.root = root;
                    // новая страница собирается заново — снова скелетон, пока не успокоится
                    old.wait = true;
                    old.lastMut = Date.now();
                    old.waitUntil = Date.now() + 4000;
                    old.holdTop = 0;
                    old.topUntil = Date.now() + 6000;
                    setTimeout(function () { self.sync(object); }, 4100);
                    this.observe(object);
                }
                return this.sync(object);
            }

            var st = object.mobuiOnline = {
                root: root,
                movie: object.movie || {},
                uaf: !!object.mobuiUaf,
                view: Lampa.Storage.get('mobui_online_view', 'grid'),
                reversed: false,
                desc: {},
                epi: {},
                details: null
            };
            // неперечисляемое: Lampa сохраняет объект страницы в JSON, а это ссылка на него же
            Object.defineProperty(st, 'obj', { value: object, writable: true, configurable: true, enumerable: false });

            st.head = this.header(object);

            // Пока данные не собрались — скелетон, потом всё проявляется разом
            st.wait = true;
            st.waitUntil = Date.now() + 5000;
            // Lampac фокусирует последний просмотренный вариант, и Lampa прокручивает к нему —
            // на телефоне страница открывалась не сверху. Пока человек сам не тронул экран, держим верх
            st.holdTop = 0;
            st.topUntil = Infinity;
            setTimeout(function () { self.sync(object); }, 5100);

            this.observe(object);

            this.details(object);
            this.sync(object);
        },

        observe: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            if (st.watch) st.watch.disconnect();
            var timer;
            st.watch = new MutationObserver(function (records) {
                // свои же правки (шапка, подписи серий) не считаем
                var foreign = false;
                for (var i = 0; i < records.length && !foreign; i++) {
                    var n = records[i].target;
                    if (n.nodeType !== 1) n = n.parentNode;
                    if (records[i].type === 'attributes' && !(n && n.closest && n.closest('.time-line, .uakino-online__thumb'))) continue;
                    if (!n || !n.closest || !n.closest('.mobui-online, .mobui-ep__info, .mobui-ep__tags, .mobui-related')) foreign = true;
                }
                if (!foreign) return;
                st.lastMut = Date.now();
                clearTimeout(timer);
                timer = setTimeout(function () { self.sync(object); }, 60);
            });
            st.watch.observe(st.root[0], { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
        },

        // ---------- данные ----------

        details: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            if (!m.id) return;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id + '?append_to_response=' + (tv ? 'content_ratings,aggregate_credits' : 'release_dates,credits') + ',external_ids,recommendations';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    st.details = json || {};
                    self.sync(object);
                    self.fillInfo(object);
                    self.fillPeople(object);
                    self.rates(object);
                    st.relReady = true;
                    self.laterRelated(object);
                }, function () { st.details = st.details || {}; self.sync(object); });
            } catch (e) { st.details = {}; }

            Art.get(m, function (art) {
                st.art = art;
                self.fillCover(object);
            });

            // Ещё не вышел — вместо «Смотреть» кнопка трейлера, ролик нужен в любом виде обложки
            if (coverMode() === 'trailer' || this.upcoming(m)) this.trailer(object);
        },

        // Фильм (или сериал) ещё не вышел: даты нет или она позже сегодняшней
        upcoming: function (m, d) { return Trailers.upcoming(m, d); },

        // Кнопка «Смотреть трейлер • 2:36»: первый ролик, который можно встроить, и его длительность
        trailerTime: function (object) {
            var st = object.mobuiOnline, self = this;
            if (!st.trailerKey || st.trailerAsked) return;
            st.trailerAsked = true;
            var from = (st.trailerList || []).slice(Math.max(0, (st.trailerList || []).indexOf(st.trailerKey)));
            Trailers.probe(from.length ? from : [st.trailerKey], function (key, dur) {
                st.trailerKey = key;
                st.trailerDur = dur || 0;
                self.sync(object);
            });
        },

        autoFold: function (st, folders, srcName) {
            var m = st.movie || {};
            // внутри того же источника вернулись к списку — человек выбирает сам, не мешаем
            var src = srcName + '|' + folders.length + '|' + folders.first().text().replace(/\s+/g, ' ').slice(0, 40);
            st.autoFolded = st.autoFolded || {};
            if (st.autoFolded[src]) return;
            st.autoFolded[src] = true;
            var norm = function (v) { return String(v || '').toLowerCase().replace(/ё/g, 'е').replace(/[^0-9a-zа-яіїєґ]+/gi, ' ').trim(); };
            var names = [m.name, m.title, m.original_name, m.original_title].map(norm).filter(Boolean);
            var year = String((isSeries(m) ? m.first_air_date : m.release_date) || '').slice(0, 4);
            if (!names.length || !year) return;
            // «Красота 2026» и «Красота / The Beauty 2026» — оба подходят по году и русскому названию,
            // но у второго другое оригинальное. Сначала ищем, где совпадают все названия
            var strong = [];
            folders.each(function () {
                var fe = $(this);
                var parts = fe.find('.online-prestige__title').text().split(' / ').map(norm).filter(Boolean);
                var y = (fe.find('.online-prestige__info').text().match(/\b(19|20)\d\d\b/) || [''])[0];
                if (y !== year || !parts.length) return;
                var hit = parts.map(function (p) { return names.indexOf(p) >= 0; });
                if (hit.every(Boolean)) strong.push(fe);
            });
            // Только полное совпадение: «Красота / The Beauty» с другим оригинальным названием —
            // другой сериал, его серии не открываем, даже если он единственный похожий
            var pick = strong.length === 1 ? strong[0] : null;
            if (pick) setTimeout(function () { pick.trigger('hover:enter'); }, 0);
        },

        // Следующий трейлер из списка (предыдущий нельзя встраивать). Нет — трейлера нет
        nextTrailer: function (st) {
            var list = st.trailerList || [];
            var i = list.indexOf(st.trailerKey);
            st.trailerKey = list[i + 1] || null;
            st.trailerDur = 0;
            st.trailerPlayDur = 0;
            return st.trailerKey;
        },

        // «Похожие» после списка: рекомендации TMDB, если их нет — similar. Карточки как на главной
        // «Похожие» — внизу страницы: грузим, когда страница уже показана, чтобы ~20 запросов
        // Trakt/TMDB не соревновались с серыми и самим онлайном за сеть
        laterRelated: function (object) {
            var st = object.mobuiOnline, self = this;
            if (!st || st.wait !== false || !st.relReady || st.relAsked) return;
            st.relAsked = true;
            setTimeout(function () { self.related(object); }, 500);
        },

        related: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id;
            var draw = function (list, path) {
                st.relFull = (list || []).slice();
                list = (list || []).filter(function (it) { return it && it.id && it.poster_path; }).slice(0, 20);
                if (!list.length) return;
                var rel = $(
                    '<div class="items-line mobui-related">' +
                        '<div class="items-line__head"><div class="items-line__title"></div><div class="items-line__more selector"></div></div>' +
                        '<div class="items-line__body"><div class="scroll scroll--horizontal"><div class="scroll__content"><div class="scroll__body"></div></div></div></div>' +
                    '</div>'
                );
                var relTitle = t(tv ? 'o_related_tv' : 'o_related');
                rel.find('.items-line__title').text(relTitle);
                rel.find('.items-line__more').text(t('more'));
                // «Ещё»: подборка Trakt, за ней рекомендации и похожие из TMDB, без повторов
                onTap(rel.find('.items-line__more'), function () {
                    self.relatedAll(object, st.relFull, function (all) {
                        var key = 'k' + m.id + (tv ? 'tv' : 'mv');
                        RelSource.store[key] = all;
                        Lampa.Activity.push({ url: key, title: relTitle, component: 'category_full', source: RelSource.name, page: 1 });
                    });
                });
                var row = rel.find('.scroll__body');
                list.forEach(function (it) {
                    var isTv = !!(it.name || it.first_air_date) && !it.title;
                    if (isTv && !it.original_name) it.original_name = it.name;
                    var card = document.createElement('div');
                    card.className = 'card selector ' + (isTv ? 'card--tv' : 'card--movie');
                    card.innerHTML = '<div class="card__view"><img class="card__img" loading="lazy" alt=""></div><div class="card__title"></div>';
                    card.querySelector('img').src = tmdbImg(it.poster_path, 'w342');
                    card.querySelector('img').onload = function () { card.classList.add('card--loaded'); };
                    card.querySelector('.card__title').textContent = it.title || it.name || '';
                    card.card_data = it;
                    onTap($(card), function () {
                        Lampa.Activity.push({ url: '', component: 'full', id: it.id, method: isTv ? 'tv' : 'movie', card: it, source: 'tmdb' });
                    });
                    row[0].appendChild(card);
                });
                st.rel = rel;
                self.sync(object);
            };
            var rec = (st.details && st.details.recommendations && st.details.recommendations.results) || [];
            var tmdbSimilar = function () {
                try {
                    Lampa.Api.sources.tmdb.get(method + '/similar', {}, function (json) {
                        var sim = (json && json.results) || [];
                        draw(sim.length > rec.length ? sim : rec, method + (sim.length > rec.length ? '/similar' : '/recommendations'));
                    }, function () { draw(rec, method + '/recommendations'); });
                } catch (e) { draw(rec, method + '/recommendations'); }
            };
            var fallback = function () {
                if (rec.length >= 4) return draw(rec, method + '/recommendations');
                tmdbSimilar();
            };
            // Сначала Trakt: подборки у него точнее. Карточки — из TMDB по tmdb id (язык, постер, жанры)
            var kind = tv ? 'shows' : 'movies';
            var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': Ratings.TRAKT };
            var traktRelated = function (id) {
                $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/related?limit=24', headers: hdr, dataType: 'json', timeout: 10000 })
                    .done(function (list) {
                        var ids = (list || []).map(function (x) { return x && x.ids && x.ids.tmdb; }).filter(Boolean);
                        if (ids.length < 4) return fallback();
                        var got = {}, left = ids.length;
                        ids.forEach(function (tid) {
                            var one = function () { if (--left === 0) {
                                var items = ids.map(function (k) { return got[k]; }).filter(Boolean);
                                if (items.length < 4) fallback(); else draw(items, '');
                            } };
                            try {
                                Lampa.Api.sources.tmdb.get((tv ? 'tv/' : 'movie/') + tid, {}, function (j) { if (j && j.id) got[tid] = j; one(); }, one);
                            } catch (e) { one(); }
                        });
                    })
                    .fail(fallback);
            };
            var imdb = st.details && st.details.external_ids && st.details.external_ids.imdb_id;
            if (imdb) return traktRelated(imdb);
            $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + m.id + '?type=' + (tv ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                .done(function (r) {
                    var it = r && r[0] && r[0][tv ? 'show' : 'movie'];
                    if (it && it.ids && it.ids.slug) traktRelated(it.ids.slug); else fallback();
                })
                .fail(fallback);
            return;
        },

        // Полный список для «Ещё»: что было в ряду + рекомендации и похожие TMDB
        relatedAll: function (object, first, done) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var method = (tv ? 'tv/' : 'movie/') + st.movie.id;
            var seen = {}, all = [];
            var add = function (arr) {
                (arr || []).forEach(function (it) {
                    if (!it || !it.id || !it.poster_path || seen[it.id] || it.id === st.movie.id) return;
                    seen[it.id] = 1;
                    it.source = 'tmdb';
                    all.push(it);
                });
            };
            add(first);
            add(st.details && st.details.recommendations && st.details.recommendations.results);
            if (st.relSimilar) { add(st.relSimilar); return done(all); }
            var fin = function (json) { st.relSimilar = (json && json.results) || []; add(st.relSimilar); done(all); };
            try { Lampa.Api.sources.tmdb.get(method + '/similar', {}, fin, function () { fin(null); }); } catch (e) { fin(null); }
        },

        // Язык трейлера из настроек: «как в интерфейсе» или конкретный; запасной — английский
        trailer: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            Trailers.list(m, function (keys) {
                st.trailerList = keys;
                if (keys[0]) {
                    st.trailerKey = keys[0];
                    if (coverMode() === 'trailer') { st.trailer = keys[0]; self.fillCover(object); }
                    else if (self.upcoming(m, st.details)) self.trailerTime(object);
                }
                st.trailerDone = true;
                self.sync(object);
            });
        },

        // ---------- шапка ----------

        header: function (object) {
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);

            var head = $(
                '<div class="mobui-online">' +
                    '<div class="mobui-online__cover">' +
                        '<div class="mobui-online__poster">' +
                            '<img class="mobui-online__img" alt="">' +
                            '<img class="mobui-online__logo" alt="">' +
                            '<div class="mobui-online__badges"></div>' +

                            '<div class="mobui-online__bottom">' +
                                '<div class="mobui-btn mobui-btn--white mobui-online__watch">' + icon('play') + '<span></span></div>' +
                                '<div class="mobui-online__progress"></div>' +
                                '<div class="mobui-online__favs"><div class="mobui-online__fav selector">' + icon('bookmark-16') + '</div></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mobui-online__title"></div>' +
                    '<div class="mobui-online__meta mobui-meta"></div>' +
                    '<div class="mobui-online__rates"></div>' +
                    '<div class="mobui-online__descr"></div>' +
                    '<div class="mobui-online__facts"></div>' +
                    '<div class="mobui-online__crew"></div>' +
                    '<div class="mobui-online__people"></div>' +
                    '<div class="mobui-online__more selector"><span>' + esc(t('o_details')) + '</span><span class="mobui-chevron">' + icon('chevron-right') + '</span></div>' +
                    '<div class="mobui-online__sep"></div>' +
                    // Источник — отдельной строкой на всю ширину (в украинском интерфейсе в ряд не влезал)
                    '<div class="mobui-online__pick mobui-online__source selector"><div><small>' + esc(t('o_source')) + '</small><span class="mobui-online__srcline"><span class="mobui-online__q"></span><span class="mobui-online__name"></span></span></div>' + icon('s-chevron') + '</div>' +
                    '<div class="mobui-online__row mobui-online__row--pick">' +
                        '<div class="mobui-online__pick mobui-online__season selector"><div><small></small><b></b></div>' + icon('s-chevron') + '</div>' +
                        '<div class="mobui-online__pick mobui-online__voice selector"><div><small>' + esc(t('o_voice')) + '</small><b></b></div>' + icon('s-chevron') + '</div>' +
                    '</div>' +
                    '<div class="mobui-online__sep mobui-online__sep--tools"></div>' +
                    '<div class="mobui-online__row mobui-online__row--tools">' +
                        '<div class="mobui-online__ctl mobui-online__sort selector">' + icon('o-sort') + '<span>' + esc(t('o_reversed')) + '</span></div>' +
                        '<div class="mobui-online__ctl mobui-online__view selector"><i></i><span></span></div>' +
                    '</div>' +
                    '<div class="mobui-online__ranges"></div>' +
                '</div>'
            );

            // Explorer Lampa дописывает в карточку заглушки («Фильм не найден»), поэтому
            // у сериала берём name, а настоящее название уточняем из TMDB
            head.find('.mobui-online__title').text(tv ? (m.name || m.original_name || '') : (m.mobuiTitle || m.title || m.original_title || ''));
            head.find('.mobui-online__descr').text(m.overview || '');
            head.toggleClass('mobui-online--tv', tv);

            // «Полный кавер»: постер без текста на всю ширину, под шапкой; закладка — справа вверху
            if (coverMode() === 'full') {
                head.addClass('mobui-online--full');
                head.find('.mobui-online__poster').append(head.find('.mobui-online__favs'));
                this.dockFull(object, head);
            }

            var self = this;
            var fav = function () { try { return !!Lampa.Favorite.check(m).book; } catch (e) { return false; } };
            head.find('.mobui-online__fav').toggleClass('on', fav());
            onTap(head.find('.mobui-online__fav'), function () {
                try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                head.find('.mobui-online__fav').toggleClass('on', fav());
                Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
            });
            onTap(head.find('.mobui-online__more'), function () {
                head.toggleClass('mobui-online--open');
                head.find('.mobui-online__more > span').first().text(t(head.hasClass('mobui-online--open') ? 'less' : 'o_details'));
            });
            onTap(head.find('.mobui-online__source'), function () { self.sources(object); });
            onTap(head.find('.mobui-online__season'), function () { if (!head.hasClass('mobui-online--flat')) self.pick(object, 'season'); });
            onTap(head.find('.mobui-online__voice'), function () { self.pick(object, 'voice'); });
            onTap(head.find('.mobui-online__sort'), function () {
                st.reversed = !st.reversed;
                self.sync(object);
            });
            onTap(head.find('.mobui-online__view'), function () {
                st.view = st.view === 'grid' ? 'list' : 'grid';
                Lampa.Storage.set('mobui_online_view', st.view);
                self.sync(object);
            });
            onTap(head.find('.mobui-online__watch'), function () {
                // ещё не вышел — трейлер в плеере Lampa, но со стартом без звука (иначе iPhone ждёт Play)
                if (st.soon && st.trailerKey) {
                    TrailerMute.play(st.trailerKey, st.movie.title || st.movie.name || '');
                    return;
                }
                if (st.next) st.next.trigger('hover:enter');
            });

            return head;
        },

        // Верх постера — у верхнего края шапки (шапка стеклянная, постер просвечивает)
        dockFull: function (object, head) {
            var st = object.mobuiOnline;
            var dock = function () {
                if (document.body.classList.contains('mobui-player-open')) return;
                var hd = document.querySelector('.mobui-head');
                var cover = head.find('.mobui-online__cover')[0];
                if (!hd || !cover || !cover.offsetParent) return;
                cover.style.marginTop = '0px';
                var sc = scrollerOf(head[0]);
                var list = head.closest('.scroll__body')[0];
                var moved = 0;
                try { moved = list ? new DOMMatrix(getComputedStyle(list).transform).m42 : 0; } catch (e) { }
                var top = cover.getBoundingClientRect().top + (sc ? sc.scrollTop : 0) - moved;
                var hr = hd.getBoundingClientRect();
                var gap = top - hr.top;
                cover.style.marginTop = gap > 0 ? -gap + 'px' : '0px';
                cover.style.setProperty('--mu-full-head', Math.round(hr.height) + 'px');
                // скелетон обложки — ровно там же, где будет постер
                if (st.skel) st.skel.find('.mobui-skel__cover').css('margin-top', cover.getBoundingClientRect().top - st.skel[0].getBoundingClientRect().top + 'px');
            };
            st.dock = dock;
            [0, 300, 1000, 2500].forEach(function (ms) { setTimeout(dock, ms); });
            window.addEventListener('resize', dock);

            // Область прокрутки этой страницы начинается от верха шапки (а не под ней):
            // постер в списке заходит под стеклянную шапку и прокручивается вместе со страницей
            var act = head.closest('.activity');
            var mark = function () {
                if (!act.length) act = head.closest('.activity');
                if (act.length && !act.hasClass('mobui-act-full')) {
                    act.addClass('mobui-act-full');
                    try { Lampa.Layer.update(); } catch (e) { }
                    dock();
                }
            };
            var timer;
            var head2 = function () {
                if (!document.body.contains(head[0])) { clearInterval(timer); window.removeEventListener('resize', dock); syncHead(); return; }
                mark();
                syncHead();
            };
            timer = setInterval(head2, 250);
            setTimeout(head2, 0);
        },

        fillCover: function (object) {
            var st = object.mobuiOnline;
            var head = st.head;
            var art = st.art || {};
            var m = st.movie;

            if (st.trailer) {
                if (!head.hasClass('mobui-online--trailer')) {
                    head.addClass('mobui-online--trailer');
                    // Трейлер стартует сам, без звука (иначе iOS не даст автозапуск) и без
                    // интерфейса YouTube: плеер выше блока, его верх и низ с надписями обрезаны.
                    // Кадр-обложка лежит сверху, пока видео реально не пошло
                    var key = st.trailer;
                    var origin = encodeURIComponent(location.origin);
                    var box = $('<div class="mobui-online__trailer">' +
                        '<div class="mobui-online__yt"></div>' +
                        '<img class="mobui-online__poster-img" alt="">' +
                        '<div class="mobui-tr__ui">' +
                            '<div class="mobui-tr__bar">' +
                                '<div class="mobui-tr__btn mobui-tr__toggle"><i class="mobui-tr__i-play">' + icon('play') + '</i><i class="mobui-tr__i-pause">' + icon('pause') + '</i></div>' +
                                '<div class="mobui-tr__time"></div>' +
                                '<div class="mobui-tr__btn mobui-tr__sound">' + icon('volume-x') + icon('volume-2') + '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="mobui-tr__line"><div></div></div>' +
                    '</div>');
                    var thumb = box.find('img');
                    thumb.on('load', function () {
                        // у некоторых роликов нет maxres — YouTube отдаёт заглушку 120×90
                        if (this.naturalWidth < 200 && /maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg';
                    }).on('error', function () { if (/maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg'; });
                    thumb.attr('src', 'https://i.ytimg.com/vi/' + key + '/maxresdefault.jpg');

                    // Плеер ровно по блоку 16:9. В Lampa стоит <meta name="referrer" content="never">,
                    // а без referrer YouTube отвечает ошибкой 153 — referrerpolicy на самом iframe
                    var frame = $('<iframe referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" frameborder="0"></iframe>');
                    // nocookie: без рекламы перед роликом (обычный youtube.com её крутит — под обложкой это выглядело как долгая загрузка)
                    frame.attr('src', 'https://www.youtube-nocookie.com/embed/' + key + '?autoplay=1&mute=1&playsinline=1&controls=0&disablekb=1&fs=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1&origin=' + origin + '&widget_referrer=' + origin);
                    box.find('.mobui-online__yt').append(frame);
                    head.find('.mobui-online__cover').prepend(box);
                    // верх трейлера — вплотную к низу шапки, сколько бы ни было отступа у списка
                    var dock = function () {
                        // Пока открыт плеер (и экран мог быть повёрнут), страница скрыта — замеры неверные
                        if (document.body.classList.contains('mobui-player-open')) return;
                        var hd = document.querySelector('.mobui-head');
                        var cover = head.find('.mobui-online__cover')[0];
                        if (!hd || !cover || !cover.offsetParent) return;
                        // положение считаем «как при прокрутке в самом верху», чтобы отскок
                        // или прокрученный список не сбрасывали отступ
                        cover.style.marginTop = '0px';
                        var sc = scrollerOf(head[0]);
                        var list = head.closest('.scroll__body')[0];
                        var moved = 0;
                        try { moved = list ? new DOMMatrix(getComputedStyle(list).transform).m42 : 0; } catch (e) { }
                        var top = cover.getBoundingClientRect().top + (sc ? sc.scrollTop : 0) - moved;
                        var gap = top - hd.getBoundingClientRect().bottom;
                        cover.style.marginTop = gap > 0 ? -gap + 'px' : '0px';
                    };
                    st.dock = dock;
                    [0, 300, 1000, 2500].forEach(function (ms) { setTimeout(dock, ms); });
                    window.addEventListener('resize', dock);

                    var send = function (func, args) {
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) { }
                    };
                    var reloadAt = null, restoreSound = false;
                    // Надписи YouTube (название, «звук выключен», логотип) крепятся к краям плеера,
                    // а плеер намного выше блока (как в Lampa) — они за краями, прятать под обложкой
                    // нечего. Кадр-обложка держится только до первого кадра видео
                    var muted = true, started = false, playing = false, acted = 0, hideTimer, resume = null, now = 0, cover = null, COVER = 0;
                    // обложка поверх ролика, пока он не дойдёт до until (секунды ролика)
                    var hide = function (from, until) { cover = { until: until || COVER, t: Date.now() }; box.addClass('resuming'); };
                    // Старт и повтор: обложка сходит через долю секунды после первого кадра (без чёрной вспышки)
                    var slow = function () {
                        cover = { slow: true, wall: Date.now() + 250, t: Date.now() };
                        box.addClass('resuming');
                    };
                    // продолжить с точки паузы
                    var resumeAt = function (at) {
                        var back = Math.max(0, at - COVER);
                        hide(back, Math.max(COVER, at));
                        resume = { at: back, t0: Date.now(), wantSound: !muted || restoreSound, tries: 0 };
                        restoreSound = false;
                        send('seekTo', [back, true]); send('playVideo');
                        watch();
                    };

                    // Слой управления: показывается по тапу, сам прячется через 2,5 с, пока видео идёт;
                    // на паузе остаётся
                    var ui = function (on) {
                        clearTimeout(hideTimer);
                        box.toggleClass('ui', !!on);
                        if (on && playing) hideTimer = setTimeout(function () { box.removeClass('ui'); }, 3000);
                    };
                    var clock = function (sec) {
                        sec = Math.max(0, Math.floor(sec || 0));
                        var h = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
                        return (h ? h + ':' + pad2(mm) : mm) + ':' + pad2(ss);
                    };
                    var dur = 0;
                    var setPlaying = function (v) {
                        playing = v;
                        box.toggleClass('paused', !v);
                        if (!v) ui(true);
                    };

                    var onMsg = function (e) {
                        if (!/youtube/.test(e.origin || '')) return;
                        // только свой плеер: у страниц онлайна в истории свои трейлеры
                        if (!frame[0] || e.source !== frame[0].contentWindow) return;
                        var d;
                        try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
                        // Ролик нельзя встраивать (ошибка 150/101: так решил владелец) — следующий
                        // трейлер из списка; кончились — обычная обложка вместо трейлера
                        if (d && d.event === 'onError') {
                            var nk = Online.nextTrailer(st);
                            started = false; playing = false; cover = null; resume = null;
                            box.removeClass('playing resuming idle paused ui');
                            if (nk) {
                                st.trailer = nk;
                                key = nk;
                                thumb.attr('src', 'https://i.ytimg.com/vi/' + nk + '/maxresdefault.jpg');
                                // новый плеер, а не loadVideoById: после ошибки YouTube перестаёт слать события
                                frame.attr('src', String(frame.attr('src')).replace(/\/embed\/[^?]+/, '/embed/' + nk));
                            } else {
                                st.trailer = null;
                                clearInterval(vis);
                                window.removeEventListener('message', onMsg);
                                head.find('.mobui-online__bottom').prepend(head.find('.mobui-online__watch'));
                                head.find('.mobui-online__actions').remove();
                                box.remove();
                                head.removeClass('mobui-online--trailer');
                                Online.fillCover(object);
                                Online.sync(object);
                            }
                            return;
                        }
                        var info = d && d.info;
                        if (!info) return;
                        var st0 = info.playerState;
                        if (info.duration) { if (!st.trailerPlayDur) { st.trailerPlayDur = info.duration; if (st.soon) Online.sync(object); } dur = info.duration; }
                        // пока ролик идёт под обложкой, для человека это загрузка — шкала стоит
                        // на точке, с которой он увидит видео
                        if (typeof info.currentTime === 'number' && dur) {
                            // первые COVER секунд ролика всегда под обложкой — человек их не видит,
                            // поэтому шкала начинается с момента, когда появилась картинка
                            var shown = reloadAt != null ? reloadAt : cover ? (cover.slow ? 0 : cover.until) : info.currentTime;
                            if (!started && !cover) shown = 0;
                            var vis = Math.max(0, shown), vdur = Math.max(1, dur);
                            box.find('.mobui-tr__time').text(clock(vis) + ' / ' + clock(vdur));
                            box.find('.mobui-tr__line > div').css('width', Math.min(100, vis / vdur * 100) + '%');
                        }
                        // YouTube после старта, продолжения и любой перемотки ~5 с держит поверх ролика
                        // название, логотип и «Ещё видео» и сам их гасит. Всё это время ролик идёт
                        // под обложкой; обложка сходит, когда воспроизведение дошло до cover.until
                        if (typeof info.currentTime === 'number') now = info.currentTime;
                        if (!started && (st0 === 1 || (info.currentTime && info.currentTime > 0.2))) {
                            started = true;
                            playing = true;
                            box.removeClass('idle');
                            if (!cover) slow();
                        }
                        if (cover && cover.slow && Date.now() >= cover.wall) {
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (cover && !cover.slow && Date.now() - (cover.t || 0) > 400 && now >= cover.until && now < cover.until + 4) {
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (typeof st0 === 'number') {
                            if (st0 === 0) {
                                // конец ролика — сначала, так же под обложкой
                                send('seekTo', [0, true]); send('playVideo');
                                slow();
                            }
                            else if (reloadAt != null) { if (st0 === 1) send('pauseVideo'); }
                            else if (Date.now() - acted > 1200 && (st0 === 1 || st0 === 2)) setPlaying(st0 === 1);
                        }
                    };
                    window.addEventListener('message', onMsg);
                    // Обработчик — нативный: при смене источника Lampa пересоздаёт страницу, стирает jQuery-обработчики,
                    // а браузер при переносе шапки перезагружает iframe. Новый плеер начинает с нуля —
                    // продолжаем с того же места: если шёл — сразу, если стоял на паузе — по нажатию «плей»
                    var loads = 0;
                    frame[0].addEventListener('load', function () {
                        loads++;
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                        if (loads === 1 || !started) {
                            send('playVideo');
                            return;
                        }
                        var at = now;
                        restoreSound = restoreSound || !muted;
                        cover = null; resume = null;
                        if (playing && box.hasClass('playing')) { reloadAt = null; resumeAt(at); }
                        else { reloadAt = at; send('pauseVideo'); }
                    });

                    onTap(box.find('.mobui-tr__toggle'), function () {
                        acted = Date.now();
                        if (!started) { send('playVideo'); return; }
                        if (playing) { send('pauseVideo'); setPlaying(false); resume = null; }
                        else {
                            setPlaying(true);
                            ui(true);
                            if (box.hasClass('playing')) { var from = reloadAt != null ? reloadAt : now; reloadAt = null; resumeAt(from); }
                            else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    });
                    // iOS иногда не даёт продолжить ролик со звуком: он висит на загрузке под обложкой.
                    // Тогда запускаем без звука и включаем звук, когда пошло; не вышло — снова пауза
                    var watchTimer;
                    var watch = function () {
                        clearTimeout(watchTimer);
                        watchTimer = setTimeout(function () {
                            if (!resume) return;
                            if (now > resume.at + 0.3) { if (resume.wantSound && muted) send('unMute'); return watch(); }
                            resume.tries++;
                            if (resume.tries === 1) { send('mute'); send('playVideo'); return watch(); }
                            if (resume.tries === 2) { send('seekTo', [resume.at, true]); send('playVideo'); return watch(); }
                            resume = null; cover = null;
                            box.removeClass('resuming');
                            setPlaying(false);
                        }, 3000);
                    };
                    onTap(box.find('.mobui-tr__sound'), function () {
                        muted = !muted;
                        send(muted ? 'mute' : 'unMute');
                        box.toggleClass('sound', !muted);
                        ui(true);
                    });
                    onTap(box, function () {
                        if (!started) { acted = Date.now(); send('playVideo'); return; }
                        ui(!box.hasClass('ui'));
                    });

                    // Автозапуск не сработал (экономия энергии и т. п.) — показываем «play»
                    setTimeout(function () { if (!started) { box.addClass('idle paused ui'); } }, 2500);
                    // Страница ушла в историю (открыли карточку, сменили источник) — трейлер на паузу,
                    // вернулись — продолжаем под обложкой
                    var away = false, kicks = 0;
                    var vis = setInterval(function () {
                        if (!document.body.contains(box[0])) { clearInterval(vis); window.removeEventListener('message', onMsg); send('pauseVideo'); return; }
                        // Lampa не прячет страницы из истории, а кладёт новую поверх: смотрим на активную
                        var act = box.closest('.activity');
                        var shown = !!box[0].offsetParent && (!act.length || act.hasClass('activity--active'));
                        // автозапуск мог не пройти, пока страница была под скелетоном — повторяем
                        if (shown && !started && kicks < 6) {
                            kicks++;
                            try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                            send('playVideo');
                        }
                        if (!shown && playing && !away) { away = true; send('pauseVideo'); }
                        else if (shown && away) {
                            away = false;
                            if (box.hasClass('playing')) resumeAt(now); else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    }, 700);

                    var book = $('<div class="mobui-online__book selector">' + icon('bookmark-16') + '</div>');
                    head.find('.mobui-online__cover').append($('<div class="mobui-online__actions"></div>').append(head.find('.mobui-online__watch')).append(book));
                    var fav = function () { try { return Lampa.Favorite.check(m).book; } catch (e) { return false; } };
                    book.toggleClass('on', !!fav());
                    onTap(book, function () {
                        try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                        book.toggleClass('on', !!fav());
                        Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                    });
                }
                return;
            }

            var img = head.find('.mobui-online__img');
            var logo = head.find('.mobui-online__logo');
            var list = art.backdrops && art.backdrops.length ? art.backdrops : (m.backdrop_path ? [m.backdrop_path] : []);
            if (head.hasClass('mobui-online--full')) {
                // постер без текста (название и так ниже); нет такого — обычный постер.
                // Пока не знаем, есть ли он, картинку не ставим — чтобы потом не подменять
                if (!st.art) return;
                if (art.poster === undefined) {
                    var self = this;
                    if (!st.posterAsked) { st.posterAsked = true; Art.poster(m, function () { self.fillCover(object); }); }
                    return;
                }
                list = art.poster ? [art.poster] : (m.poster_path ? [m.poster_path] : list);
            }
            if (list.length && !img.attr('src')) {
                img.on('load', function () { img.addClass('loaded'); });
                img.attr('src', tmdbImg(list[0], 'w780'));
                // Меш-градиент фона — из той же обложки
                st.bg = tmdbImg(list[0], 'w500');
                if (head.hasClass('mobui-online--full')) Bg.solid(st.bg);
                else Bg.set(st.bg);
            }
            if (art.logo && !logo.attr('src') && !head.hasClass('mobui-online--full')) {
                logo[0].crossOrigin = 'anonymous';
                logo.on('load', function () {
                    try { if (Art.isDark(logo[0])) logo.addClass('mobui-wide-logo--light'); } catch (e) { }
                    logo.addClass('loaded');
                });
                logo.on('error', function () {
                    if (logo[0].crossOrigin) { var s = logo.attr('src'); logo[0].removeAttribute('crossorigin'); logo.attr('src', s); }
                });
                logo.attr('src', tmdbImg(art.logo, 'w500'));
            }
        },

        fillInfo: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var tv = isSeries(m);
            var head = st.head;

            // Жанр • годы • возраст • длительность
            var year = String(d.first_air_date || d.release_date || m.first_air_date || m.release_date || '').slice(0, 4);
            if (tv && year && d.status && !/ended|canceled/i.test(d.status)) year += '-';
            else if (tv && year && d.last_air_date && d.last_air_date.slice(0, 4) !== year.slice(0, 4)) year += '–' + d.last_air_date.slice(0, 4);

            var pg = '';
            try { pg = Lampa.Api.sources.tmdb.parsePG(d) || ''; } catch (e) { }
            var run = tv ? ((d.episode_run_time || [])[0] || (d.last_episode_to_air || {}).runtime) : d.runtime;

            // На странице онлайна вместо «Фильм/Сериал» — жанр (как у Trakt): из TMDB, иначе из Trakt, иначе тип
            var rest = [year, pg, run ? run + t('o_min') : ''];
            var genre = cardGenre(d) || cardGenre(m);
            head.find('.mobui-online__meta').html(metaLine([genre || t(tv ? 'series' : 'movie')].concat(rest)));
            if (!genre && m && m.id) traktGenre(m, function (g) {
                if (g) head.find('.mobui-online__meta').html(metaLine([g].concat(rest)));
            });
            if (d.name || d.title) head.find('.mobui-online__title').text(d.name || d.title);
            if (d.overview) head.find('.mobui-online__descr').text(d.overview);
            this.moreToggle(object);

            this.drawRates(object);
            this.moreToggle(object);
        },

        // «Ещё» нужен, если описание не влезает или есть кого показать в составе
        moreToggle: function (object) {
            var head = object.mobuiOnline.head;
            var long = head.find('.mobui-online__descr').text().length > 120;
            head.find('.mobui-online__more').toggle(long || head.find('.mobui-online__person').length > 0);
        },

        // Режиссёр (у сериала — создатель) и главные актёры: показываются, когда описание раскрыто
        fillPeople: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var tv = isSeries(st.movie);
            var head = st.head;

            // Бюджет и сборы (у фильмов; TMDB даёт их в долларах)
            var money = function (v) {
                if (!v) return '';
                var lang = Lampa.Storage.get('language', 'ru');
                if (v >= 1e9) return '$' + (v / 1e9).toFixed(v >= 1e10 ? 0 : 1).replace('.0', '') + (lang === 'en' ? 'B' : lang === 'uk' ? ' млрд' : ' млрд');
                return '$' + Math.round(v / 1e6) + (lang === 'en' ? 'M' : ' млн');
            };
            var facts = [];
            if (!tv && d.budget) facts.push([t('o_budget'), money(d.budget)]);
            if (!tv && d.revenue) facts.push([t('o_revenue'), money(d.revenue)]);
            head.find('.mobui-online__facts').html(facts.map(function (f) {
                return '<div class="mobui-online__rate mobui-online__fact"><b>' + esc(f[1]) + '</b><small>' + esc(f[0]) + '</small></div>';
            }).join(''));

            var pill = function (p) {
                var el = $(
                    '<div class="mobui-person mobui-person--sm mobui-online__person selector">' +
                        '<div class="mobui-person__photo"></div>' +
                        '<div class="mobui-person__body"><div class="mobui-person__name"></div><div class="mobui-person__roles mobui-meta"></div></div>' +
                    '</div>'
                );
                el.find('.mobui-person__name').text(p.name);
                el.find('.mobui-person__roles').text(p.role || '').toggle(!!p.role);
                if (p.photo) el.find('.mobui-person__photo').append($('<img alt="">').attr('src', tmdbImg(p.photo, 'w185')));
                else el.find('.mobui-person__photo').text((p.name || '?').charAt(0));
                onTap(el, function () {
                    Lampa.Activity.push({ url: '', title: p.name, component: 'actor', id: p.id, source: 'tmdb' });
                });
                return el;
            };

            // Режиссёр (у сериала — создатели) — отдельно
            var crew = [];
            if (tv) (d.created_by || []).slice(0, 2).forEach(function (p) { crew.push({ id: p.id, name: p.name, photo: p.profile_path }); });
            else ((d.credits && d.credits.crew) || []).filter(function (p) { return p.job === 'Director'; }).slice(0, 2).forEach(function (p) {
                crew.push({ id: p.id, name: p.name, photo: p.profile_path });
            });
            var crewBox = head.find('.mobui-online__crew').empty();
            if (crew.length) {
                crewBox.append('<div class="mobui-online__label">' + esc(t(tv ? 'o_creator' : 'o_director')) + '</div>');
                var cr = $('<div class="mobui-online__strip"></div>');
                crew.forEach(function (p) { cr.append(pill(p)); });
                crewBox.append(cr);
            }

            // Актёры — строкой ниже
            var cast = tv ? ((d.aggregate_credits && d.aggregate_credits.cast) || []) : ((d.credits && d.credits.cast) || []);
            var box = head.find('.mobui-online__people').empty();
            if (cast.length) {
                box.append('<div class="mobui-online__label">' + esc(t('o_cast')) + '</div>');
                var row = $('<div class="mobui-online__strip"></div>');
                cast.slice(0, 12).forEach(function (p) {
                    var role = tv ? ((p.roles || [])[0] || {}).character : p.character;
                    row.append(pill({ id: p.id, name: p.name, role: role, photo: p.profile_path }));
                });
                box.append(row);
            }
            this.moreToggle(object);
        },

        // Рейтинги: TMDB сразу, IMDb / Rotten Tomatoes / Кинопоиск — когда придут
        rates: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            if (!isSeries(st.movie)) Kino.loadMarks(st.movie);
            Ratings.get(st.movie, st.details || {}, function (r) {
                st.rates = r;
                self.drawRates(object);
            });
        },

        drawRates: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var r = st.rates || {};
            var out = [];
            var vals = {
                imdb: r.imdb || parseFloat(m.imdb_rating || 0),
                rt: r.rt,
                rtu: r.rtu,
                kp: r.kp || parseFloat(m.kp_rating || 0),
                mc: r.mc,
                trakt: r.trakt,
                lb: r.lb,
                shiki: r.shiki,
                mal: r.mal,
                tmdb: parseFloat(d.vote_average || m.vote_average || 0)
            };
            var fmt = function (id, v) {
                if (id === 'rt' || id === 'rtu') return Math.round(v) + '%';
                if (id === 'mc') return String(Math.round(v));
                return v.toFixed(1);
            };
            Ratings.chosen().forEach(function (id) {
                var meta = Ratings.LIST.filter(function (x) { return x.id === id; })[0];
                if (meta && vals[id]) out.push([fmt(id, vals[id]), meta.label]);
            });
            // Меньше трёх из выбранного — добираем следующими доступными по списку
            if (out.length < 3) {
                var have = Ratings.chosen();
                // у аниме первым добираем Shikimori
                var order = Ratings.LIST.slice().sort(function (x, y) { return (y.id === 'shiki') - (x.id === 'shiki'); });
                order.forEach(function (meta) {
                    if (out.length >= 3 || have.indexOf(meta.id) >= 0 || !vals[meta.id]) return;
                    out.push([fmt(meta.id, vals[meta.id]), meta.label]);
                });
            }
            st.head.find('.mobui-online__rates').html(out.slice(0, 4).map(function (x) {
                return '<div class="mobui-online__rate"><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div>';
            }).join('')).toggle(out.length > 0);
        },

        // ---------- выбор источника, сезона, озвучки ----------

        // Узкий экран или длинные подписи («Зворотний», «Список»): если имени источника тесно,
        // источник встаёт на всю ширину, а «Обратный» и «Сетка/Список» — строкой ниже
        // Диапазоны серий по 50 от первой серии в списке: 151–200, 201–250…
        // Показываем выбранный, остальные серии прячем (и не грузим для них кадры).
        // По умолчанию — диапазон, где серия «Продолжить»; при смене озвучки, если серий
        // выбранного диапазона нет, — тоже он
        ranges: function (object, head, nums, items) {
            var st = object.mobuiOnline, box = head.find('.mobui-online__ranges');
            if (nums.length <= 50) { box.empty().css('display', 'none'); st.range = null; return null; }
            var lo = Math.min.apply(null, nums), hi = Math.max.apply(null, nums), list = [];
            for (var a = lo; a <= hi; a += 50) {
                var b = a + 49;
                var has = nums.some(function (n) { return n >= a && n <= b; });
                if (has) list.push({ from: a, to: Math.min(b, hi) });
            }
            var cur = st.range;
            var valid = cur && list.some(function (r) { return r.from === cur.from && r.to === cur.to; });
            if (!valid) {
                // где продолжать: первая непросмотренная после последней начатой
                var last = -1;
                items.each(function (i) { var es = epState($(this)); if (es.seen || es.pct > 0) last = i; });
                var target = last < 0 ? nums[0] : nums[last];
                if (last >= 0 && epState(items.eq(last)).seen && last + 1 < nums.length) target = nums[last + 1];
                cur = list.filter(function (r) { return target >= r.from && target <= r.to; })[0] || list[0];
                st.range = cur;
            }
            var sig = list.map(function (r) { return r.from + '-' + r.to; }).join(',') + '|' + cur.from;
            if (box.data('sig') !== sig) {
                box.data('sig', sig).empty().css('display', '');
                var self = this;
                list.forEach(function (r) {
                    var chip = $('<div class="mobui-online__range selector">' + r.from + ' - ' + r.to + '</div>');
                    chip.toggleClass('on', r.from === cur.from);
                    onTap(chip, function () {
                        st.range = r;
                        self.sync(object);
                    });
                    box.append(chip);
                });
                var on = box.find('.on')[0];
                if (on) box[0].scrollLeft = Math.max(0, on.offsetLeft - 16);
            }
            return cur;
        },

        fitCtl: function (head) {
            var row = head.find('.mobui-online__source').closest('.mobui-online__row');
            var name = head.find('.mobui-online__name')[0];
            if (!row.length || !name) return;
            row.removeClass('mobui-online__row--wrap');
            if (!name.offsetParent) return;
            if (name.clientWidth < 72 || name.scrollWidth > name.clientWidth + 1) row.addClass('mobui-online__row--wrap');
        },

        sources: function (object) {
            object = this.cur(object);
            this.hold(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return this.uafButton(object, 'source');
            var f = object.mobuiFilter;
            if (!f) return;
            var list = f.get('sort') || [];
            var items = list.map(function (x) {
                var p = srcParse(x.title, x.source);
                return { title: p.name, source: x.source, selected: !!x.selected, ghost: x.ghost };
            });

            SelectBox.pick = {
                badges: list.map(function (x) { return srcParse(x.title).q; }),
                dots: list.map(function (x) { return !x.ghost; })
            };
            Lampa.Select.show({
                title: t('o_source'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    var orig = list.filter(function (x) { return x.source === a.source; })[0] || a;
                    if (orig.selected) return Lampa.Controller.toggle('content');
                    f.onSelect('sort', orig);
                }
            });
        },

        // Сменили источник, сезон или озвучку: Lampac перерисует список, сбросит прокрутку наверх и
        // прокрутит к последней просмотренной серии этого сезона (если такая есть — поэтому «иногда»).
        // Держим страницу там, где человек нажал, пока он сам не тронет экран
        hold: function (object) {
            var st = object && object.mobuiOnline;
            if (!st || !st.sc) return;
            st.holdTop = st.sc.scrollTop;
            st.topUntil = Date.now() + 10000;
        },

        pick: function (object, type) {
            object = this.cur(object);
            this.hold(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return type === 'voice' ? this.uafButton(object, 'voice') : this.uafSeason(object);
            var f = object.mobuiFilter;
            if (!f) return;
            var a = (f.get('filter') || []).filter(function (x) { return x.stype === type; })[0];
            if (!a || !a.items) return;

            SelectBox.pick = {};
            Lampa.Select.show({
                title: a.title,
                items: a.items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (b) {
                    a.items.forEach(function (x) { x.selected = false; });
                    b.selected = true;
                    a.subtitle = b.title;
                    f.onSelect('filter', a, b);
                }
            });
        },

        // ---------- синхронизация с тем, что нарисовал Lampac ----------

        // Nova Plus перерисовывает ту же страницу по-своему: вдвоём получаются дубли,
        // поэтому при включённой Nova наш онлайн не включается
        nova: function () {
            try { return !!(Lampa.Filter && Lampa.Filter.nova_plus_wrapped) && Lampa.Storage.get('nova_plus_enabled', true) !== false; } catch (e) { return false; }
        },

        // Кнопки и колбэки помнят объект страницы на момент создания — берём актуальный
        cur: function (object) {
            return (object && object.mobuiOnline && object.mobuiOnline.obj) || object;
        },

        // Перерисовка страницы онлайна. Её вызывают со всех сторон (наблюдатель за разметкой,
        // ответы TMDB по каждому сезону, нажатия) — на списке в 1000 серий это тормозило всё
        // приложение, вплоть до табов. Поэтому: не чаще раза в 120 мс (последний вызов не теряется)
        // и только пока страница на экране — ушли с неё, догоним при возвращении
        sync: function (object) {
            object = this.cur(object);
            var st = object && object.mobuiOnline;
            if (!st) return;
            var act = null;
            try { act = Lampa.Activity.active(); } catch (e) { }
            if (act && act !== object && act.mobuiOnline !== st) return;
            var self = this, now = Date.now();
            if (st.syncT) return;
            var wait = 120 - (now - (st.syncAt || 0));
            if (wait <= 0) { st.syncAt = now; this.syncNow(object); return; }
            st.syncT = setTimeout(function () { st.syncT = 0; st.syncAt = Date.now(); self.syncNow(object); }, wait);
        },

        syncNow: function (object) {
            object = this.cur(object);
            var st = object.mobuiOnline;
            if (!st) return;
            var root = st.root;
            var head = st.head;
            var body = this.listBody(st);
            if (!body.length) return;

            this.guard(body[0], head[0]);
            if (head[0].parentNode !== body[0] || body[0].firstChild !== head[0]) body.prepend(head);
            // Nova Plus перестраивает ту же страницу онлайна по-своему: прячет всё, кроме своего блока
            // (и нашу шапку на «не найдено»). Fluidity уже делает эту страницу — снимаем с неё область
            // Nova Plus (все его стили завязаны на этот класс) и прячем его блок. Nova Plus возвращает
            // класс — следим и снимаем снова (не больше 50 раз, чтобы не спорить бесконечно)
            var nova = head.closest('.nova-plus-scope, .mobui-nova-off');
            if (nova.length && !nova[0].mobuiNova) {
                var nel = nova[0], fights = 0;
                var off = function () {
                    if (!/\bnova-plus-(scope|chips)\b/.test(nel.className) || fights > 50) return;
                    fights++;
                    nel.classList.remove('nova-plus-scope', 'nova-plus-chips');
                };
                nel.classList.add('mobui-nova-off');
                off();
                nel.mobuiNova = new MutationObserver(off);
                nel.mobuiNova.observe(nel, { attributes: true, attributeFilter: ['class'] });
            }
            var sc = scrollerOf(body[0]);
            if (sc && !sc.mobuiTop) {
                sc.mobuiTop = true;
                var touched = function () { st.topUntil = 0; };
                sc.addEventListener('touchstart', touched, { passive: true });
                sc.addEventListener('wheel', touched, { passive: true });
                sc.addEventListener('scroll', function () {
                    var top = st.holdTop || 0;
                    if (Date.now() < (st.topUntil || 0) && Math.abs(sc.scrollTop - top) > 1) sc.scrollTop = top;
                }, { passive: true });
            }
            st.sc = sc;
            if (sc && Date.now() < (st.topUntil || 0) && Math.abs(sc.scrollTop - (st.holdTop || 0)) > 1) sc.scrollTop = st.holdTop || 0;
            if (st.rel && body[0].lastChild !== st.rel[0]) body.append(st.rel);
            body.toggleClass('mobui-ep--list', st.view === 'list').toggleClass('mobui-ep--grid', st.view !== 'list').toggleClass('mobui-ep--movie', !isSeries(st.movie));

            var m = st.movie;
            var tv = isSeries(m);
            if (st.uaf) this.uafAdapt(body);
            var f = st.uaf ? this.uafFilter(object) : object.mobuiFilter;

            // Источник, сезон, озвучка
            var src = f ? (f.get('sort') || []).filter(function (s) { return s.selected; })[0] : null;
            // Сменили источник — у нового свой список вариантов: снова можно выбрать за человека (autoFold)
            var srcName = src ? (src.source || src.title || '') : '';
            if (st.foldSrc !== srcName) { st.foldSrc = srcName; st.autoFolded = {}; }
            var filt = f ? (f.get('filter') || []) : [];
            var season = filt.filter(function (x) { return x.stype === 'season'; })[0];
            var voice = filt.filter(function (x) { return x.stype === 'voice'; })[0];

            var sp = srcParse(src ? src.title : '', src && src.source);
            st.srcQ = sp.q;
            head.find('.mobui-online__name').text(src ? sp.name : t('o_source'));
            head.find('.mobui-online__q').text(sp.q).toggle(!!sp.q);
            // Сериал без деления на сезоны (у источника один сезон или вкладки нет): вместо сезона —
            // какие серии есть у этой озвучки, без шторки; длинный список делим на диапазоны по 50
            var seasonsN = season && season.items ? season.items.length : 0;
            // Больше 50 серий — диапазоны; меньше — прежний вид: «Серий: 16» сверху, сезон снизу
            aliasPrestige(body);
            // Lampac дописывает в конец «ещё не вышедшие» серии из TMDB (полупрозрачные, без запуска),
            // считая, что номера у источника и TMDB совпадают. При сквозной нумерации (озвучка с
            // 931–960, а 1-й сезон TMDB — 61 серия) это серии 31–61, которых у озвучки нет. Прячем те,
            // что меньше последней настоящей серии; настоящие будущие серии остаются
            var realMax = 0, realMin = 0;
            if (tv) {
                var all = body.find('.online-prestige--full');
                var epNum = function (n) { return parseInt($(n).find('.online-prestige__episode-number').first().text(), 10) || 0; };
                var ghost = function (n) { return n.style && n.style.opacity === '0.5'; };
                all.each(function () {
                    if (ghost(this)) return;
                    var n = epNum(this);
                    if (!n) return;
                    realMax = Math.max(realMax, n);
                    realMin = realMin ? Math.min(realMin, n) : n;
                });
                all.each(function () { $(this).toggleClass('mobui-ep--ghost', ghost(this) && epNum(this) <= realMax); });
            }
            var listLen = body.find('.online-prestige--full').not('.mobui-ep--ghost').length;
            // Новый вид («Эпизоды 931–960») — когда источник отдаёт не сезон, а набор серий со сквозной
            // нумерацией: сезона у него нет или он один, но серии не укладываются в этот сезон на TMDB
            // (номера больше, чем серий в 1-м сезоне TMDB, или начинаются не с 1). Настоящий сезон
            // (мини-сериал, Санта-Барбара по сезонам) — прежний вид «Серий: 200 / Сезон 1»
            var oneSeason = tv && !st.uaf && seasonsN <= 1 && listLen > 0 &&
                (!season || (parseInt(String(season.subtitle || '').replace(/\D+/g, ''), 10) || 1) === 1);
            var c1 = st.tmdbCount && st.tmdbCount[1];
            var asked1 = st.seasonDone && st.seasonDone[1];
            var flat = false, pending = false;
            if (oneSeason) {
                // Источник может опережать TMDB на пару новых серий (на TMDB 15, у источника 16) —
                // это всё ещё сезон. Набор серий — когда номера уходят далеко за сезон TMDB
                if (c1) flat = realMin > 1 || ((+m.number_of_seasons || 2) > 1 && realMax > c1 + Math.max(3, Math.round(c1 * 0.25)));
                else if (asked1 || !m.id) flat = realMin > 1;
                else pending = true;
            }
            // Пока список серий не пришёл (открыли страницу или сменили озвучку) или ещё не ясно,
            // сезон это или набор серий, — скелетон, чтобы поле не прыгало
            head.toggleClass('mobui-online--loading', tv && (!listLen || pending));
            head.toggleClass('mobui-online--flat', flat);
            var showSeason = !!season || flat;
            head.find('.mobui-online__season').toggle(showSeason);
            head.find('.mobui-online__voice').toggle(!!voice);
            head.find('.mobui-online__row--pick').toggle(!!(showSeason || voice)).toggleClass('mobui-online__row--one', !(showSeason && voice));
            if (voice) head.find('.mobui-online__voice b').text(voice.subtitle || '');
            if (season && !flat) head.find('.mobui-online__season b').text(season.subtitle || '');

            // Варианты «Возможно, вы искали»: строка в нашем стиле со стрелкой; вид «Список/Сетка» к ним
            // не относится — переключатель прячем, пока на странице только варианты
            var folders = body.find('> .online-prestige--folder');
            folders.each(function () {
                var fe = $(this);
                if (fe.hasClass('mobui-fold')) return;
                fe.addClass('mobui-fold');
                fe.append('<div class="mobui-fold__go">' + icon('chevron-right') + '</div>');
                // Lampac экранирует уже экранированные названия: «Wundersch&#246;n» → «Wunderschön»
                var ft = fe.find('.online-prestige__title');
                if (/&#?\w+;/.test(ft.text())) { var dec = document.createElement('textarea'); dec.innerHTML = ft.text(); ft.text(dec.value); }
            });
            // Среди вариантов ровно один с тем же названием и годом — это он: открываем сами
            // (так Filmix отвечает на новые сериалы без ID Кинопоиска/IMDb, например «Красота»).
            // Один раз на источник — если человек вернётся к списку, выбирает сам
            var onlyFolders = folders.length && !body.find('.online-prestige--full').length;
            if (onlyFolders) this.autoFold(st, folders, srcName);
            head.find('.mobui-online__view').toggle(!(folders.length && !body.find('.online-prestige--full').length));
            // над вариантами — пояснение, почему вместо фильма список
            var ftitle = body.find('> .mobui-fold-title');
            if (folders.length && !ftitle.length) $('<div class="mobui-fold-title"></div>').text(t('o_pick')).insertBefore(folders.first());
            else if (!folders.length) ftitle.remove();
            head.find('.mobui-online__view i').html(icon(st.view === 'list' ? 'o-grid' : 'o-list'));
            head.find('.mobui-online__view span').text(t(st.view === 'list' ? 'o_grid' : 'o_list'));
            // Сортировка только у сериала; подпись — что будет по нажатию
            head.find('.mobui-online__sort').toggle(tv && !onlyFolders);
            // у фильмов сортировки нет — переключатель вида стоит слева, а не одиноко справа
            head.find('.mobui-online__row--tools').removeClass('mobui-online__row--end');
            head.find('.mobui-online__sort span').text(t(st.reversed ? 'o_original' : 'o_reversed'));
            this.fitCtl(head);

            // Серии (MODSs рисует их своими классами — дописываем классы Lampac)
            aliasPrestige(body);
            var items = body.find('.online-prestige--full').not('.mobui-ep--ghost');
            var seasonNum = season ? parseInt(String(season.subtitle || '').replace(/\D+/g, ''), 10) || 1 : 0;
            // UAFresh не показывает вкладку, если сезон один, — номер есть в данных каждой серии
            if (!seasonNum && tv && st.uaf) {
                var it0 = items.first().data('item') || {};
                seasonNum = parseInt(it0.season, 10) || 1;
            }
            if (!seasonNum && (flat || pending)) seasonNum = 1;
            var self = this;
            var watched = 0;
            var next = null, lastSeen = -1;

            // Номера серий — до отрисовки: от них зависят диапазоны и что грузить
            var nums = items.toArray().map(function (n, i) {
                return parseInt($(n).find('.online-prestige__episode-number').first().text(), 10) || (seasonNum ? i + 1 : 0);
            });
            // Диапазоны — у любого сериала, где в списке больше 50 серий (и с сезонами: Санта-Барбара)
            if (st.rangeSeason !== seasonNum) { st.rangeSeason = seasonNum; st.range = null; }
            var range = this.ranges(object, head, tv && !st.uaf ? nums : [], items);

            items.each(function (i) {
                var el = $(this);
                el.toggleClass('mobui-ep--out', !!range && (nums[i] < range.from || nums[i] > range.to));
                self.episode(object, el, tv ? seasonNum : 0, i);
                // Отрицательный order: псевдоэлементы списка Lampa (order 0) остаются в конце
                el.css('order', st.reversed ? String(-(i + 1)) : '');
                var es = epState(el);
                var done = es.seen;
                var started = es.pct > 0;
                el.find('.online-prestige__timeline').toggleClass('mobui-started', started && !done);
                if (done) watched++;
                if (done || started) lastSeen = i;
            });

            if (items.length) {
                var target = lastSeen < 0 ? 0 : lastSeen;
                var t0 = items.eq(target);
                if (epState(t0).seen && target + 1 < items.length) t0 = items.eq(target + 1);
                next = t0;
            }
            st.next = next;
            if (flat) {
                var lo = Math.min.apply(null, nums.length ? nums : [0]), hi = Math.max.apply(null, nums.length ? nums : [0]);
                head.find('.mobui-online__season small').text(t('o_eps'));
                head.find('.mobui-online__season b').text(nums.length ? (lo === hi ? String(lo) : lo + '–' + hi) : '');
            }
            else head.find('.mobui-online__season small').text(items.length ? t('o_episodes').replace('{n}', items.length) : '');

            // «Продолжить», если что-то уже смотрели. Фильм, начатый и не досмотренный, —
            // «Продолжить» и время, где остановились
            var mtl = null;
            if (!tv) { try { mtl = Lampa.Timeline.watched(m, true); } catch (e) { } }
            var mtime = mtl && mtl.time > 0 && !(mtl.duration > 0 && mtl.time / mtl.duration * 100 >= doneAt(mtl.duration / 60)) ? mtl.time : 0;
            var watchLabel = t(lastSeen >= 0 || mtime ? 'o_continue' : 'watch');
            if (mtime) watchLabel += ' ' + hms(mtime);
            if (next && tv) {
                var en = next.data('mobuiEp');
                if (en) watchLabel += ' S' + (seasonNum || 1) + '•E' + en;
            }
            // Ещё не вышел: «Смотреть трейлер • 2:31» вместо «Смотреть»
            st.soon = this.upcoming(m, st.details) && !!st.trailerKey;
            if (st.soon) {
                watchLabel = t('o_trailer_btn');
                var tdur = st.trailerDur || (st.trailer && st.trailerPlayDur) || 0;
                if (tdur) {
                    tdur = Math.round(tdur);
                    var th = Math.floor(tdur / 3600), tm = Math.floor(tdur % 3600 / 60), ts = tdur % 60;
                    watchLabel += ' • ' + (th ? th + ':' + pad2(tm) : tm) + ':' + pad2(ts);
                }
            }
            head.find('.mobui-online__watch span').text(watchLabel);
            // Список ещё не пришёл (и это не «ничего не найдено») — кнопка скелетоном, а не пустое место
            // (заглушка загрузки Lampac — тоже .online-empty, но без заголовка; «ничего нет» — с заголовком)
            // варианты (папки) — это ответ источника, а не загрузка
            var waiting = !items.length && !body.find('.online-empty__title').length && !folders.length;
            var wbtn = head.find('.mobui-online__watch');
            var wasSkel = wbtn.hasClass('mobui-skel-btn');
            wbtn.toggleClass('mobui-skel-btn', waiting && !next && !st.soon).css('visibility', (next || waiting || st.soon) ? '' : 'hidden');
            // со скелетона кнопка проявляется плавно, а не появляется рывком
            if (wasSkel && !wbtn.hasClass('mobui-skel-btn')) { wbtn.removeClass('mobui-btn-in'); void wbtn[0].offsetWidth; wbtn.addClass('mobui-btn-in'); }
            head.find('.mobui-online__progress').text(tv && items.length ? t('o_watched').replace('{a}', watched).replace('{b}', items.length).replace('{c}', items.length - watched) : '');

            // Бейджи на обложке: качество, источник, озвучка
            var badges = [];
            var q = st.quality;
            if (q) badges.push(q);
            if (src) badges.push(sp.name);
            if (voice && voice.subtitle) badges.push(voice.subtitle);
            var bhtml = badges.map(function (b) { return badge(b); }).join('');
            if (head.find('.mobui-online__badges').data('h') !== bhtml) head.find('.mobui-online__badges').data('h', bhtml).html(bhtml);

            if (!st.qAsked) {
                st.qAsked = true;
                Quality.get(m, function (qq) { if (qq) { st.quality = qq; self.sync(object); } });
            }

            var maxEp = nums.length ? Math.max.apply(null, nums) : 0;
            // Подбор серий по следующим сезонам TMDB — только для набора серий, не для настоящего сезона
            if (tv && seasonNum && m.id) this.descr(object, seasonNum, flat ? maxEp : 0);
            this.waitState(object, items.length, tv ? seasonNum : 0);
            // Свои правки списка (подписи, бейджи серий) — не «Lampac ещё перерисовывает»:
            // выбрасываем эти записи, иначе каждая наша отрисовка продлевала ожидание
            if (st.watch) st.watch.takeRecords();
        },

        listBody: function (st) {
            return st.uaf ? st.root.find('.uakino-online__body').first() : st.root.find('.explorer__files-body .scroll__body').first();
        },

        // ---------- UAFresh: его данные и плеер, наш вид ----------
        // Его кнопки и плашки скрыты. Источник, сезон и озвучку читаем с его скрытых кнопок и
        // отдаём в том же виде, что фильтр Lampac; каждую серию перекладываем в разметку Lampac —
        // дальше работают те же шапка, карточки, проценты, «Продолжить», трейлер и «Похожие»
        uafParts: function (object) {
            var body = this.listBody(object.mobuiOnline);
            var filters = body.find('.uakino-online__filters').not('.uakino-online__actions').first().children('.uakino-online__filter');
            var byLabel = function (re) { return filters.filter(function () { return re.test($(this).text()); }).first(); };
            var tabs = body.find('.uakino-online__tabs').not('.uakino-online__ranges').first().children('.uakino-online__filter');
            return {
                source: byLabel(/^\s*Джерело:/),
                voice: byLabel(/^\s*Озвучка:/),
                tabs: tabs,
                quality: $.trim(body.find('.uakino-online__badge--quality').first().text())
            };
        },

        uafFilter: function (object) {
            var p = this.uafParts(object);
            var after = function (el) { return $.trim(String(el.text() || '').replace(/^[^:]*:\s*/, '')); };
            var q = p.quality;
            var qn = 0;
            // подпись UAFresh: «UASerials · 1080p» — качество показываем бейджем
            var name = p.source.length ? after(p.source).split(/\s+[·•]\s+/)[0] : 'UAFresh';
            if (!q && p.source.length) q = (after(p.source).split(/\s+[·•]\s+/)[1] || '');
            qn = /4k|2160/i.test(q) ? 2160 : parseInt(String(q).replace(/\D+/g, ''), 10) || 0;
            return {
                get: function (k) {
                    if (k === 'sort') return [{ title: name + (qn ? ' - ' + qn + 'p' : ''), source: 'uaf', selected: true }];
                    if (k !== 'filter') return [];
                    var out = [];
                    if (p.tabs.length > 1) {
                        var act = p.tabs.filter('.uakino-online__filter--active').first();
                        out.push({ stype: 'season', title: t('o_season'), subtitle: $.trim((act.length ? act : p.tabs.first()).text()), items: [] });
                    }
                    if (p.voice.length) out.push({ stype: 'voice', title: t('o_voice'), subtitle: after(p.voice), items: [] });
                    return out;
                }
            };
        },

        // его же кнопка: откроется его шторка выбора — она в нашем общем стиле
        uafButton: function (object, which) {
            var p = this.uafParts(object);
            var b = which === 'voice' ? p.voice : p.source;
            if (!b.length) return;
            // UAFresh откроет свою шторку через Lampa.Select.show — подменяем её на нашу:
            // название без «· 1080p», качество бейджем, без второй строки; выбор отдаём ему
            var orig = Lampa.Select.show;
            Lampa.Select.show = function (params) {
                Lampa.Select.show = orig;
                try {
                    var list = params.items || [];
                    var qs = [];
                    var items = list.map(function (it) {
                        var parts = String(it.title || '').split(/\s+[·•]\s+/);
                        // качество знают не все источники UAFresh — у остальных «—», чтобы ряд был ровным
                        qs.push(which === 'source' ? (normQuality(parts[1] || '') || '—') : '');
                        var o = $.extend({}, it);
                        o.title = /^торент/i.test(parts[0]) ? t('w_torrents') + ' (UA)' : parts[0];
                        o.subtitle = '';
                        o.mobuiOrig = it;
                        return o;
                    });
                    SelectBox.pick = which === 'source' ? { badges: qs } : {};
                    var onSelect = params.onSelect;
                    return orig.call(this, $.extend({}, params, {
                        title: t(which === 'source' ? 'o_source' : 'o_voice'),
                        items: items,
                        onSelect: function (a) { return onSelect && onSelect(a.mobuiOrig || a); }
                    }));
                } catch (e) { return orig.apply(this, arguments); }
            };
            b.trigger('hover:enter');
            // если UAFresh шторку не открыл — возвращаем как было
            setTimeout(function () { if (Lampa.Select.show !== orig) Lampa.Select.show = orig; }, 1500);
        },

        uafSeason: function (object) {
            var tabs = this.uafParts(object).tabs;
            if (tabs.length < 2) return;
            var items = tabs.map(function (i) {
                var el = $(this);
                return { title: $.trim(el.text()), selected: el.hasClass('uakino-online__filter--active'), index: i };
            }).get();
            SelectBox.pick = {};
            Lampa.Select.show({
                title: t('o_season'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    Lampa.Controller.toggle('content');
                    tabs.eq(a.index).trigger('hover:enter');
                }
            });
        },

        uafAdapt: function (body) {
            body.find('.uakino-online__item').each(function () {
                var el = $(this);
                var it = el.data('item') || {};
                if (!el.hasClass('online-prestige')) {
                    el.addClass('online-prestige online-prestige--full');
                    el.prepend('<div class="online-prestige__img"><img alt=""></div>');
                    el.append('<div class="online-prestige__timeline"></div>' +
                        '<div class="mobui-uaf-raw"><span class="online-prestige__episode-number"></span><span class="online-prestige__title"></span>' +
                        '<span class="online-prestige__time"></span><span class="online-prestige__quality"></span></div>');
                }
                // кадр: UAFresh кладёт фон в .uakino-online__thumb (сначала задник, потом кадр серии из TMDB)
                var bg = String(el.find('.uakino-online__thumb').css('background-image') || '');
                var m = bg.match(/url\(["']?([^"')]+)["']?\)/);
                if (m && el.data('uafBg') !== m[1]) {
                    el.data('uafBg', m[1]);
                    var pic = el.find('.online-prestige__img > img')[0];
                    if (pic) {
                        pic.mobuiHd = false;
                        // у Lampac кадр проявляется по классу «загружен» — ставим его сами
                        pic.onload = function () { $(pic).parent().addClass('online-prestige__img--loaded'); };
                        pic.src = m[1];
                        if (pic.complete && pic.naturalWidth) $(pic).parent().addClass('online-prestige__img--loaded');
                    }
                }
                el.find('.online-prestige__episode-number').text(it.episode || '');
                el.find('.online-prestige__title').text($.trim(String(el.find('.uakino-online__title').text() || '')
                    .replace(/^\d+\.\s*/, '')
                    .replace(/^(серія|серия|епізод|эпизод|episode)\s*\d+\s*(?:[·•:.\-–—]\s*|$)/i, '')));
                // шкала Lampa: переносим к себе (Lampa обновляет тот же элемент)
                var tl = el.find('.uakino-online__timeline').children();
                if (tl.length) el.find('.online-prestige__timeline').first().append(tl);
                var raw = el.find('.mobui-uaf-raw');
                if (el.hasClass('uakino-online__item--viewed')) { if (!raw.find('.online-prestige__viewed').length) raw.append('<span class="online-prestige__viewed"></span>'); }
                else raw.find('.online-prestige__viewed').remove();
            });
        },

        // Lampa очищает список через body.innerHTML = '' — шапка выпадала и возвращалась,
        // а iframe трейлера при этом перезапускался. Очистка этого списка шапку не трогает
        guard: function (el, keep) {
            if (el.mobuiGuard) return;
            var desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
            if (!desc || !desc.set) return;
            el.mobuiGuard = true;
            // UAFresh чистит список через jQuery .empty() — это textContent = ''
            var tdesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
            if (tdesc && tdesc.set) {
                try {
                    Object.defineProperty(el, 'textContent', {
                        configurable: true,
                        get: function () { return tdesc.get.call(this); },
                        set: function (v) {
                            if (v !== '' || keep.parentNode !== this) return tdesc.set.call(this, v);
                            var n = this.firstChild;
                            while (n) {
                                var next = n.nextSibling;
                                if (n !== keep) this.removeChild(n);
                                n = next;
                            }
                        }
                    });
                } catch (e) { }
            }
            try {
                Object.defineProperty(el, 'innerHTML', {
                    configurable: true,
                    get: function () { return desc.get.call(this); },
                    set: function (v) {
                        if (v !== '' || keep.parentNode !== this) return desc.set.call(this, v);
                        var n = this.firstChild;
                        while (n) {
                            var next = n.nextSibling;
                            if (n !== keep) this.removeChild(n);
                            n = next;
                        }
                    }
                });
            } catch (e) { }
        },

        // Скелетон держим, пока не пришли данные TMDB, серии Lampac и описания сезона.
        // Пустой ответ или ошибка Lampac — тоже ответ; дольше 5 секунд не ждём
        waitState: function (object, count, season) {
            var st = object.mobuiOnline;
            if (!st.wait) return;
            var body = this.listBody(st);
            // ответ — любые карточки Lampac (в том числе папки-подборки) или «пусто»
            var answered = count > 0 || body.find('.online-prestige, .online-empty, .onl-online-empty, .uakino-online__empty').length > 0;
            var trailerOn = coverMode() === 'trailer';
            var ready = st.details && answered && (!season || !count || (st.seasonDone && st.seasonDone[season])) && (!trailerOn || st.trailerDone);
            // Lampac перерисовывает список несколько раз подряд — ждём, пока он успокоится
            var quiet = Date.now() - (st.lastMut || 0);
            if (ready && quiet < 250 && Date.now() < st.waitUntil) {
                var self = this;
                clearTimeout(st.quietTimer);
                st.quietTimer = setTimeout(function () { self.sync(object); }, 260 - quiet);
                ready = false;
            }
            if (!ready && Date.now() < st.waitUntil) {
                // Скелетон — рядом со списком, а не в нём: Lampac очищает список при перерисовке
                var holder = st.uaf ? body.parent() : st.root.find('.explorer__files-body').first();
                if (!st.skel || !st.skel.parent().length) {
                    st.skel = st.skel || this.skeleton(object);
                    holder.prepend(st.skel);
                    if (st.dock) st.dock();
                }
                body.addClass('mobui-onl-wait');
                return;
            }
            st.wait = false;
            if (st.skel) st.skel.remove();
            if (st.dock) setTimeout(st.dock, 0);
            this.laterRelated(object);
            body.removeClass('mobui-onl-wait').addClass('mobui-onl-in');
            setTimeout(function () { body.removeClass('mobui-onl-in'); }, 400);
        },

        skeleton: function (object) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var b = function (cls) { return '<div class="mobui-skel__b ' + (cls || '') + '"></div>'; };
            var ep = '';
            for (var i = 0; i < 3; i++) {
                ep += st.view === 'list'
                    ? '<div class="mobui-skel__ep mobui-skel__ep--list">' + b('mobui-skel__thumb') + '<div class="mobui-skel__col">' + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + b('mobui-skel__w70') + '</div></div>'
                    : '<div class="mobui-skel__ep">' + b('mobui-skel__frame') + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + '</div>';
            }
            var full = coverMode() === 'full';
            return $('<div class="mobui-skel' + (full ? ' mobui-skel--full' : '') + '">' +
                b('mobui-skel__cover') +
                b('mobui-skel__title') + b('mobui-skel__w40 mobui-skel__sm') +
                '<div class="mobui-skel__row">' + b('mobui-skel__rate') + b('mobui-skel__rate') + b('mobui-skel__rate') + '</div>' +
                b('mobui-skel__w90') + b('mobui-skel__w70') +
                '<div class="mobui-skel__row">' + b('mobui-skel__ctl mobui-skel__grow') + (tv ? b('mobui-skel__ctl') : '') + b('mobui-skel__ctl') + '</div>' +
                (tv ? '<div class="mobui-skel__row">' + b('mobui-skel__pick mobui-skel__season') + b('mobui-skel__pick mobui-skel__grow') + '</div>' : '') +
                ep +
            '</div>');
        },

        // Одна серия (или у фильма — один вариант озвучки): кадр с лейблами S•E и длительностью,
        // под ним качество, рейтинг, дата • длительность, название и описание
        episode: function (object, el, season, index) {
            var st = object.mobuiOnline;
            var num = parseInt(el.find('.online-prestige__episode-number').first().text(), 10) || (season ? index + 1 : 0);

            // Lampac берёт кадры TMDB шириной 300px — на ретине мыло. Берём 780
            var pic = el.find('.online-prestige__img > img')[0];
            if (pic && pic.src && /\/t\/p\/w300\//.test(pic.src) && !pic.mobuiHd) {
                pic.mobuiHd = true;
                var low = pic.src;
                var hd = new Image();
                hd.onload = function () { if (!pic.mobuiThumb) pic.src = hd.src; };
                hd.src = low.replace('/t/p/w300/', '/t/p/w780/');
            }
            var key = season + ':' + num;
            el.data('mobuiEpKey', key);

            // Серия вне выбранного диапазона (её не видно): только номер и отметка для плейлиста,
            // без отрисовки — иначе каждый проход по 1000 серий подвешивал приложение
            if (el.hasClass('mobui-ep--out')) {
                el.data('mobuiEp', num);
                if (season && num && st.movie && st.movie.id) {
                    var es0 = epState(el);
                    var sm0 = SEEN[st.movie.id] || (SEEN[st.movie.id] = {});
                    sm0[key] = { seen: es0.seen, pct: es0.pct };
                }
                return;
            }

            // Кадр серии аниме с AniList (по сопоставлению Kino API) — вместо кадра TMDB
            var thumb = st.thumb && st.thumb[key];
            if (thumb && el.data('mobuiThumb') !== thumb) {
                var tbox = el.find('.online-prestige__img');
                var tim = tbox.find('> img')[0];
                if (tim) {
                    el.data('mobuiThumb', thumb).data('mobuiStill', 1).data('mobuiBd', 1);
                    tim.mobuiHd = true;
                    tim.mobuiThumb = true;
                    tim.onload = function () { tbox.addClass('online-prestige__img--loaded'); tbox.find('.online-prestige__loader').remove(); };
                    tim.src = thumb;
                }
            }

            // Кадр серии, которую Lampac не нашёл в TMDB (сквозная нумерация аниме) — ставим сами
            var still = st.still && st.still[key];
            if (still && !el.data('mobuiStill') && !el.hasClass('mobui-ep--out')) {
                var box = el.find('.online-prestige__img');
                var im = box.find('> img')[0];
                var isrc = im ? (im.getAttribute('src') || '') : '';
                if (im && (!isrc || /img_broken|\/(undefined|null)$/.test(isrc))) {
                    el.data('mobuiStill', 1);
                    im.onerror = null;
                    im.mobuiHd = true;
                    im.onload = function () { box.addClass('online-prestige__img--loaded'); box.find('.online-prestige__loader').remove(); };
                    im.src = tmdbImg(still, 'w780');
                }
            }

            // Нет кадра серии (на TMDB его нет, Lampac поставил «сломанную картинку» или ничего) —
            // вместо пустого серого блока та же картинка, что в обложке вида «Кадр». Для пустого
            // кадра ждём ответа TMDB по сезону, чтобы не перебить настоящий кадр
            var bbox = el.find('.online-prestige__img');
            var bim = bbox.find('> img')[0];
            if (bim && !el.data('mobuiBd') && !el.data('mobuiStill') && !el.hasClass('mobui-ep--out')) {
                var bsrc = bim.getAttribute('src') || '';
                var broken = /img_broken|\/(undefined|null)$/.test(bsrc);
                if (!bim.mobuiErr) {
                    bim.mobuiErr = true;
                    bim.addEventListener('error', function () { Online.sync(object); });
                }
                var cov = (st.art && st.art.backdrops && st.art.backdrops[0]) || (st.movie && st.movie.backdrop_path) || (st.details && st.details.backdrop_path);
                if (cov && (broken || (!bsrc && !still && (!season || (st.seasonDone && st.seasonDone[season]))))) {
                    el.data('mobuiBd', 1);
                    bim.mobuiHd = true;
                    bim.onerror = null;
                    bim.onload = function () { bbox.addClass('online-prestige__img--loaded'); bbox.find('.online-prestige__loader').remove(); };
                    bim.src = tmdbImg(cov, 'w780');
                }
            }

            if (!el.hasClass('mobui-ep')) {
                el.addClass('mobui-ep');
                var img = el.find('.online-prestige__img');
                img.append('<div class="mobui-ep__tags">' +
                    '<div class="mobui-ep__ttop"><span class="mobui-badge mobui-ep__se"></span><span class="mobui-ep__eye">' + icon('eye') + '</span></div>' +
                    '<div class="mobui-ep__tbot"><div class="mobui-ep__trow"><span class="mobui-badge mobui-ep__pct"></span><span class="mobui-badge mobui-ep__time"></span></div><div class="mobui-ep__ibar"><div></div></div></div>' +
                '</div>');
                el.find('.online-prestige__timeline').appendTo(img);
                $('<div class="mobui-ep__info">' +
                    '<div class="mobui-ep__top"><div class="mobui-ep__badges"></div><div class="mobui-ep__date"></div></div>' +
                    '<div class="mobui-ep__head"><div class="mobui-ep__title"></div><div class="mobui-ep__seen">' + icon('eye') + '<span>' + esc(t('o_seen')) + '</span></div></div>' +
                    '<div class="mobui-ep__descr"></div>' +
                    '<div class="mobui-ep__state"></div>' +
                  '</div>').insertAfter(img);
            }

            // Сколько посмотрено: шкала Lampa лежит в .time-line, просмотренные помечены значком
            var es = epState(el);
            var seen = es.seen, pct = es.pct;
            // У фильма нет «просмотрено» — это для серий
            if (!season) { seen = false; if (pct >= 95) pct = 0; }
            // Для плейлиста плеера: «просмотрено» по данным страницы онлайна (там видна и отметка Lampac)
            if (season && num && st.movie && st.movie.id) {
                var sm = SEEN[st.movie.id] || (SEEN[st.movie.id] = {});
                sm[season + ':' + num] = { seen: seen, pct: pct };
            }

            var e = st.epi[key] || {};
            // Ключ файла для настоящего качества: сериал/фильм, серия, название и сведения файла
            var qKey = this.tmdbId(st.movie) + '|' + (season ? key : '') + '|' +
                String(el.find('.online-prestige__title').text() || '').replace(/\s+/g, ' ').trim().slice(0, 120) + '|' +
                String(el.find('.online-prestige__info').text() || '').replace(/\s+/g, ' ').trim().slice(0, 120);
            el.data('mobuiQKey', qKey);
            var realQ = RealQ.get(qKey);
            var stamp = realQ + '|' + key + '|' + !!(st.seasonDone && st.seasonDone[season]) + '|' + !!st.desc[key] + '|' + !!(st.still && st.still[key]) + '|' + !!(st.name && st.name[key]) + '|' + !!st.epi[key] + '|' + !!st.details + '|' + (st.srcQ || '') + '|' + seen + '|' + Math.round(pct);
            if (el.data('mobuiKey') === stamp) return;
            el.data('mobuiKey', stamp).data('mobuiEp', num);

            var isMovie = !isSeries(st.movie);
            var title = el.find('.online-prestige__title').text();
            // У источника вместо названия заглушка «151 серия» — берём название серии из TMDB
            if (season && st.name && st.name[key] && genericEpTitle(title)) title = st.name[key];
            // Своей заглушки источника («16 серия») на языке интерфейса
            else if (season && num && genericEpTitle(title)) title = t('ep_n').replace('{n}', num);
            var rawTitle = title;
            if (isMovie) title = voiceName(title);
            var time = String(el.find('.online-prestige__time').text() || '').trim();
            // Качество файла: из названия, из поля качества, из строки сведений («1080p / 13.6 GB / SDR» у
            // торрентов PidTor) — и только потом общее качество источника («Pid<s>T</s>or - 2160p»)
            var info = String(el.find('.online-prestige__info').text() || '');
            var infoQ = info.match(/\b(?:2160|1440|1080|720|576|480)p\b|\b4K\b/i);
            // Экранка: «TS», «CAM», «CamRip» в сведениях — это тип записи, а не размер кадра
            var cam = /(^|[\s·•\/,|(])(TS|TC|CAM|CamRip|HDCAM|HDTS|TeleSync|TeleCine)(?=$|[\s·•\/,|)])/i.test(info);
            // Сначала то, что узнали сами при запуске; общее качество источника — только для серий:
            // у фильма это лишь лучшее, что источник умеет, и бейдж врал (экранка в 1920 — «4K»)
            var quality = realQ || (cam ? 'CamRip' : '') || (isMovie && normQuality(rawTitle.replace(/^[^\[]*/, ''))) || normQuality(el.find('.online-prestige__quality').text().trim()) ||
                (infoQ ? normQuality(infoQ[0]) : '') || (isMovie ? '' : st.srcQ) || '';
            var rate = parseFloat(e.vote || el.find('.online-prestige-rate span').first().text() || 0);

            // Длительность: из TMDB, иначе из «чч:мм» Lampac
            var mins = e.run || 0;
            if (!mins && !season) mins = (st.details || {}).runtime || 0;
            if (!mins && time && !/^[0:\s]*$/.test(time)) {
                var tp = time.split(':').map(function (x) { return parseInt(x, 10) || 0; });
                mins = tp[0] * 60 + (tp[1] || 0);
            }

            var date = e.date ? fmtDate(e.date) : '';
            // У фильма — дата выхода из TMDB
            if (!date && isMovie && st.details && st.details.release_date) date = fmtDate(st.details.release_date);
            if (!date) {
                el.find('.online-prestige__info > span').each(function () {
                    var s = $(this).text();
                    if (/\d{4}/.test(s) && s.length < 30) date = s;
                });
            }

            el.find('.mobui-ep__se').text(season && num ? 'S' + season + '•E' + num : '').toggle(!!(season && num));
            el.find('.mobui-ep__time').text(mins ? fmtClock(mins) : '').toggle(!!mins);
            el.find('.mobui-ep__badges').html((quality ? badge(quality) : '') + (rate ? rating(rate.toFixed(1)) : ''));
            el.find('.mobui-ep__date').html(metaLine([date, mins ? fmtDur(mins) : '']));
            el.find('.mobui-ep__title').text(title);
            var d = st.desc[key];
            // У фильма вместо описания серии — слоган
            if (!d && isMovie && st.details && st.details.tagline) d = st.details.tagline;
            el.find('.mobui-ep__descr').text(d || '').toggle(!!d);

            var state = el.find('.mobui-ep__state');
            if (seen) state.empty();
            else if (pct > 0) {
                var left = mins ? Math.max(1, Math.round(mins * (100 - pct) / 100)) : 0;
                state.html('<div class="mobui-ep__bar"><div style="width:' + Math.min(100, pct) + '%"></div></div>' +
                    (left ? '<span class="mobui-ep__left">' + esc(t('o_left').replace('{n}', fmtDur(left))) + '</span>' : ''));
            } else state.empty();
            // В сетке та же шкала — на кадре, под временем
            var started = !seen && pct > 0;
            el.find('.mobui-ep__pct').text(started ? Math.round(pct) + '%' : '').toggle(started);
            el.find('.mobui-ep__eye').toggle(started);
            el.find('.mobui-ep__ibar').toggle(started).children().css('width', Math.min(100, pct) + '%');
            el.toggleClass('mobui-ep--seen', seen).toggleClass('mobui-ep--started', started);
        },

        // Номер сериала на TMDB: у карточек не из TMDB (CUB-каталог, свои каталоги приложений)
        // он лежит в tmdb_id — так же решает и сам Lampac
        tmdbId: function (m) {
            if (!m) return 0;
            if (['cub', 'tmdb'].indexOf(m.source || 'tmdb') === -1 && m.tmdb_id) return m.tmdb_id;
            return m.id;
        },

        // Сезон TMDB → данные серий под номерами источника (srcSeason:номер).
        // offset — сколько серий в предыдущих сезонах TMDB, если источник нумерует сквозь все сезоны
        fillSeason: function (object, srcSeason, offset, json) {
            var st = object.mobuiOnline;
            st.still = st.still || {};
            st.name = st.name || {};
            var eps = json.episodes || [];
            // У части аниме (One Piece) TMDB и в поздних сезонах держит сквозные номера: 62, 63…
            var absolute = offset > 0 && eps.length && eps[0].episode_number > 1;
            var missing = [];
            eps.forEach(function (e) {
                var n = absolute ? e.episode_number : offset + e.episode_number;
                var k = srcSeason + ':' + n;
                if (e.overview) st.desc[k] = e.overview;
                if (e.name && !genericEpTitle(e.name)) st.name[k] = e.name;
                if (!e.overview || !st.name[k]) missing.push(k);
                st.epi[k] = { date: e.air_date || '', vote: e.vote_average || 0, run: e.runtime || 0 };
                if (e.still_path && offset > 0) st.still[k] = e.still_path;
            });
            EPI[st.movie.id] = st.epi;
            return { absolute: absolute, missing: missing };
        },

        // Описаний на языке интерфейса нет (на TMDB по-украински их часто нет) — берём английские
        english: function (object, path, srcSeason, offset, absolute) {
            var st = object.mobuiOnline, self = this;
            // Язык запросов к TMDB — отдельная настройка Lampa (tmdb_lang), не язык интерфейса
            var lang = String(Lampa.Storage.get('tmdb_lang', '') || Lampa.Storage.get('language', 'ru') || '');
            if (lang === 'en' || !Lampa.TMDB || !Lampa.TMDB.api || !Lampa.TMDB.key) return;
            try {
                $.getJSON(Lampa.TMDB.api(path + '?api_key=' + Lampa.TMDB.key() + '&language=en'), function (json) {
                    var got = false;
                    (json.episodes || []).forEach(function (e) {
                        var n = absolute ? e.episode_number : offset + e.episode_number;
                        var k = srcSeason + ':' + n;
                        if (!st.desc[k] && e.overview) { st.desc[k] = e.overview; got = true; }
                        st.name = st.name || {};
                        if (!st.name[k] && e.name && !genericEpTitle(e.name)) { st.name[k] = e.name; got = true; }
                    });
                    if (got) self.sync(object);
                });
            } catch (e) { }
        },

        // Чего нет на TMDB на языке Lampa: сначала Kino API (русские описания, названия и кадры;
        // у аниме со сквозной нумерацией — под номерами источника), потом английский TMDB
        fallback: function (object, tid, path, srcSeason, offset, absolute) {
            var self = this;
            var english = function () { if (path) self.english(object, path, srcSeason, offset, absolute); };
            if (!Kino.key()) return english();
            this.kinoSeason(object, tid, srcSeason, english);
        },

        kinoSeason: function (object, tid, srcSeason, done) {
            var st = object.mobuiOnline, self = this;
            Kino.episodes(tid, srcSeason, function (list) {
                var en = Kino.lang() === 'en', got = false;
                st.still = st.still || {};
                st.name = st.name || {};
                list.forEach(function (e) {
                    var k = srcSeason + ':' + e.episode_number;
                    var text = en ? (e.overview_en || e.overview_ru) : (e.overview_ru || e.overview_en);
                    var name = en ? (e.name_en || e.name_ru) : (e.name_ru || e.name_en);
                    if (!st.desc[k] && text) { st.desc[k] = text; got = true; }
                    if (!st.name[k] && name && !genericEpTitle(name)) { st.name[k] = name; got = true; }
                    if (!st.still[k] && e.still_path) { st.still[k] = Kino.still(e.still_path); got = true; }
                    if (!st.epi[k]) { st.epi[k] = { date: e.air_date || '', vote: e.rating_tmdb || e.rating_imdb || 0, run: e.runtime || 0 }; got = true; }
                });
                if (got) { EPI[st.movie.id] = st.epi; self.sync(object); }
                self.animeThumbs(object, srcSeason, list);
                done();
            });
        },

        // Кадры серий аниме с AniList по сопоставлению из Kino API — точнее кадров TMDB
        animeThumbs: function (object, srcSeason, list) {
            var st = object.mobuiOnline, self = this, by = {};
            list.forEach(function (e) {
                var a = e && e.anime_mapping;
                if (!a || !a.anilist_id || !a.mal_episode_number) return;
                (by[a.anilist_id] = by[a.anilist_id] || []).push([srcSeason + ':' + e.episode_number, a.mal_episode_number]);
            });
            Object.keys(by).forEach(function (aid) {
                Kino.anilist(aid, function (map) {
                    var got = false;
                    st.thumb = st.thumb || {};
                    by[aid].forEach(function (p) { if (map[p[1]] && st.thumb[p[0]] !== map[p[1]]) { st.thumb[p[0]] = map[p[1]]; got = true; } });
                    if (got) self.sync(object);
                });
            });
        },

        tmdbSeason: function (object, tid, tmdbSeason, done) {
            try {
                Lampa.Api.sources.tmdb.get('tv/' + tid + '/season/' + tmdbSeason, {}, function (json) { done(json || {}); }, function () { done(null); });
            } catch (e) { done(null); }
        },

        descr: function (object, season, maxEp) {
            var st = object.mobuiOnline;
            var self = this;
            var tid = this.tmdbId(st.movie);
            st.seasonsAsked = st.seasonsAsked || {};
            st.tmdbCount = st.tmdbCount || {};

            if (!st.seasonsAsked[season]) {
                st.seasonsAsked[season] = true;
                Kino.loadMarks(st.movie, season);
                this.tmdbSeason(object, tid, season, function (json) {
                    st.seasonDone = st.seasonDone || {};
                    st.seasonDone[season] = true;
                    if (json) {
                        st.tmdbCount[season] = (json.episodes || []).length;
                        var r = self.fillSeason(object, season, 0, json);
                        if (r.missing.length || Kino.key()) self.fallback(object, tid, r.missing.length ? 'tv/' + tid + '/season/' + season : '', season, 0, false);
                    } else self.fallback(object, tid, '', season, 0, false);
                    self.sync(object);
                });
                return;
            }

            // Сквозная нумерация: у источника в 1-м сезоне серий больше, чем в 1-м сезоне TMDB
            // (аниме вроде One Piece: 1100+ серий одним списком, а на TMDB — 20+ сезонов по аркам).
            // Серию 62 и дальше ищем в следующих сезонах TMDB, по одному сезону за раз.
            // Другая озвучка может покрывать другие серии — догружаем недостающие сезоны
            if (season !== 1 || !st.tmdbCount[1] || !(maxEp > st.tmdbCount[1])) return;
            st.absMax = Math.max(st.absMax || 0, maxEp);
            if (st.abs) { this.absPump(object, tid); return; }
            st.abs = { list: null, asked: {}, queue: [], busy: false };
            try {
                Lampa.Api.sources.tmdb.get('tv/' + tid, {}, function (show) {
                    var list = ((show && show.seasons) || []).filter(function (x) { return x.season_number > 0; })
                        .sort(function (a, b) { return a.season_number - b.season_number; });
                    var offset = 0;
                    st.abs.list = list.map(function (x) { var o = { n: x.season_number, offset: offset }; offset += x.episode_count || 0; return o; });
                    self.absPump(object, tid);
                }, function () { });
            } catch (e) { }
        },

        absPump: function (object, tid) {
            var st = object.mobuiOnline, self = this, A = st.abs;
            if (!A || !A.list) return;
            A.list.forEach(function (q) {
                if (q.n > 1 && q.offset < st.absMax && !A.asked[q.n]) { A.asked[q.n] = true; A.queue.push(q); }
            });
            if (A.busy) return;
            var next = function () {
                var q = A.queue.shift();
                if (!q) { A.busy = false; return; }
                A.busy = true;
                self.tmdbSeason(object, tid, q.n, function (json) {
                    if (json) {
                        var r = self.fillSeason(object, 1, q.offset, json);
                        if (r.missing.length) self.fallback(object, tid, 'tv/' + tid + '/season/' + q.n, 1, q.offset, r.absolute);
                        self.sync(object);
                    }
                    next();
                });
            };
            next();
        }
    };

    // Окно выбора Lampa: кнопка закрытия как у шторки уведомлений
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
    /* ------------------------------------------------------------------ */
    /* Избранное: вкладки «Закладки / Нравится / Позже», в каждой —        */
    /* ряды «Фильмы» и «Сериалы» с кнопкой «Все»                            */
    /* ------------------------------------------------------------------ */

    // Данные — списки самой Lampa (Favorite: book, like, wath), карточки — её же (Maker.make('Card')),
    // с её меню по долгому нажатию и значками «в закладках / нравится / позже».
    // Наше — только раскладка страницы. Нет Maker (старая Lampa) — остаётся её страница «Избранное»
    var FAV_TYPES = ['book', 'like', 'wath'];

    function FavPage(object) {
        var self = this;
        var html = $('<div class="mobui-fav"></div>');
        var scroll = null, cards = [];

        this.create = function () {
            scroll = new Lampa.Scroll({ mask: true, over: true, step: 300 });
            html.append(scroll.render());
            this.build();
            return this.render();
        };

        this.list = function (type) {
            try { return (Lampa.Favorite.get({ type: type }) || []).filter(function (c) { return c && c.id; }); } catch (e) { return []; }
        };

        this.clear = function () {
            cards.forEach(function (c) { try { c.destroy(); } catch (e) { } });
            cards = [];
            scroll.clear();
        };

        this.build = function () {
            this.clear();
            var body = $('<div class="mobui-fav__body"></div>');
            var counts = {}, total = 0;
            FAV_TYPES.forEach(function (tp) { counts[tp] = self.list(tp).length; total += counts[tp]; });

            if (!total) {
                var empty = $('<div class="mobui-fav__empty">' +
                    '<div class="mobui-fav__empty-t">' + esc(t('fav_empty_t')) + '</div>' +
                    '<div class="mobui-fav__empty-d">' + esc(t('fav_empty_d')) + '</div>' +
                    '<div class="mobui-btn mobui-btn--white mobui-fav__update selector">' + icon('refresh') + '<span>' + esc(t('fav_update')) + '</span></div>' +
                  '</div>');
                onTap(empty.find('.mobui-fav__update'), function () { self.refresh($(this)); });
                body.append(empty);
                html.addClass('mobui-fav--empty');
                scroll.append(body);
                return;
            }
            html.removeClass('mobui-fav--empty');

            var cur = Lampa.Storage.get('mobui_fav_tab', 'book');
            if (FAV_TYPES.indexOf(cur) < 0 || !counts[cur]) cur = FAV_TYPES.filter(function (tp) { return counts[tp]; })[0] || 'book';

            var tabs = $('<div class="mobui-fav__tabs"></div>');
            // Пустые списки — без чипа
            FAV_TYPES.forEach(function (tp) {
                if (!counts[tp]) return;
                var tab = $('<div class="mobui-fav__tab selector' + (tp === cur ? ' on' : '') + '"><span>' + esc(Lampa.Lang.translate('title_' + tp)) + '</span><b>' + counts[tp] + '</b></div>');
                onTap(tab, function () { Lampa.Storage.set('mobui_fav_tab', tp); self.build(); });
                tabs.append(tab);
            });
            body.append(tabs);

            var items = this.list(cur);
            var groups = [
                { media: 'movies', title: Lampa.Lang.translate('menu_movies'), list: items.filter(function (c) { return !isSeries(c); }) },
                { media: 'tv', title: Lampa.Lang.translate('menu_tv'), list: items.filter(function (c) { return isSeries(c); }) }
            ];

            groups.forEach(function (g) {
                if (!g.list.length) return;
                var sec = $('<div class="mobui-fav__sec">' +
                    '<div class="mobui-fav__head"><div class="mobui-fav__title">' + esc(g.title) + ' <span>' + g.list.length + '</span></div>' +
                    // «Все» — когда карточки не помещаются на экран (больше двух)
                    (g.list.length > 2 ? '<div class="mobui-fav__all selector"><span>' + esc(t('all')) + '</span>' + icon('chevron-right') + '</div>' : '') + '</div>' +
                    '<div class="mobui-fav__row"></div></div>');
                onTap(sec.find('.mobui-fav__all'), function () {
                    Lampa.Activity.push({ url: '', component: 'favorite', type: cur, filter: g.media, page: 1,
                        title: Lampa.Lang.translate('title_' + cur) + ' - ' + g.title });
                });
                var row = sec.find('.mobui-fav__row');
                g.list.slice(0, 20).forEach(function (data) {
                    var el = self.card(data);
                    if (el) row.append(el);
                });
                body.append(sec);
            });

            scroll.append(body);
            // Карточки грузят постер, когда «видны»
            cards.forEach(function (c) { try { c.visible(); } catch (e) { } });
        };

        // «Обновить»: иконка крутится, пока идёт загрузка. С аккаунтом CUB — забираем закладки
        // с сервера (механизм Lampa), без него — просто перечитываем списки. Не меньше 0,6 с,
        // чтобы было видно, что нажатие сработало
        this.refresh = function (btn) {
            if (btn.hasClass('mobui-busy')) return;
            btn.addClass('mobui-busy');
            var t0 = Date.now(), done = false;
            var finish = function () {
                if (done) return;
                done = true;
                setTimeout(function () { btn.removeClass('mobui-busy'); self.build(); }, Math.max(0, 600 - (Date.now() - t0)));
            };
            try {
                var A = Lampa.Account;
                if (A && A.Permit && A.Permit.sync && A.Bookmarks && typeof A.Bookmarks.update === 'function') {
                    A.Bookmarks.update(finish);
                    setTimeout(finish, 10000);
                    return;
                }
            } catch (e) { }
            finish();
        };

        this.card = function (raw) {
            var data = $.extend(true, {}, raw);
            var opened = 0;
            var open = function () {
                if (Date.now() - opened < 800) return;
                opened = Date.now();
                Lampa.Activity.push({ url: data.url || '', component: 'full', id: data.id, method: isSeries(data) ? 'tv' : 'movie', card: data, source: data.source || 'tmdb' });
            };
            data.params = { emit: { onEnter: open } };
            try {
                var c = Lampa.Maker.make('Card', data);
                c.create();
                cards.push(c);
                var el = c.render(true);
                // На телефоне Lampa сама нажатие в hover:enter не превращает — слушаем клик
                // (долгое нажатие с меню Lampa работает через CardPress)
                el.addEventListener('click', function () { open(); });
                return el;
            } catch (e) { return null; }
        };

        this.start = function () {
            // Вернулись на страницу (из «Все» или карточки) — списки могли измениться
            if (this.started) this.build();
            this.started = true;
            var Nav = window.Navigator && window.Navigator.canmove ? window.Navigator : (Lampa.Navigator || null);
            var mv = function (d) { try { if (Nav && Nav.canmove(d)) { Nav.move(d); return true; } } catch (e) { } return false; };
            Lampa.Controller.add('content', {
                link: this,
                toggle: function () {
                    Lampa.Controller.collectionSet(scroll.render());
                    Lampa.Controller.collectionFocus(false, scroll.render());
                },
                up: function () { if (!mv('up')) Lampa.Controller.toggle('head'); },
                down: function () { mv('down'); },
                left: function () { if (!mv('left')) Lampa.Controller.toggle('menu'); },
                right: function () { mv('right'); },
                back: function () { Lampa.Activity.backward(); }
            });
            Lampa.Controller.toggle('content');
        };

        this.pause = function () { };
        this.stop = function () { };
        this.render = function () { return html; };
        this.destroy = function () {
            this.clear();
            try { scroll.destroy(); } catch (e) { }
            html.remove();
        };
    }

    var Favorites = {
        init: function () {
            if (!Lampa.Maker || !Lampa.Maker.make || !Lampa.Component || !Lampa.Scroll) return;
            // Страница «Избранное» Lampa (из меню, таба, «Назад») открывается внутри Lampa, мимо
            // Lampa.Activity.push, — поэтому подменяем сам компонент bookmarks на наш
            Lampa.Component.add('bookmarks', FavPage);
            Lampa.Component.add('mobui_favorites', FavPage);

        }
    };

    var CardPress = {
        init: function () {
            var timer, card = null, sx = 0, sy = 0;
            var opt = { capture: true, passive: true };

            var release = function () {
                clearTimeout(timer);
                if (card) card.classList.remove('mobui-press');
                card = null;
            };

            // Серии онлайна: своё долгое нажатие. Lampa отменяет его на любом touchmove,
            // а iOS шлёт их даже от дрожания пальца — меню открывалось через раз
            var lp = null, lpEl = null, eatClick = 0;
            var lpClear = function () { clearTimeout(lp); lp = null; lpEl = null; };
            window.addEventListener('click', function (e) {
                if (Date.now() - eatClick > 800) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);

            document.addEventListener('touchstart', function (e) {
                lpClear();
                var ep = e.target && e.target.closest && e.target.closest('.online-prestige.mobui-ep.selector');
                if (ep) {
                    lpEl = ep;
                    lp = setTimeout(function () {
                        if (!lpEl) return;
                        var el = lpEl;
                        lpClear();
                        el.long_time = Date.now() + 2000; // родной таймер Lampa не сработает повторно
                        eatClick = Date.now();
                        var ev = document.createEvent('Event');
                        ev.initEvent('hover:long', false, true);
                        el.dispatchEvent(ev);
                    }, 550);
                }
                release();
                var t = e.target && e.target.closest && e.target.closest('.card, .mobui-ep');
                var p = e.touches && e.touches[0];
                if (!t || !p) return;
                sx = p.clientX; sy = p.clientY;
                timer = setTimeout(function () { card = t; t.classList.add('mobui-press'); }, 200);
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (p && (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10)) { release(); lpClear(); }
            }, opt);

            document.addEventListener('touchend', function () { release(); lpClear(); }, opt);
            document.addEventListener('touchcancel', function () { release(); lpClear(); }, opt);
        }
    };

    // Защита от ложных нажатий при прокрутке. iOS отдаёт click, если палец почти
    // не сдвинулся, а также когда касанием останавливают инерцию прокрутки — и карточка
    // открывается сама. Гасим такой click до того, как его увидит Lampa:
    //  - палец за касание сдвинулся больше чем на 10px;
    //  - касание пришлось на прокрутку, которая ещё идёт (инерция), или сразу после свайпа
    var TapGuard = {
        init: function () {
            var sx = 0, sy = 0, moved = false, block = false;
            var lastScroll = 0, lastSwipe = 0, touchEnd = 0;
            var opt = { capture: true, passive: true };

            document.addEventListener('scroll', function () { lastScroll = Date.now(); }, opt);

            document.addEventListener('touchstart', function (e) {
                var p = e.touches && e.touches[0];
                if (!p) return;
                var now = Date.now();
                sx = p.clientX; sy = p.clientY; moved = false;
                block = now - lastScroll < 120 || now - lastSwipe < 300;
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (!p || moved) return;
                if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) moved = true;
            }, opt);

            document.addEventListener('touchend', function () {
                touchEnd = Date.now();
                if (moved) { block = true; lastSwipe = touchEnd; }
            }, opt);

            window.addEventListener('click', function (e) {
                if (!block || Date.now() - touchEnd > 700) return;
                // Поля ввода не трогаем: им нужен фокус
                if (e.target && e.target.closest && e.target.closest('input, textarea')) return;
                // Таб-бар и шапка не прокручиваются вместе со страницей, а «прокрутку» перед нажатием
                // часто делает сам плагин (держит страницу на месте) — их нажатие не глушим,
                // иначе таб срабатывал не с первого раза. Свайп по ним самим — по-прежнему не нажатие
                if (!moved && e.target && e.target.closest && e.target.closest('.mobui-tabbar, .mobui-head')) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Лента уведомлений (вместо уведомлений CUB)                          */
    /* ------------------------------------------------------------------ */

    // Три вида событий:
    //  1) фильм вышел в качестве (новинки проката и фильмы из закладок);
    //  2) новый сериал вышел в качестве, если его ещё не смотрели;
    //  3) у сериала из истории вышли новые серии после той, на которой остановились.
    // Качество — из того же модуля, что и бейджи на постерах (Alloha + JacRed).
    // Логика новых серий взята из плагина new_episodes (uahorizon26/series)
    var Feed = {
        KEY: 'mobui_feed_v3',
        INFO_KEY: 'mobui_feed_tv',
        TTL: 30 * 60 * 1000,
        GOOD: ['HD', 'FHD', '4K'],
        data: null,
        tvinfo: null,
        busy: false,
        first: true,

        load: function () {
            if (this.data) return;
            try { this.data = JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) { }
            if (!this.data || !this.data.items) this.data = { items: {}, seen: {}, known: {}, base: false };
            if (!this.data.known) this.data.known = {};
            try { localStorage.removeItem('mobui_feed'); localStorage.removeItem('mobui_feed_v2'); } catch (e) { }
            try { this.tvinfo = JSON.parse(localStorage.getItem(this.INFO_KEY) || '{}') || {}; } catch (e) { this.tvinfo = {}; }
        },

        save: function () {
            var items = this.data.items;
            var keys = Object.keys(items);
            if (keys.length > 60) {
                keys.sort(function (a, b) { return items[b].time - items[a].time; });
                keys.slice(60).forEach(function (k) { delete items[k]; });
            }
            var known = this.data.known, old = Date.now() - 90 * 24 * 3600 * 1000;
            Object.keys(known).forEach(function (k) { if (known[k] < old) delete known[k]; });
            try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { }
            try { localStorage.setItem(this.INFO_KEY, JSON.stringify(this.tvinfo)); } catch (e) { }
        },

        init: function () {
            var self = this;
            this.load();

            setTimeout(function () { self.refresh(); }, 4000);
            setInterval(function () { self.refresh(); }, 15 * 60 * 1000);

            // После просмотра серии/фильма пересчитываем (просмотренное уходит из ленты)
            try { Lampa.Player.listener.follow('destroy', function () { setTimeout(function () { self.prune(); }, 800); }); } catch (e) { }
        },

        // Карточка без лишнего: хранится в localStorage
        slim: function (c) {
            return {
                id: c.id, title: c.title, name: c.name, original_title: c.original_title, original_name: c.original_name,
                poster_path: c.poster_path, backdrop_path: c.backdrop_path, vote_average: c.vote_average,
                release_date: c.release_date, first_air_date: c.first_air_date, genre_ids: c.genre_ids,
                number_of_seasons: c.number_of_seasons, overview: c.overview || '', source: 'tmdb'
            };
        },

        history: function () {
            try { return Lampa.Favorite.get({ type: 'history' }) || []; } catch (e) { return []; }
        },

        inHistory: function (card) {
            return this.history().some(function (h) { return h.id === card.id && isSeries(h) === isSeries(card); });
        },

        started: function (card) {
            try { return !!Lampa.Timeline.watched(card); } catch (e) { return false; }
        },

        add: function (key, item) {
            var ex = this.data.items[key];
            if (ex) return false;
            item.time = Date.now();
            this.data.items[key] = item;
            return true;
        },

        // Фильм/сериал в качестве — уведомляем один раз и только о том, что появилось
        // после первой проверки (вышел в качестве позже или новинка добавилась в список)
        fresh: function (key, item) {
            var known = this.data.known;
            if (known[key]) return;
            known[key] = Date.now();
            if (this.data.base) this.add(key, item);
        },

        unread: function () {
            var self = this;
            this.load();
            return Object.keys(this.data.items).filter(function (k) { return !self.data.seen[k]; }).length;
        },

        list: function () {
            var items = this.data.items;
            // Новее — выше; найденные за одну проверку: новые серии, потом фильмы, потом сериалы
            var rank = { episode: 0, movie: 1, series: 2, continue: 3 };
            return Object.keys(items).map(function (k) { items[k].key = k; return items[k]; })
                .sort(function (a, b) {
                    var d = Math.floor(b.time / 600000) - Math.floor(a.time / 600000);
                    return d || (rank[a.type] - rank[b.type]) || (b.time - a.time);
                });
        },

        markSeen: function () {
            var self = this;
            Object.keys(this.data.items).forEach(function (k) { self.data.seen[k] = 1; });
            // Старые отметки о прочтении, которых уже нет в ленте, не храним
            Object.keys(this.data.seen).forEach(function (k) { if (!self.data.items[k]) delete self.data.seen[k]; });
            this.save();
            Header.updateBell();
        },

        // Убираем то, что уже смотрят
        prune: function () {
            var self = this;
            var items = this.data.items;
            Object.keys(items).forEach(function (k) {
                var it = items[k];
                if (it.type === 'movie' && self.started(it.card)) delete items[k];
                if (it.type === 'series' && self.inHistory(it.card)) delete items[k];
                if (it.type === 'episode' || it.type === 'continue') {
                    var info = self.tvinfo[it.card.id];
                    var r = info ? self.calc(it.card, info) : null;
                    if (!r) delete items[k];
                    else if (it.type === 'continue') { it.next = r.next; it.n = r.n; }
                }
            });
            this.save();
            Header.updateBell();
        },

        refresh: function () {
            if (this.busy) return;
            this.busy = true;

            var self = this;
            var before = this.unread();
            var jobs = 3;
            var done = function () {
                if (--jobs) return;
                self.busy = false;
                // Первая проверка только запоминает, что уже есть в качестве: это не новость
                self.data.base = true;
                self.save();
                self.prune();
                var now = self.unread();
                if (now > before) self.toast(now - before);
                self.first = false;
            };

            this.movies(done);
            this.series(done);
            this.episodes(done);
        },

        tmdb: function (method, ok) {
            try { Lampa.Api.sources.tmdb.get(method, {}, ok, function () { ok({}); }); }
            catch (e) { ok({}); }
        },

        range: function (days) {
            var d = new Date();
            var to = d.toISOString().slice(0, 10);
            d.setDate(d.getDate() - days);
            return { from: d.toISOString().slice(0, 10), to: to };
        },

        // Ждём качество по списку карточек и добавляем те, что вышли в хорошем
        withQuality: function (cards, onGood, done) {
            var self = this;
            var left = cards.length;
            if (!left) return done();

            cards.forEach(function (card) {
                var finished = false;
                var finish = function () { if (finished) return; finished = true; if (--left === 0) done(); };

                Quality.get(card, function (q) {
                    if (self.GOOD.indexOf(q) >= 0) onGood(card, q);
                    finish();
                });

                // Если качество не нашлось, Quality.get колбэк не вызывает — не ждём вечно
                setTimeout(finish, 20000);
            });
        },

        // 1) Фильмы: новинки за ~4 месяца и фильмы из закладок
        movies: function (done) {
            var self = this;
            var r = this.range(120);
            var method = 'discover/movie?sort_by=popularity.desc&primary_release_date.gte=' + r.from +
                '&primary_release_date.lte=' + r.to + '&vote_count.gte=30';

            this.tmdb(method, function (json) {
                var cards = (json.results || []).slice(0, 12);

                try {
                    ['book', 'wath', 'like'].forEach(function (type) {
                        (Lampa.Favorite.get({ type: type }) || []).forEach(function (c) {
                            if (!isSeries(c) && c.id && !cards.some(function (x) { return x.id === c.id; })) cards.push(c);
                        });
                    });
                } catch (e) { }

                cards = cards.filter(function (c) { return c.poster_path && !self.started(c); }).slice(0, 30);

                self.withQuality(cards, function (card, q) {
                    self.fresh('m' + card.id, { type: 'movie', card: self.slim(card), quality: q });
                }, done);
            });
        },

        // 2) Новые сериалы, которые ещё не смотрели
        series: function (done) {
            var self = this;
            var r = this.range(120);
            var method = 'discover/tv?sort_by=popularity.desc&first_air_date.gte=' + r.from +
                '&first_air_date.lte=' + r.to + '&vote_count.gte=20&without_genres=10763,10764,10767';

            this.tmdb(method, function (json) {
                var cards = (json.results || []).filter(function (c) {
                    return c.poster_path && !self.inHistory(c);
                }).slice(0, 12);

                self.withQuality(cards, function (card, q) {
                    self.fresh('s' + card.id, { type: 'series', card: self.slim(card), quality: q });
                }, done);
            });
        },

        // 3) Новые серии у сериалов из истории
        episodes: function (done) {
            var self = this;
            var list = this.history().filter(isSeries).slice(0, 40);
            var need = list.filter(function (c) {
                var i = self.tvinfo[c.id];
                return !i || Date.now() - i.ts > self.TTL;
            });

            var idx = 0, active = 0;

            var finish = function () {
                list.forEach(function (card) {
                    var info = self.tvinfo[card.id];
                    var r = info ? self.calc(card, info) : null;
                    var last = info ? info.last.s + 'x' + info.last.e : '';

                    // Новая серия — только у сериалов, которые ещё выходят, и только если
                    // она вышла после того, как мы начали следить за сериалом
                    var fresh = r && info.ongoing && info.known && info.known !== last;

                    if (fresh) {
                        delete self.data.items['c' + card.id];
                        self.add('e' + card.id + '_' + last, { type: 'episode', card: self.slim(card), ep: last, next: r.next, n: r.n, last: info.lastEp });
                    }
                    // Иначе, если есть непросмотренные вышедшие серии — «Продолжить просмотр».
                    // Одна запись на сериал: серия в ней обновляется, но заново не всплывает
                    else if (r && !self.data.items['e' + card.id + '_' + last]) {
                        var c = self.data.items['c' + card.id];
                        if (c) { c.next = r.next; c.n = r.n; }
                        else self.add('c' + card.id, { type: 'continue', card: self.slim(card), next: r.next, n: r.n });
                    }
                    else if (!r) delete self.data.items['c' + card.id];

                    if (info) info.known = last;
                });
                done();
            };

            var pump = function () {
                if (idx >= need.length && !active) return finish();
                while (active < 3 && idx < need.length) (function (card) {
                    idx++; active++;
                    self.tmdb('tv/' + card.id, function (j) {
                        if (j && j.last_episode_to_air) {
                            var prev = self.tvinfo[card.id] || {};
                            var le = j.last_episode_to_air;
                            self.tvinfo[card.id] = {
                                ts: Date.now(),
                                known: prev.known,
                                ongoing: !!(j.in_production || /returning|production|planned/i.test(j.status || '')),
                                lastEp: { name: le.name || '', overview: le.overview || '' },
                                last: { s: j.last_episode_to_air.season_number, e: j.last_episode_to_air.episode_number },
                                seasons: (j.seasons || []).filter(function (s) { return s.season_number > 0; })
                                    .map(function (s) { return { n: s.season_number, c: s.episode_count || 0 }; })
                            };
                        }
                        else if (self.tvinfo[card.id]) self.tvinfo[card.id].ts = Date.now();
                        active--;
                        pump();
                    });
                })(need[idx]);
            };

            pump();
        },

        // Где продолжать — то же правило, что у карточки на главной (resumeAt).
        // Уведомление есть, если эта серия уже вышла; n — сколько вышедших серий впереди, включая её
        calc: function (card, info) {
            var S = info.seasons.slice().sort(function (a, b) { return a.n - b.n; });
            var L = info.last;
            var aired = S.filter(function (s) { return s.n <= L.s; }).map(function (s) { return { n: s.n, c: s.n === L.s ? L.e : s.c }; });
            var r = resumeAt(card, aired);
            if (!r || r.done) return null;
            if (r.season > L.s || (r.season === L.s && r.episode > L.e)) return null;

            var n = 0;
            aired.forEach(function (s) {
                if (s.n < r.season) return;
                n += s.n === r.season ? s.c - r.episode + 1 : s.c;
            });
            if (n < 1) return null;

            return { n: n, next: { s: r.season, e: r.episode }, last: L };
        },

        // Для листа уведомлений: в том же виде, что раньше давали уведомления Lampa
        elements: function () {
            return this.list().map(function (it) {
                var card = $.extend({}, it.card);
                var el = { card: card, time: it.time, title: card.title || card.name || '', labels: [], method: it.type === 'movie' ? 'movie' : 'tv', text: card.overview || '' };

                if (it.type === 'movie' || it.type === 'series') card.quality = it.quality;

                if (it.type === 'episode') {
                    var one = it.n === 1 && it.last && it.last.name;
                    el.labels = ['S' + it.next.s, 'E' + it.next.e + (one ? ' - ' + it.last.name : it.n > 1 ? ' +' + (it.n - 1) : '')];
                    if (it.n === 1 && it.last && it.last.overview) el.text = it.last.overview;
                }

                if (it.type === 'continue') {
                    el.labels = [t('feed_continue'), 'S' + it.next.s, 'E' + it.next.e];
                }

                return el;
            });
        },

        // Плашка над табами, в стиле плагина
        toast: function (count) {
            var busy = false;
            try { busy = Lampa.Player.opened && Lampa.Player.opened(); } catch (e) { }
            if (busy) return;

            var items = this.list().filter(function (it) { return !Feed.data.seen[it.key]; });
            if (!items.length) return;

            var text;
            if (count === 1) {
                var it = items[0];
                var name = it.card.title || it.card.name || '';
                text = (it.type === 'continue' ? t('feed_continue') : it.type === 'episode' ? (it.n > 1 ? t('feed_episodes') : t('feed_episode')) : it.type === 'movie' ? t('feed_movie') + ' ' + it.quality : t('feed_series') + ' ' + it.quality) + ': ' + name;
            }
            else text = t('feed_many') + ': ' + count;

            Toast.show(text, 'bell', function () { Notify.open(); }, 6000);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Уведомления                                                         */
    /* ------------------------------------------------------------------ */

    var Notify = {
        el: null,
        opened: false,

        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-sheet">' +
                    '<div class="mobui-sheet__scrim"></div>' +
                    '<div class="mobui-sheet__surface">' +
                        '<div class="mobui-sheet__head">' +
                            '<div class="mobui-sheet__title">' + esc(t('notifications')) + '</div>' +
                            '<div class="mobui-sheet__close">' + icon('close') + '</div>' +
                        '</div>' +
                        '<div class="mobui-sheet__list"></div>' +
                    '</div>' +
                '</div>'
            );

            $('body').append(this.el);

            onTap(this.el.find('.mobui-sheet__scrim'), function () { self.close(); });
            onTap(this.el.find('.mobui-sheet__close'), function () { self.close(); });

            Lampa.Controller.add('mobui_sheet', {
                toggle: function () {
                    Lampa.Controller.collectionSet(self.el.find('.mobui-sheet__surface'));
                    Lampa.Controller.collectionFocus(false, self.el.find('.mobui-sheet__surface'));
                },
                up: function () { if (Navigator.canmove('up')) Navigator.move('up'); },
                down: function () { if (Navigator.canmove('down')) Navigator.move('down'); },
                back: function () { self.close(); }
            });
        },

        items: function () {
            return Feed.elements();
        },

        formatDate: function (time) {
            if (!time) return '';
            var d = new Date(time);
            if (isNaN(d.getTime())) return '';
            try { return d.toLocaleDateString(Lampa.Storage.get('language', 'ru'), { day: 'numeric', month: 'long' }); }
            catch (e) { return d.toDateString(); }
        },

        render: function () {
            var self = this;
            var list = this.el.find('.mobui-sheet__list').empty();
            var items = this.items();

            if (!items.length) {
                list.append($('<div class="mobui-sheet__empty"></div>').text(t('feed_empty')));
                return;
            }

            items.forEach(function (element, i) {
                var card = element.card || null;
                var poster = element.poster || (card && card.poster_path) || element.icon || element.img || '';

                if (poster && typeof poster === 'object') poster = poster[Lampa.Storage.get('tmdb_lang')] || (card && card.poster_path) || '';
                if (poster && poster.indexOf('http') !== 0 && poster.indexOf('./') !== 0) poster = tmdbImg(poster, 'w300');

                var badges = '';
                if (card) {
                    badges += badge(isSeries(card) ? t('series') : t('movie'));
                    if (cardQuality(card)) badges += badge(cardQuality(card));
                }

                var labels = (element.labels || []).map(function (l) { return translateObj(l); });

                var item = $(
                    '<div class="mobui-notice selector">' +
                        '<div class="mobui-notice__poster">' + (poster ? '<img src="' + esc(poster) + '" />' : '') + (card ? rating(cardVote(card)) : '') + '</div>' +
                        '<div class="mobui-notice__info">' +
                            '<div class="mobui-notice__top"><div class="mobui-notice__badges">' + badges + '</div><div class="mobui-notice__date">' + esc(self.formatDate(element.time)) + '</div></div>' +
                            '<div class="mobui-notice__content">' +
                                '<div class="mobui-notice__title"></div>' +
                                (labels.length ? '<div class="mobui-notice__episode">' + metaLine(labels) + '</div>' : '') +
                                '<div class="mobui-notice__descr"></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );

                // Качество, если его нет в записи (сериал в «Продолжить» и т. п.) — подтягиваем
                if (card && !cardQuality(card)) {
                    Quality.get(card, function (q) {
                        var box = item.find('.mobui-notice__badges');
                        if (q && !box.find('.mobui-badge--q').length) box.append(badge(q, 'mobui-badge--q'));
                    });
                }

                item.find('.mobui-notice__title').html(translateObj(element.title));
                item.find('.mobui-notice__descr').html(translateObj(element.text));

                var go = function () {
                    if (!card) return;
                    self.close(true);
                    Lampa.Activity.push({
                        url: '',
                        component: 'full',
                        id: card.id,
                        method: element.method || (card.number_of_seasons || card.seasons || isSeries(card) ? 'tv' : 'movie'),
                        card: card,
                        source: card.source || Lampa.Storage.field('source')
                    });
                };

                item.on('hover:enter', go);
                onTap(item, go);

                if (i > 0) list.append('<div class="mobui-divider"></div>');
                list.append(item);
            });
        },

        open: function () {
            if (this.opened) return;

            Drawer.close(true);

            this.render();
            this.opened = true;
            this.el.addClass('open');
            $('body').addClass('mobui-sheet-open');

            Feed.markSeen();

            Lampa.Controller.toggle('mobui_sheet');
        },

        close: function (silent) {
            if (!this.opened) return;

            this.opened = false;
            this.el.removeClass('open');
            $('body').removeClass('mobui-sheet-open');

            Header.updateBell();

            if (!silent) Lampa.Controller.toggle('content');
        }
    };

    /* ------------------------------------------------------------------ */
    /* «Картинка в картинке» в плеере Lampa на iPhone                      */
    /* ------------------------------------------------------------------ */

    // Lampa прячет кнопку PiP, когда открыта с экрана «Домой» на iOS.
    // Показываем её и, если стандартного API нет, включаем PiP через WebKit
    var Pip = {
        bound: false,

        video: function () {
            return document.querySelector('.player video');
        },

        enable: function () {
            var btn = document.querySelector('.player-panel__pip');
            if (!btn) return;

            // В приложении с экрана «Домой» iOS не даёт видео уйти в «Картинку в картинке»
            // (ограничение WebKit для web-приложений) — кнопку не показываем, как и сама Lampa
            var pwa = false;
            try { pwa = StatusBar.standalone(); } catch (e) { }
            if (pwa) { btn.classList.add('hide'); return; }

            btn.classList.remove('hide');

            if (this.bound) return;
            this.bound = true;

            var self = this;
            var handler = function (e) {
                var v = self.video();
                if (!v) return;

                v.setAttribute('playsinline', '');
                v.setAttribute('webkit-playsinline', '');

                // Стандартный API есть — дальше справится сама Lampa
                if (document.pictureInPictureEnabled && v.requestPictureInPicture) return;

                if (v.webkitSupportsPresentationMode && v.webkitSupportsPresentationMode('picture-in-picture')) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                    v.webkitSetPresentationMode(v.webkitPresentationMode === 'picture-in-picture' ? 'inline' : 'picture-in-picture');
                }
            };

            btn.addEventListener('hover:enter', handler, true);
            btn.addEventListener('click', handler, true);
        }
    };

    /* ------------------------------------------------------------------ */
    /* Ручная отметка «просмотрено» в онлайне Lampac                       */
    /* ------------------------------------------------------------------ */

    // Lampac ставит один и тот же значок и при запуске серии, и по пункту меню «Отметить»,
    // поэтому значок мы не учитываем (epState). Чтобы ручная отметка всё же работала,
    // переносим её на шкалу Lampa: «Отметить» — 100%, «Снять отметку» — 0%
    var MarkSeen = {
        last: null,
        init: function () {
            var self = this;
            var remember = function (e) {
                var el = e.target && e.target.closest ? e.target.closest('.online-prestige') : null;
                if (el) self.last = el;
            };
            ['touchstart', 'mousedown', 'hover:long', 'hover:focus'].forEach(function (n) {
                document.addEventListener(n, remember, true);
            });

            var show = Lampa.Select.show;
            Lampa.Select.show = function (params) {
                try {
                    var items = (params && params.items) || [];
                    var lampac = items.some(function (a) { return a && a.mark; }) && items.some(function (a) { return a && a.unmark; });
                    if (lampac && typeof params.onSelect === 'function' && self.last) {
                        var target = self.last, orig = params.onSelect;
                        params.onSelect = function (a) {
                            var r = orig.apply(this, arguments);
                            try { if (a && (a.mark || a.unmark)) self.apply(target, !!a.mark); } catch (e) { }
                            return r;
                        };
                    }
                } catch (e) { }
                return show.apply(this, arguments);
            };
        },

        apply: function (el, on) {
            var hash = $(el).find('.time-line').first().attr('data-hash');
            if (!hash) return;
            var v = Lampa.Timeline.view(hash) || {};
            var dur = v.duration || 0;
            Lampa.Timeline.update({ hash: hash, percent: on ? 100 : 0, time: on ? dur : 0, duration: dur });
        }
    };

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

    /* Статус-бар iOS: страница уходит под него, без отдельной подложки */
    var StatusBar = {
        color: '#120705',

        // Отступ сверху под статус-бар (safe-area), в пикселях
        safeTop: function () {
            var p = document.createElement('div');
            p.style.cssText = 'position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top)';
            (document.body || document.documentElement).appendChild(p);
            var v = parseFloat(getComputedStyle(p).paddingTop) || 0;
            p.parentNode.removeChild(p);
            return v;
        },

        // iOS, приложение с экрана «Домой» + black-translucent: страница уходит под статус-бар,
        // но высота окна (100%, innerHeight) остаётся «экран минус статус-бар». Снизу
        // остаётся пустая полоса. Меряем недостающую высоту и дотягиваем раскладку до низа
        gap: 0,

        // Стили отдельным тегом: Lampa перезаписывает классы у <html>
        applyGap: function (gap) {
            var el = document.getElementById('mobui-gap-style');
            if (!el) {
                el = document.createElement('style');
                el.id = 'mobui-gap-style';
                document.head.appendChild(el);
            }

            el.textContent = !gap ? '' :
                'html, body { height: calc(100% + ' + gap + 'px) !important; }' +
                '.mobui-bg { bottom: -' + gap + 'px !important; }' +
                '.mobui-tabbar { bottom: ' + (24 - gap) + 'px !important; }' +
                '.mobui-drawer, .mobui-sheet { bottom: -' + gap + 'px !important; }' +
                'body.mobui .settings__content { height: calc(100% + ' + gap + 'px) !important; bottom: auto !important; }';
        },

        ios: function () {
            var ua = navigator.userAgent || '';
            return /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
        },

        standalone: function () {
            if (window.navigator.standalone) return true;
            try {
                return ['standalone', 'fullscreen', 'minimal-ui'].some(function (m) { return window.matchMedia('(display-mode: ' + m + ')').matches; });
            } catch (e) { return false; }
        },

        fixGap: function () {
            // Отключено: при растяжке до низа iOS сама меняет высоту окна, растяжка
            // снимается и включается снова — интерфейс прыгает. Надёжно убрать полосу
            // снизу плагином нельзя
            return;
            if (!this.standalone()) return;

            var self = this;

            this.innerGap = 0;

            var measure = function () {
                var portrait = window.innerWidth <= (self.realHeight ? self.realHeight() : window.innerHeight);
                var full = portrait ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
                var clamp = function (g) { g = Math.round(g); return g >= 20 && g <= 100 ? g : 0; };

                // Меряем по настоящей высоте окна (window.innerHeight): она не меняется от того,
                // что мы растянули html/body. Замер по фиксированному блоку после растяжки
                // давал 0 и сбрасывал исправление (на iPhone: экран 956, окно 894 → 62)
                var real = self.realHeight ? self.realHeight() : window.innerHeight;
                var gap = clamp(full - real);

                // Это именно ошибка iOS только когда страница реально под статус-баром
                // (safe-area сверху > 0) и не хватает ровно его высоты. Иначе (Android,
                // iOS без viewport-fit=cover, где окно честно начинается под статус-баром)
                // ничего не трогаем
                var top = self.safeTop();
                if (!self.ios() || top <= 0 || Math.abs(gap - top) > 4) gap = 0;

                if (gap === self.gap) { pending = null; return; }

                // iOS на мгновение отдаёт другую высоту окна (во время перерисовки после
                // растяжки и т. п.). Если реагировать на каждый замер, растяжка включается
                // и выключается по кругу — всё прыгает. Поэтому меняем решение только
                // после нескольких одинаковых замеров подряд, а выключаем ещё осторожнее
                if (pending === gap) hits++;
                else { pending = gap; hits = 1; }

                var need = (self.gap && !gap) ? 4 : 2;
                if (hits < need) {
                    clearTimeout(recheck);
                    recheck = setTimeout(measure, 500);
                    return;
                }

                pending = null;
                self.gap = gap;
                self.innerGap = gap;
                self.applyGap(gap);
                try { window.dispatchEvent(new Event('resize')); } catch (e) { }
            };

            var pending = null, hits = 0, recheck;

            // Lampa считает высоты слоёв от window.innerHeight — отдаём ей полную высоту
            try {
                var desc = Object.getOwnPropertyDescriptor(window, 'innerHeight') || Object.getOwnPropertyDescriptor(Window.prototype, 'innerHeight');

                if (desc && desc.get) {
                    var getter = desc.get;
                    this.realHeight = function () { return getter.call(window); };

                    Object.defineProperty(window, 'innerHeight', {
                        configurable: true,
                        get: function () {
                            var real = self.realHeight();
                            // Не больше высоты экрана, даже если iOS сама отдала полное окно
                            return Math.min(real + self.innerGap, Math.max(screen.width, screen.height, real));
                        }
                    });
                }
            } catch (e) { }

            measure();
            [300, 1000, 2500].forEach(function (t) { setTimeout(measure, t); });
            window.addEventListener('orientationchange', function () { setTimeout(measure, 400); });
            // iOS может уменьшить окно уже после запуска (окно было во весь экран,
            // потом стало короче на статус-бар) — перемеряем при каждом изменении
            var again;
            window.addEventListener('resize', function () {
                clearTimeout(again);
                again = setTimeout(measure, 150);
            });
        },

        init: function () {
            var self = this;
            var head = document.head;

            var theme = head.querySelector('meta[name="theme-color"]');
            if (!theme) {
                theme = document.createElement('meta');
                theme.name = 'theme-color';
                head.appendChild(theme);
            }

            var lock = function () {
                // Во время проигрывания — чёрный; иначе цвет фона под шапкой, если его удалось подобрать, иначе базовый
                var c = document.documentElement.classList.contains('mobui-player-black') ? '#000000' : (Bg.color || self.color);
                if (theme.getAttribute('content') !== c) theme.setAttribute('content', c);
            };

            lock();

            // Фон Lampa перекрашивает theme-color под картинку — возвращаем свой
            if (window.MutationObserver) new MutationObserver(lock).observe(theme, { attributes: true, attributeFilter: ['content'] });

            this.lockTheme = lock;

            document.documentElement.style.backgroundColor = self.color;
        },

        // Плеер открыт: поля вокруг видео и статус-бар чёрные. Lampa после шторок оставляет
        // там цвет страницы/шторки — класс на <html> и !important в CSS это перекрывают
        player: function (open) {
            var root = document.documentElement;
            root.classList.toggle('mobui-player-black', !!open);
            // Фон страницы держит модуль фона (инлайн с !important) — перекрашиваем через него
            if (Bg.color) Bg.paint();
            else {
                root.style.setProperty('background-color', open ? '#000' : this.color, 'important');
                if (document.body) document.body.style.setProperty('background-color', open ? '#000' : this.color, 'important');
            }
            if (this.lockTheme) this.lockTheme();
        }
    };

    /* ------------------------------------------------------------------ */
    /* Профили других плагинов в боковом меню                              */
    /* ------------------------------------------------------------------ */

    // Fluidity не делает свои профили, а даёт место, куда их встраивают другие плагины:
    // контейнер #fluidity-profiles в шапке бокового меню и window.Fluidity.profiles.
    //
    //   Fluidity.profiles.register({
    //       id: 'my-profiles',                         // имя вашего плагина
    //       list: function () { return [               // профили, вызывается при каждом показе
    //           { id: 1, name: 'Мама', avatar: 'https://…/1.png', active: true },
    //           { id: 2, name: 'Діти' }
    //       ]; },
    //       select: function (profile) { … },          // человек выбрал профиль
    //       add: function () { … }                     // необязательно: кнопка «+»
    //   });
    //   Fluidity.profiles.update();                    // список или активный профиль изменились
    //
    // Плагин загрузился раньше Fluidity — кладите описание в очередь:
    //   (window.fluidity_profiles = window.fluidity_profiles || []).push({ … });
    // и/или ждите Lampa.Listener.follow('fluidity', e => e.type === 'ready').
    // Можно и просто вставить свою разметку в #fluidity-profiles — тогда строка с именем скрывается
    var Profiles = {
        SLOT: 'fluidity-profiles',
        providers: [],

        init: function () {
            var self = this;
            var api = {
                slot: this.SLOT,
                register: function (p) { return self.register(p); },
                unregister: function (id) { self.unregister(id); },
                update: function () { self.update(); },
                active: function () { return self.active(); }
            };
            window.Fluidity = window.Fluidity || {};
            window.Fluidity.version = VERSION;
            window.Fluidity.profiles = api;

            var queue = window.fluidity_profiles;
            window.fluidity_profiles = { push: function (p) { self.register(p); } };
            if (queue && queue.length) for (var i = 0; i < queue.length; i++) this.register(queue[i]);

            // Свою разметку вставили прямо в контейнер — прячем строку с именем
            var slot = document.getElementById(this.SLOT);
            if (slot && window.MutationObserver) new MutationObserver(function () { self.layout(); }).observe(slot, { childList: true });

            var demo = Lampa.Storage.get('mobui_demo_profiles', 'false');
            if (demo === true || demo === 'true') this.demo(true);

            this.render();
            try { Lampa.Listener.send('fluidity', { type: 'ready', api: window.Fluidity }); } catch (e) { }
        },

        // Тестовые профили из настроек («Для тестов»): посмотреть ряд без плагина профилей.
        // Ничего не сохраняют, кроме того, какой из них выбран
        demo: function (enable) {
            if (!enable) { this.unregister('fluidity-demo'); return; }
            var names = ['Анна', 'Богдан', 'Вікторія', 'Гліб', 'Дарина', 'Євген', 'Женя', 'Зоряна'];
            this.register({
                id: 'fluidity-demo',
                list: function () {
                    var cur = +Lampa.Storage.get('mobui_demo_profile', '1') || 1;
                    return names.map(function (n, i) { return { id: i + 1, name: n, active: cur === i + 1 }; });
                },
                select: function (prof) { Lampa.Storage.set('mobui_demo_profile', String(prof.id)); },
                add: function () { try { Toast.show(t('demo_prof_add'), 'plus'); } catch (e) { } }
            });
        },

        register: function (p) {
            if (!p || typeof p.list !== 'function') return false;
            this.unregister(p.id);
            this.providers.push(p);
            this.update();
            return true;
        },

        unregister: function (id) {
            if (id === undefined) return;
            this.providers = this.providers.filter(function (x) { return x.id !== id; });
            this.update();
        },

        update: function () {
            this.render();
            try { Header.updateProfile(); } catch (e) { }
        },

        // Последний подключённый плагин главный — профили двух плагинов сразу не смешиваем
        provider: function () { return this.providers[this.providers.length - 1] || null; },

        list: function () {
            var p = this.provider();
            if (!p) return [];
            var list = [];
            try { list = p.list() || []; } catch (e) { console.error('Fluidity', 'profiles list error', e); }
            return Array.isArray(list) ? list.filter(function (x) { return x && (x.name || x.id !== undefined); }) : [];
        },

        active: function () {
            var list = this.list();
            for (var i = 0; i < list.length; i++) if (list[i].active) return list[i];
            return null;
        },

        // Аватар: картинка, если есть, иначе первая буква имени
        paint: function (el, avatar, name) {
            el.empty().removeClass('mobui-avatar--img');
            if (avatar) {
                var img = $('<img alt="" />');
                img.on('error', function () { el.removeClass('mobui-avatar--img').text(String(name || '?').charAt(0).toUpperCase()); $(this).remove(); });
                img.attr('src', avatar);
                el.addClass('mobui-avatar--img').append(img);
            }
            else el.text(String(name || '?').charAt(0).toUpperCase());
        },

        render: function () {
            var slot = $('#' + this.SLOT);
            if (!slot.length) return;
            var self = this;
            var p = this.provider();
            var list = this.list();

            slot.children('.mobui-profiles__box').remove();

            if (p && list.length) {
                var box = $('<div class="mobui-profiles__box"><div class="mobui-profiles__title"></div></div>');
                box.find('.mobui-profiles__title').text(t('profiles'));
                var row = $('<div class="mobui-profiles__row"></div>');
                list.forEach(function (prof) {
                    var item = $('<div class="mobui-profiles__item"><div class="mobui-profiles__pic"><div class="mobui-avatar mobui-profiles__avatar"></div></div><div class="mobui-profiles__name"></div></div>');
                    self.paint(item.find('.mobui-profiles__avatar'), prof.avatar, prof.name);
                    // Активный — зелёная галочка в вырезе аватарки, как в макете
                    if (prof.active) item.find('.mobui-profiles__pic').append('<div class="mobui-profiles__check">' + icon('profile-check') + '</div>');
                    item.find('.mobui-profiles__name').text(prof.name || '');
                    item.toggleClass('active', !!prof.active);
                    onTap(item, function () {
                        try { Drawer.close(); } catch (e) { }
                        setTimeout(function () {
                            try { if (typeof p.select === 'function') p.select(prof); } catch (e) { console.error('Fluidity', 'profile select error', e); }
                            self.update();
                        }, 50);
                    });
                    row.append(item);
                });
                if (typeof p.add === 'function') {
                    var add = $('<div class="mobui-profiles__item mobui-profiles__item--add"><div class="mobui-profiles__pic"><div class="mobui-profiles__add">' + icon('profile-add') + '</div></div><div class="mobui-profiles__name"></div></div>');
                    add.find('.mobui-profiles__name').text(t('profile_add'));
                    onTap(add, function () {
                        try { Drawer.close(); } catch (e) { }
                        setTimeout(function () { try { p.add(); } catch (e) { } }, 50);
                    });
                    row.append(add);
                }
                slot.append(box.append(row));
            }

            this.layout();
        },

        // Есть что-то в контейнере — он вместо строки с именем
        layout: function () {
            var slot = $('#' + this.SLOT);
            var busy = slot.children().length > 0;
            slot.toggleClass('mobui-profiles--on', busy);
            slot.siblings('.mobui-profile').toggle(!busy);
        }
    };

    // Вид верха страницы онлайна: cover — кадр с логотипом, full — постер на всю ширину,
    // trailer — трейлер YouTube. Раньше был переключатель «Трейлер в онлайне» — учитываем его
    // Стеклянная шапка — пока на экране страница онлайна с постером на всю ширину. Решаем по
    // активной странице, а не по каждой открытой: раньше прежняя страница онлайна в истории
    // выключала стекло, а текущая включала — шапка мигала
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

    /* ------------------------------------------------------------------ */
    /* Масштаб                                                             */
    /* ------------------------------------------------------------------ */

    var Wheel = {
        // Все размеры — из макета для экрана шириной 2560 и умножаются на --dk (ширина окна / 2560)
        scale: function () {
            var k = Math.max(0.4, Math.min(1.6, window.innerWidth / 2560));
            document.documentElement.style.setProperty('--dk', k.toFixed(4));
        },

        init: function () {
            var self = this;
            this.scale();
            window.addEventListener('resize', function () { self.scale(); });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Ряды: стрелки для мыши (макет, Frame 176/188)                       */
    /* ------------------------------------------------------------------ */

    // Ряд листает сама Lampa (пульт, наведение мышью). Для мыши добавляем колесо по карточке
    // и стрелки: появляются, когда мышь над рядом и есть куда листать;
    // нажатие — фокус на соседнюю карточку, ряд доезжает до неё (как от пульта)
    var Rows = {
        init: function () {
            var self = this;
            setInterval(function () { self.scan(); }, 500);
            $(window).on('resize', function () { self.scan(); });
            this.wheel();
        },

        // Колесо мыши на главной — как у самой Lampa (заточено под телевизор), только ровнее:
        //  • курсор над активным рядом (где фокус): щелчок — соседняя карточка этого ряда;
        //  • в любом другом месте: щелчок — следующий/предыдущий ряд, в нём выбрана первая
        //    карточка, страница доезжает до ряда;
        //  • тачпад вбок или колесо с Shift над рядом — соседняя карточка.
        // Один щелчок — ровно один шаг (быстрая прокрутка не перескакивает через ряды).
        // Колесо не уводит в шапку и меню: со слайдера вверх ничего не происходит
        wheel: function () {
            var self = this;
            var compOf = function (t) {
                var a = t && t.closest ? t.closest('.activity--active') : null;
                if (!a) return null;
                var act = Lampa.Activity.active();
                if (!act || act.component !== 'main' || !act.activity) return null;
                return act.activity.component || null;
            };
            // Lampa ловит колесо старым событием mousewheel — на главной обрабатываем сами
            document.addEventListener('mousewheel', function (e) {
                if (compOf(e.target)) e.stopPropagation();
            }, true);

            // Когда страница едет от колеса, под неподвижный курсор подъезжают другие карточки,
            // и браузер считает это наведением — Lampa переставляла фокус на карточку под курсором,
            // и первая карточка ряда не оставалась выбранной. Наведение засчитываем только
            // при настоящем движении мыши
            var moveAt = 0, wheelAt = 0;
            document.addEventListener('mousemove', function (e) {
                if (e.movementX || e.movementY) moveAt = Date.now();
            }, true);
            var guard = function (e) {
                var now = Date.now();
                if (now - wheelAt < 700 || now - moveAt > 150) {
                    if (e.target && e.target.closest && e.target.closest('.activity--active')) e.stopPropagation();
                }
            };
            document.addEventListener('mouseenter', guard, true);
            document.addEventListener('mouseover', guard, true);
            document.addEventListener('mouseleave', guard, true);
            document.addEventListener('mouseout', guard, true);

            var acc = 0, last = 0, stepAt = 0;
            document.addEventListener('wheel', function (e) {
                var comp = compOf(e.target);
                if (!comp) return;
                e.preventDefault();
                e.stopPropagation();
                wheelAt = Date.now();
                var k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
                var dx = e.deltaX * k, dy = e.deltaY * k;
                if (e.shiftKey && !dx) { dx = dy; dy = 0; }
                var horizontal = Math.abs(dx) > Math.abs(dy);
                var d = horizontal ? dx : dy;
                if (!d) return;
                var now = Date.now();
                if (now - last > 250 || (acc && (acc > 0) !== (d > 0))) acc = 0;
                last = now;
                acc += d;
                if (Math.abs(acc) < 40 || now - stepAt < 220) return;
                var dir = acc > 0 ? 1 : -1;
                acc = 0;
                stepAt = now;

                var row = e.target.closest('.items-line .scroll--horizontal');
                // над активным рядом (где сейчас фокус) — листаем его карточки, как в Lampa;
                // над любым другим местом — следующий/предыдущий ряд
                var en = Lampa.Controller.enabled();
                var activeEl = en && en.name === 'items_line' && comp.items[comp.active] ? comp.items[comp.active].render(true) : null;
                if (row && (horizontal || (activeEl && activeEl.contains(row)))) { self.step(row, dir); return; }
                self.vert(comp, dir);
            }, { capture: true, passive: false });
        },

        // Следующий/предыдущий ряд (как кнопки вниз/вверх пульта), с первой карточкой
        vert: function (comp, dir) {
            var en = Lampa.Controller.enabled();
            var name = en && en.name;
            if (name !== 'items_line' && name !== 'fd_hero') {
                // фокус не на главной (шапка, ничего) — сначала на текущую строку главной
                Lampa.Controller.toggle('content');
                return;
            }
            if (dir < 0 && comp.active <= 0) return;   // выше слайдера — не уходим
            if (dir > 0 && comp.active >= comp.items.length - 1) return;
            window.fdVert = Date.now();
            Lampa.Controller.move(dir > 0 ? 'down' : 'up');
            // в конце уже загруженной страницы Lampa дорисовывает новые ряды после прокрутки —
            // тогда доводим страницу, чтобы выбранный ряд встал под шапку
            var fix = function () {
                var it = comp.items[comp.active];
                if (!it || it.fdHero) return;
                var el = it.render(true), hb = $('.fd-head')[0];
                if (!el || !hb) return;
                var top = el.getBoundingClientRect().top, want = hb.getBoundingClientRect().bottom * 1.3;
                if (Math.abs(top - want) > 40 && comp.active > 1) { try { comp.scroll.update(el); } catch (e) { } }
            };
            setTimeout(fix, 700);
            setTimeout(fix, 1400);
        },

        // Плавная прокрутка Lampa-прокрутки (она двигает содержимое сдвигом transform).
        // Цель копится от каждого щелчка, движение догоняет её с мягким торможением
        glide: function (sc, delta, horiz) {
            var self = this;
            var body = sc.querySelector('.scroll__body');
            if (!body) return;
            var st = sc.fdGlide || (sc.fdGlide = { pos: 0, target: 0, raf: 0 });
            // текущий сдвиг — из стиля, который ставят и Lampa, и мы
            var now = function () {
                var m = (body.style.transform || body.style.webkitTransform || '').match(/translate3d\(\s*(-?[\d.]+)px,\s*(-?[\d.]+)px/);
                if (m) return parseFloat(horiz ? m[1] : m[2]);
                var t = getComputedStyle(body).transform;
                if (!t || t === 'none') return 0;
                var mm = new DOMMatrix(t);
                return horiz ? mm.m41 : mm.m42;
            };
            var max = function () {
                var size = horiz ? body.scrollWidth : body.scrollHeight;
                var view = horiz ? sc.offsetWidth : sc.offsetHeight;
                return Math.max(0, size - view);
            };
            if (!st.raf) { st.pos = now(); st.want = st.pos; }
            // ряд: сначала просим Lampa дорисовать карточки, иначе упрёмся в край нарисованных
            if (horiz) self.feed(sc, true);
            st.want = Math.max(-max() - 4000, Math.min(0, st.want - delta));
            st.target = Math.max(-max(), st.want);
            var set = function (v) {
                body.style.transition = 'none';
                body.style.transform = horiz ? 'translate3d(' + Math.round(v) + 'px, 0px, 0px)' : 'translate3d(0px, ' + Math.round(v) + 'px, 0px)';
            };
            // кадр анимации; если браузер кадры не даёт (свёрнутая вкладка, слабый ТВ) — по таймеру
            var frame = function (fn) {
                var done = false;
                var id = requestAnimationFrame(function () { if (!done) { done = true; fn(); } });
                setTimeout(function () { if (!done) { done = true; cancelAnimationFrame(id); fn(); } }, 34);
                return 1;
            };
            var tick = function () {
                st.target = Math.max(-max(), Math.min(0, st.want));
                var d = st.target - st.pos;
                if (Math.abs(d) < 0.5) {
                    st.pos = st.target;
                    st.want = st.target;
                    set(st.pos);
                    st.raf = 0;
                    body.style.transition = '';
                    // показать карточки, которые Lampa рисует по мере прокрутки, и догрузить ряды
                    try { Lampa.Layer.visible(sc); } catch (e) { }
                    try { if (sc.Scroll && sc.Scroll.onAnimateEnd) sc.Scroll.onAnimateEnd(); } catch (e) { }
                    try { if (sc.Scroll && sc.Scroll.onEnd && -st.pos >= max() - 400) sc.Scroll.onEnd(); } catch (e) { }
                    if (horiz) { self.feed(sc); if (sc.fdRows) sc.fdRows(); }
                    return;
                }
                // по времени, а не по кадрам: при редких кадрах движение не замедляется
                var t = Date.now(), dt = Math.min(100, t - (st.t || t));
                st.t = t;
                st.pos += d * (1 - Math.exp(-(dt || 16) / 90));
                set(st.pos);
                if (Date.now() - (st.vis || 0) > 120) { st.vis = Date.now(); try { Lampa.Layer.visible(sc); } catch (e) { } if (horiz) self.feed(sc); }
                st.raf = frame(tick);
            };
            if (!st.raf) { st.t = Date.now(); st.raf = frame(tick); }
        },

        // Как на телевизоре: после прокрутки страницы мышью фокус сам встаёт на ряд, который
        // оказался вверху под шапкой (на его первую карточку), а если вверху слайдер — на слайдер.
        // Страница при этом не сдвигается
        autoFocus: function () {
            try {
                var act = Lampa.Activity.active();
                var comp = act && act.component === 'main' && act.activity && act.activity.component;
                if (!comp || !comp.items || !comp.items.length) return;
                var hb = $('.fd-head')[0];
                var top = hb ? hb.getBoundingClientRect().bottom : 0;
                var h = window.innerHeight;
                var pick = -1;
                for (var i = 0; i < comp.items.length; i++) {
                    var el = comp.items[i].render(true);
                    if (!el || !el.getBoundingClientRect) continue;
                    var r = el.getBoundingClientRect();
                    if (comp.items[i].fdHero) {
                        // слайдер занимает больше половины экрана — фокус на нём
                        if (r.bottom - top > (h - top) * 0.5) { pick = i; break; }
                        continue;
                    }
                    // ряд, у которого карточки целиком под шапкой и начинаются в верхней части экрана
                    var v = el.querySelector('.card__view') || el;
                    var vr = v.getBoundingClientRect();
                    if (vr.top >= top - 10 && vr.top < h * 0.6) { pick = i; break; }
                }
                if (pick < 0) return;
                var it = comp.items[pick];
                if (Lampa.Controller.own(it) || (it.fdHero && Lampa.Controller.enabled().name === 'fd_hero')) return;
                comp.fdMouse = Date.now();
                comp.active = pick;
                if (!it.fdHero) it.last = null;
                it.toggle();
            } catch (e) { }
        },

        // Lampa дорисовывает карточки ряда по мере того, как по нему идёт фокус. При прокрутке
        // мышью фокус стоит на месте — просим её дорисовать карточки до видимой части
        feed: function (sc, force) {
            var ln = this.line(sc);
            if (!ln || !sc.Scroll || !sc.Scroll.onScroll) return;
            var cards = $(sc).find('.scroll__body').first().children('.card');
            var right = sc.getBoundingClientRect().right, vis = 0;
            cards.each(function (i) { if (this.getBoundingClientRect().left < right) vis = i; });
            var it = ln.item, keep = it.active;
            if (!force && vis + 2 < cards.length) return;
            try { it.active = Math.max(keep || 0, vis + (force ? 6 : 1)); sc.Scroll.onScroll(); } catch (e) { }
            it.active = keep;
        },

        // Шаг по ряду мышью: фокус в этот ряд (на карточку, которая сейчас активна, или первую),
        // затем на соседнюю — как кнопка пульта. false — дальше идти некуда (край ряда)
        step: function (sc, dir) {
            var ln = this.line(sc);
            if (!ln) return false;
            // Lampa рисует только первые карточки ряда — сначала просим дорисовать следующие,
            // иначе на последней нарисованной карточке ряд казался законченным
            if (dir > 0) this.feed(sc, true);
            var cards = $(sc).find('.scroll__body').first().children('.card');
            if (!cards.length) return false;
            var cur = cards.filter('.fd-cur')[0] || cards.filter('.focus')[0];
            var at = cur ? cards.index(cur) : -1;
            if (!Lampa.Controller.own(ln.item)) {
                ln.item.last = cur || cards[0];
                ln.comp.active = ln.index;
                // фокус в ряд перевела мышь — страницу к ряду не двигаем, он и так под курсором
                ln.comp.fdMouse = Date.now();
                ln.item.toggle();
                // ряд только что получил фокус — первым шагом активируем саму карточку
                if (at < 0) return true;
            }
            if ((dir > 0 && at >= cards.length - 1) || (dir < 0 && at <= 0)) return false;
            Lampa.Controller.move(dir > 0 ? 'right' : 'left');
            setTimeout(sc.fdRows, 50);
            setTimeout(sc.fdRows, 600);
            return true;
        },

        scan: function () {
            var self = this;
            $('.items-line .scroll--horizontal').each(function () {
                if (!this.fdRows) self.bind(this);
                this.fdRows();
            });
        },

        // Строка главной (Lampa), в которой лежит этот ряд
        line: function (sc) {
            try {
                var a = Lampa.Activity.active(), comp = a && a.activity && a.activity.component;
                if (!comp || !comp.items) return null;
                for (var i = 0; i < comp.items.length; i++) {
                    var el = comp.items[i].render(true);
                    if (el && el.contains && el.contains(sc)) return { comp: comp, index: i, item: comp.items[i] };
                }
            } catch (e) { }
            return null;
        },

        bind: function (sc) {
            var self = this;
            var box = $(sc).parent();
            box.addClass('fd-shelf').css('position', 'relative');
            var prev = $('<div class="fd-rarr fd-rarr--prev">' + icon('fd-arrow') + '</div>');
            var next = $('<div class="fd-rarr fd-rarr--next">' + icon('fd-arrow') + '</div>');
            box.append(prev).append(next);

            sc.fdRows = function () {
                var cards = $(sc).find('.scroll__body').first().children('.card');
                if (!cards.length) return;
                var b = sc.getBoundingClientRect();
                var f = cards[0].getBoundingClientRect(), l = cards[cards.length - 1].getBoundingClientRect();
                prev.toggleClass('on', f.left < b.left - 8);
                next.toggleClass('on', l.right > b.right + 8);
                // по центру карточки, без учёта увеличения карточки в фокусе
                var v = cards[0].querySelector('.card__view');
                if (v) {
                    var top = Math.round(cards[0].getBoundingClientRect().top - box[0].getBoundingClientRect().top + v.offsetTop + v.offsetHeight / 2);
                    if (top !== sc.fdArrTop) { sc.fdArrTop = top; prev.add(next).css('top', top + 'px'); }
                }
            };

            // стрелка — на одну карточку: фокус на соседнюю, как колесо и пульт
            var step = function (dir) { self.step(sc, dir); };
            prev.on('click', function (e) { e.stopPropagation(); step(-1); });
            next.on('click', function (e) { e.stopPropagation(); step(1); });

            // ряд сдвинулся (пульт, колесо) — обновить стрелки
            var body = sc.querySelector('.scroll__body');
            if (body) body.addEventListener('transitionend', function () { sc.fdRows(); });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Пульт: телевизионная навигация Lampa по нашей главной               */
    /* ------------------------------------------------------------------ */

    // Lampa работает в своём обычном режиме (телевизор/компьютер): фокус ведёт пульт, ряды
    // и страница едут сами. Здесь — то, чего Lampa о нашем интерфейсе не знает:
    //  • слайдер — первая «строка» главной: вниз — ряды, вверх — шапка, влево/вправо — кнопки,
    //    за краем кнопок — соседний слайд;
    //  • шапка — свои кнопки вместо кнопок Lampa;
    //  • пока фокус на первом ряду, слайдер остаётся на экране (страница не уезжает вверх);
    //  • увеличена одна карточка — в активном ряду (фокус пульта или мышь).
    var TV = {
        init: function () {
            var self = this;
            this.head();
            this.cards();
            // Главная: каждые 300 мс проверяем, что порядок строк для пульта совпадает с экраном
            setInterval(function () { self.sync(); }, 300);
        },

        main: function () {
            var a = Lampa.Activity.active();
            if (!a || a.component !== 'main' || !a.activity) return null;
            return a.activity.component || null;
        },

        // --- Строка «слайдер» для пульта
        heroItem: function (comp, hero) {
            var self = this;
            return {
                fdHero: true,
                hero: hero,
                render: function (js) { return js ? hero[0] : hero; },
                toggle: function () { self.heroToggle(comp, hero); },
                destroy: function () { }
            };
        },

        heroButtons: function (hero) {
            return hero.find('.mobui-hero__slide.on .fd-hero__btns > .selector').filter(function () {
                return this.offsetWidth > 0;
            });
        },

        heroToggle: function (comp, hero) {
            var self = this;
            var slideOf = function () { return hero.find('.mobui-hero__slide.on'); };
            var pick = function (i) {
                var b = self.heroButtons(hero);
                if (!b.length) return;
                i = Math.max(0, Math.min(b.length - 1, i));
                hero.data('fdBtn', i);
                Lampa.Controller.collectionSet(slideOf());
                Lampa.Controller.collectionFocus(b[i], slideOf());
            };
            Lampa.Controller.add('fd_hero', {
                toggle: function () {
                    pick(hero.data('fdBtn') || 0);
                    // страница — в самый верх, слайдер целиком на экране
                    try { comp.scroll.update(hero[0]); } catch (e) { }
                },
                left: function () {
                    var i = hero.data('fdBtn') || 0;
                    if (i > 0) pick(i - 1);
                    else { Hero.go(hero, (hero.data('index') || 0) - 1); setTimeout(function () { pick(0); }, 30); }
                },
                right: function () {
                    var i = hero.data('fdBtn') || 0, n = self.heroButtons(hero).length;
                    if (i < n - 1) pick(i + 1);
                    else { Hero.go(hero, (hero.data('index') || 0) + 1); setTimeout(function () { pick(i); }, 30); }
                },
                up: function () { Lampa.Controller.toggle('head'); },
                down: function () { window.fdVert = Date.now(); comp.emit('down'); },
                back: function () { comp.emit('back'); }
            });
            Lampa.Controller.toggle('fd_hero');
        },

        // Слайд сменился сам (автопрокрутка), а фокус на слайдере — переносим на ту же кнопку
        heroSlide: function (hero) {
            try {
                var en = Lampa.Controller.enabled();
                if (!en || en.name !== 'fd_hero') return;
                var b = this.heroButtons(hero), i = Math.min(hero.data('fdBtn') || 0, b.length - 1);
                if (i < 0) return;
                Lampa.Controller.collectionSet(hero.find('.mobui-hero__slide.on'));
                Lampa.Controller.collectionFocus(b[i], hero.find('.mobui-hero__slide.on'));
            } catch (e) { }
        },

        // Порядок строк для пульта = порядок на экране: слайдер, «Продолжить просмотр», ряды.
        // Скрытый ряд-источник слайдера — пропускаем
        // Пульт: при переходе в ряд вверх/вниз фокус — на его первую карточку (ряд едет в начало).
        // После возврата со страницы фильма фокус остаётся там, где был
        firstCard: function (comp) {
            if (!window.fdVertBound) {
                window.fdVertBound = true;
                document.addEventListener('keydown', function (e) {
                    var c = e.keyCode;
                    if (c === 38 || c === 40) window.fdVert = Date.now();
                }, true);
            }
            (comp.items || []).forEach(function (it) {
                if (it.fdHero || it.fdFirst) return;
                it.fdFirst = true;
                var orig = it.toggle;
                it.toggle = function () {
                    if (Date.now() - (window.fdVert || 0) < 400) it.last = null;
                    return orig.apply(this, arguments);
                };
            });
        },

        sync: function () {
            var comp = this.main();
            if (!comp || !comp.items || !comp.scroll) return;
            var hero = $(comp.scroll.render(true)).find('.mobui-hero:not(.mobui-hero--wait)').first();
            var items = comp.items;
            var cur = items[comp.active];

            var list = items.filter(function (it) { return !it.fdHero; });
            var vis = list.filter(function (it) {
                var el = it.render(true);
                return el && !$(el).hasClass('mobui-hero-source') && el.isConnected;
            });
            vis.sort(function (a, b) {
                var x = a.render(true), y = b.render(true);
                return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
            });
            var hidden = list.filter(function (it) { return vis.indexOf(it) < 0; });

            var head = [];
            if (hero.length) {
                var hi = items.filter(function (it) { return it.fdHero && it.hero[0] === hero[0]; })[0];
                head.push(hi || this.heroItem(comp, hero));
            }
            // скрытые строки — в конец, до них пульт не доходит (вниз упирается в последний видимый)
            var next = head.concat(vis);
            var same = next.length === items.length - hidden.length && next.every(function (it, i) { return items[i] === it; });
            this.firstCard(comp);
            if (same && !hidden.length) return;

            var keep = hidden.filter(function (it) { return !it.fdHero; });
            comp.items.length = 0;
            Array.prototype.push.apply(comp.items, next);
            // Строки, которые нельзя выбрать, держим вне списка, но не теряем — Lampa их удалит сама
            comp.fdHidden = keep;
            var ni = comp.items.indexOf(cur);
            comp.active = ni >= 0 ? ni : 0;

            // Только открыли главную и ещё ничего не нажимали — фокус на слайдер
            if (hero.length && !comp.fdStarted) {
                comp.fdStarted = true;
                this.wrapScroll(comp, hero);
                var en = Lampa.Controller.enabled();
                if (en && (en.name === 'items_line' || en.name === 'content')) { comp.active = 0; comp.items[0].toggle(); }
            }
        },

        // Пока фокус на первом ряду под слайдером и они вместе помещаются на экран —
        // страница остаётся вверху, слайдер виден
        wrapScroll: function (comp, hero) {
            var sc = comp.scroll;
            if (sc.fdWrapped) return;
            sc.fdWrapped = true;
            var orig = sc.update;
            sc.update = function (elem, tocenter) {
                if (Date.now() - (comp.fdMouse || 0) < 400) return;
                try {
                    var el = elem instanceof jQuery ? elem[0] : elem;
                    var first = comp.items[1] && comp.items[1].render(true);
                    if (el && first && el === first && hero[0].isConnected) {
                        var bottom = first.offsetTop + first.offsetHeight - hero[0].offsetTop;
                        var h = sc.render(true).offsetHeight;
                        if (bottom <= h) return orig.call(sc, hero[0]);
                    }
                    // Остальные строки Lampa ставит к самому верху — под шапку; сдвигаем на её высоту
                    if (el && !tocenter && el.getBoundingClientRect) {
                        var hb = $('.fd-head')[0];
                        var hh = hb ? hb.getBoundingClientRect().bottom + hb.getBoundingClientRect().height * 0.3 : 0;
                        var proxy = {
                            getBoundingClientRect: function () { var r = el.getBoundingClientRect(); return { top: r.top - hh, left: r.left, bottom: r.bottom - hh, right: r.right, width: r.width, height: r.height }; },
                            offsetHeight: el.offsetHeight,
                            offsetWidth: el.offsetWidth
                        };
                        return orig.call(sc, proxy);
                    }
                } catch (e) { }
                return orig.call(sc, elem, tocenter);
            };
        },

        // --- Шапка: свой контроллер на наши кнопки (кнопки Lampa в шапке спрятаны)
        head: function () {
            var list = function () {
                return $('.fd-head .selector').filter(function () { return this.offsetWidth > 0; });
            };
            var at = 0;
            var pick = function (i) {
                var b = list();
                if (!b.length) return;
                at = Math.max(0, Math.min(b.length - 1, i));
                Lampa.Controller.collectionSet($('.fd-head'));
                Lampa.Controller.collectionFocus(b[at], $('.fd-head'));
            };
            Lampa.Controller.add('head', {
                toggle: function () { pick(at); },
                left: function () { if (at > 0) pick(at - 1); },
                right: function () { if (at < list().length - 1) pick(at + 1); },
                down: function () { Lampa.Controller.toggle('content'); },
                up: function () { },
                back: function () { Lampa.Controller.toggle('content'); }
            });
        },

        // --- Увеличенная карточка: одна на экране — в активном ряду, где сейчас фокус пульта
        // или мышь. Мышь ушла из ряда — в нём ничего не увеличено
        cards: function () {
            var mark = function (card) {
                $('.items-line .card.fd-cur').not(card).removeClass('fd-cur');
                $(card).addClass('fd-cur');
            };
            // Lampa ставит фокус классом focus (пульт, колесо, мышь) — следим за классом
            try {
                new MutationObserver(function (list) {
                    for (var i = 0; i < list.length; i++) {
                        var el = list[i].target;
                        if (el.classList && el.classList.contains('focus') && el.classList.contains('card') && !el.classList.contains('fd-cur') && el.closest('.items-line')) mark(el);
                    }
                }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
            } catch (e) { }
            // фокус ушёл из рядов (на слайдер, в шапку) — увеличенных карточек нет
            try {
                Lampa.Controller.listener.follow('toggle', function (e) {
                    if (e.name !== 'items_line') $('.items-line .card.fd-cur').removeClass('fd-cur');
                });
            } catch (e) { }
            // Эффект Apple TV для мыши: карточка под курсором наклоняется к нему (до 8°),
            // по ней скользит блик. С пульта — просто увеличение
            var tilt = function (view, e) {
                var r = view.getBoundingClientRect();
                var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                x = Math.max(0, Math.min(1, x)); y = Math.max(0, Math.min(1, y));
                view.style.setProperty('--fd-ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
                view.style.setProperty('--fd-rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
                view.style.setProperty('--fd-gx', (x * 100).toFixed(1) + '%');
                view.style.setProperty('--fd-gy', (y * 100).toFixed(1) + '%');
                var dist = Math.min(1, Math.sqrt((x - 0.5) * (x - 0.5) + (y - 0.5) * (y - 0.5)) * 1.6);
                view.style.setProperty('--fd-go', (0.12 + dist * 0.28).toFixed(2));
                if (!view.querySelector('.fd-glare')) $(view).append('<div class="fd-glare"></div>');
                view.classList.add('fd-tilt');
            };
            var flat = function (view) {
                view.classList.remove('fd-tilt');
                view.style.removeProperty('--fd-rx');
                view.style.removeProperty('--fd-ry');
            };
            var pending = null;
            // слушаем в фазе захвата: Lampa сама может остановить mousemove
            var lastView = null;
            document.addEventListener('mousemove', function (ev) {
                var view = ev.target && ev.target.closest ? ev.target.closest('.items-line .card .card__view') : null;
                if (lastView && lastView !== view) { flat(lastView); lastView = null; }
                if (!view) return;
                lastView = view;
                if (pending) { pending.view = view; pending.ev = ev; return; }
                pending = { view: view, ev: ev };
                requestAnimationFrame(function () { var p = pending; pending = null; if (p) tilt(p.view, p.ev); });
                setTimeout(function () { var p = pending; pending = null; if (p) tilt(p.view, p.ev); }, 40);
            }, true);

            $(document).on('mouseleave', '.items-line .fd-shelf', function () {
                var en = Lampa.Controller.enabled();
                if (!en || en.name !== 'items_line') $(this).find('.card.fd-cur').removeClass('fd-cur');
                else $(this).find('.card.fd-cur').not('.focus').removeClass('fd-cur');
            });
        }
    };

    /* ------------------------------------------------------------------ */
    /* Запуск                                                              */
    /* ------------------------------------------------------------------ */

    // Fluidity Desktop работает только на компьютере. Настоящий телефон определяем до того,
    // как подменим проверку Lampa (см. boot): после подмены Lampa везде считает экран телефонным
    var REAL_PHONE = null;
    function realPhone() {
        if (REAL_PHONE === null) {
            var m = false;
            try { m = Lampa.Platform.screen('mobile'); } catch (e) { }
            REAL_PHONE = !!(m || (window.innerWidth <= 600 && ('ontouchstart' in window)));
        }
        return REAL_PHONE;
    }
    // Модули Fluidity спрашивают «это телефонный вид?» — на компьютере с плагином ответ «да»
    function isMobile() { return !realPhone(); }

    function start() {
        if (window.fldesk_started) return;
        window.fldesk_started = true;

        Lampa.Manifest && Lampa.Manifest.plugins && Lampa.Manifest.plugins.push && Lampa.Manifest.plugins.push({ type: 'other', name: 'Fluidity Desktop', version: VERSION });

        if (realPhone()) {
            console.log('Fluidity Desktop', 'phone screen, skip');
            return;
        }

        $('head').append('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Roboto+Mono:wght@400;500;700&display=swap">');
        $('head').append('<style id="mobui-style">' + CSS + '</style>');

        document.body.classList.add('mobui');
        Wheel.scale();

        // Z01 в «новом» виде рисует серии своей разметкой (mo-tile), которую наша страница онлайна
        // не понимает. Пока работает Fluidity, Z01 читает «классический» вид — сохранённую
        // настройку не трогаем: без Fluidity у него снова будет свой новый вид
        try {
            var sget = Lampa.Storage.get;
            Lampa.Storage.get = function (name) {
                if (name === 'z01_ui_mode') return 'classic';
                return sget.apply(this, arguments);
            };
        } catch (e) { }

        Continue.register();

        StatusBar.init();

        // Встроенный плеер Lampa: наши шапка и табы над ним не нужны
        try {
            var setOpen = function (open) {
                var was = document.body.classList.contains('mobui-player-open');
                document.body.classList.toggle('mobui-player-open', !!open);
                try { StatusBar.player(open); } catch (e) { }
                // Вышли из плеера (часто уже в другой ориентации) — пересчитать раскладку страницы,
                // иначе трейлер остаётся с отступом, посчитанным для повёрнутого экрана
                if (was && !open) [0, 300, 800].forEach(function (ms) {
                    setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) { } }, ms);
                });
            };
            var syncPlayer = function () {
                var open = false;
                try { open = Lampa.Player.opened(); } catch (e) { }
                setOpen(open);
            };
            Lampa.Player.listener.follow('start', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('ready', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('destroy', function () { setTimeout(syncPlayer, 0); });
        } catch (e) { }

        var parts = [TapGuard, MainScroll, CardPress, MarkSeen, Autoplay, Favorites, SelectBox, PersonRow, Bg, Header, Notify, TabBar, Drawer, Profiles, Quality, Feed, Cards, Hero, Settings, Search, RelSource, CardActions, TapWatch, Online, Kino, TrailerMute, Wheel, Rows, TV];

        parts.forEach(function (part) {
            try { part.init(); }
            catch (e) { console.error('Fluidity Desktop', 'init error', e); }
        });

        console.log('Fluidity Desktop', 'started', VERSION);
    }


    function boot() {
        if (!window.Lampa || !Lampa.Listener) return setTimeout(boot, 200);

        // Lampa остаётся в своём обычном режиме (телевизор/компьютер): фокус ведёт пульт,
        // мышь и колесо — как в самой Lampa. Подстройки под пульт — в модуле TV

        try {
            if (isMobile()) {
                // Тёмный цвет фона сразу при загрузке: iOS красит им область статус-бара
                document.documentElement.style.backgroundColor = StatusBar.color;
                if (document.body) document.body.style.backgroundColor = StatusBar.color;
                StatusBar.fixGap();
                Continue.register();
            }
        } catch (e) { }

        if (window.appready) start();
        else {
            Lampa.Listener.follow('app', function (e) {
                if (e.type === 'ready') start();
            });
        }
    }

    boot();
})();
