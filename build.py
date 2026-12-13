#!/usr/bin/env python3
"""Собирает fluidity-desktop.js из src/: иконки (SVG из Figma) + стили + код (src/js/*.js по порядку)."""
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')

# Иконки, у которых цвет задаётся из CSS (активное/неактивное состояние)
CURRENT_COLOR = ('tab-', 'm-')


def clean_svg(name, svg):
    svg = re.sub(r'\s(preserveAspectRatio|overflow|style)="[^"]*"', '', svg)
    # id нужны только маскам (на них ссылается mask="url(#...)"), остальные убираем
    svg = re.sub(r'<(?!mask\b)([a-zA-Z]+)([^>]*?)\sid="[^"]*"', r'<\1\2', svg)
    svg = re.sub(r'\sclip-path="[^"]*"', '', svg)
    svg = re.sub(r'<defs>.*?</defs>', '', svg, flags=re.S)
    svg = re.sub(r'>\s+<', '><', svg.strip())
    if name.startswith(CURRENT_COLOR):
        svg = re.sub(r'stroke="(white|#292929)"', 'stroke="currentColor"', svg)
        svg = re.sub(r'\sstroke-opacity="[^"]*"', '', svg)
    return svg


# README → раздел «What's New»: номер версии и последние записи CHANGELOG того же языка.
# Обновляется при каждой сборке, вручную не правится
WHATS_NEW = {
    'README.md': ('CHANGELOG.md', "What's New", 'Current version:', 'Full history: [CHANGELOG.md](CHANGELOG.md).'),
    'README.uk.md': ('CHANGELOG.uk.md', 'Що нового', 'Поточна версія:', 'Уся історія — у [CHANGELOG.uk.md](CHANGELOG.uk.md).'),
    'README.ru.md': ('CHANGELOG.ru.md', 'Что нового', 'Текущая версия:', 'Вся история — в [CHANGELOG.ru.md](CHANGELOG.ru.md).'),
}
WHATS_NEW_ENTRIES = 3


def whats_new(version):
    for readme, (changelog, title, ver_word, more) in WHATS_NEW.items():
        rp, cp = os.path.join(ROOT, readme), os.path.join(ROOT, changelog)
        if not (os.path.exists(rp) and os.path.exists(cp)):
            continue
        with open(cp, encoding='utf-8') as fh:
            log = fh.read()
        # записи вида «**0.3.52**» или «**0.3.50–0.3.51**» со списком под ними
        blocks = re.findall(r'(\*\*\d[^*\n]*\*\*\n(?:- .*\n?)+)', log)
        body = '\n'.join(b.rstrip() + '\n' for b in blocks[:WHATS_NEW_ENTRIES])
        section = ('<!-- whats-new:start -->\n## %s\n\n%s **%s**\n\n%s\n%s\n<!-- whats-new:end -->'
                   % (title, ver_word, version, body, more))
        with open(rp, encoding='utf-8') as fh:
            md = fh.read()
        if '<!-- whats-new:start -->' in md:
            md = re.sub(r'<!-- whats-new:start -->.*?<!-- whats-new:end -->', lambda _: section, md, flags=re.S)
        else:
            # перед «Установкой» — первый раздел ## после вступления
            md = re.sub(r'\n## ', lambda _: '\n' + section + '\n\n## ', md, count=1)
        with open(rp, 'w', encoding='utf-8') as fh:
            fh.write(md)


def main():
    icons = {}
    icon_dir = os.path.join(SRC, 'icons')
    for f in sorted(os.listdir(icon_dir)):
        if f.endswith('.svg'):
            name = f[:-4]
            with open(os.path.join(icon_dir, f), encoding='utf-8') as fh:
                icons[name] = clean_svg(name, fh.read())

    with open(os.path.join(SRC, 'style.css'), encoding='utf-8') as fh:
        css = fh.read()
    # Стили компьютера — поверх мобильных. Размеры пишутся в пикселях макета 2560:
    # dk(32px) → calc(32px * var(--dk)), где --dk = ширина окна / 2560 (интерфейс резиновый)
    with open(os.path.join(SRC, 'desk.css'), encoding='utf-8') as fh:
        desk = fh.read()
    desk = re.sub(r'dk\((-?[\d.]+px)\)', r'calc(\1 * var(--dk, 1))', desk)
    css += '\n' + desk
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'\s+', ' ', css)
    css = re.sub(r'\s*([{};,>])\s*', r'\1', css).strip()

    # Код разбит по модулям в src/js/ — склеиваются по порядку имён (00-…, 01-…)
    js_dir = os.path.join(SRC, 'js')
    js = ''
    for f in sorted(os.listdir(js_dir)):
        if f.endswith('.js'):
            with open(os.path.join(js_dir, f), encoding='utf-8') as fh:
                js += fh.read()

    js = js.replace('/*@ICONS@*/{}', json.dumps(icons, ensure_ascii=False))
    js = js.replace("/*@CSS@*/''", json.dumps(css, ensure_ascii=False))

    with open(os.path.join(ROOT, 'fluidity-desktop.js'), 'w', encoding='utf-8') as fh:
        fh.write(js)
    print('fluidity-desktop.js: %d bytes, %d icons' % (len(js), len(icons)))

    m = re.search(r"VERSION = '([^']+)'", js)
    if m:
        whats_new(m.group(1))


if __name__ == '__main__':
    main()
