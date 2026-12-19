/*
 * Theme switch for /play.html: Paper (original look), Green or Amber terminal.
 *
 * Only touches the page around the interpreter; the Inform game and Quixe are
 * unmodified. Load it in <head> so the theme applies before the first paint.
 */
(function () {
  'use strict';

  var DEFAULT_THEME = 'green';        // 'paper', 'green' or 'amber'
  var STORAGE_KEY = 'quotient-theme';
  var THEMES = { paper: 'Paper', green: 'Green', amber: 'Amber' };

  var root = document.documentElement;
  var current = DEFAULT_THEME;
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.hasOwnProperty(saved)) current = saved;
  } catch (e) { /* storage blocked: use the default */ }

  function setClasses() {
    root.classList.toggle('term', current !== 'paper');
    root.classList.toggle('term-amber', current === 'amber');
  }

  // Quixe measures its fonts on window resize, so this makes it lay the
  // text out again for the new font without disturbing the game.
  function remeasure() {
    window.dispatchEvent(new Event('resize'));
  }

  function whenFontReady(callback) {
    if (current === 'paper' || !document.fonts) return callback();
    document.fonts.load('20px VT323').then(callback, callback);
  }

  setClasses();

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function letters(s) {
    return s.split('').map(function (c) { return [c, 'Key' + c]; });
  }

  function buildKeyboard() {
    // [label, KeyboardEvent.code]; multi-letter labels are drawn wider.
    var rows = [
      [['ESC', 'Escape']].concat('1234567890'.split('').map(function (c) {
        return [c, 'Digit' + c];
      }), [['-', 'Minus'], ['=', 'Equal'], ['DEL', 'Backspace']]),
      [['TAB', 'Tab']].concat(letters('QWERTYUIOP'),
        [['[', 'BracketLeft'], [']', 'BracketRight'], ['\\', 'Backslash']]),
      [['CTRL', 'ControlLeft']].concat(letters('ASDFGHJKL'),
        [[';', 'Semicolon'], ["'", 'Quote'], ['RETURN', 'Enter']]),
      [['SHIFT', 'ShiftLeft']].concat(letters('ZXCVBNM'),
        [[',', 'Comma'], ['.', 'Period'], ['/', 'Slash'], ['SHIFT', 'ShiftRight']]),
      [['', 'Space']]
    ];
    var keys = {};
    var board = el('div', 'term-keys');
    rows.forEach(function (row) {
      var line = el('div', 'term-row');
      row.forEach(function (k) {
        var key = el('span', 'term-key' + (k[0].length > 1 ? ' wide' : ''), k[0]);
        keys[k[1]] = key;
        line.appendChild(key);
      });
      board.appendChild(line);
    });

    function releaseAll() {
      for (var code in keys) keys[code].classList.remove('down');
    }

    // Capture phase, because the interpreter swallows some key events.
    window.addEventListener('keydown', function (ev) {
      if (keys.hasOwnProperty(ev.code)) keys[ev.code].classList.add('down');
    }, true);
    window.addEventListener('keyup', function (ev) {
      if (ev.key === 'Meta') releaseAll();   // macOS drops keyups while Cmd is held
      else if (keys.hasOwnProperty(ev.code)) keys[ev.code].classList.remove('down');
    }, true);
    window.addEventListener('blur', releaseAll);
    return board;
  }

  function buildShell() {
    var shell = el('div', 'term-shell');
    shell.setAttribute('aria-hidden', 'true');
    shell.appendChild(el('div', 'term-case'));
    shell.appendChild(el('div', 'term-glass'));
    shell.appendChild(el('div', 'term-scan'));

    var plate = el('div', 'term-plate');
    plate.appendChild(el('span', 'term-led'));
    plate.appendChild(el('span', 'term-name', 'QUOTIENT QT-100'));
    plate.appendChild(el('span', 'term-tag', 'COMPUTER LAB / TERMINAL 07'));
    shell.appendChild(plate);

    shell.appendChild(buildKeyboard());
    return shell;
  }

  function buildSwitch() {
    var bar = el('div', 'theme-switch');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Display theme');

    // The sidebar (and its Home link) is hidden in terminal mode.
    // CanHaveInputFocus tells GlkOte not to grab keystrokes from these controls.
    var home = el('a', 'term-home CanHaveInputFocus', 'Home');
    home.href = '/game/';
    bar.appendChild(home);

    var buttons = {};

    function refresh() {
      for (var name in buttons) {
        buttons[name].setAttribute('aria-pressed', String(name === current));
      }
    }

    function choose(name) {
      current = name;
      try { localStorage.setItem(STORAGE_KEY, name); } catch (e) { /* ignore */ }
      setClasses();
      refresh();
      whenFontReady(remeasure);
    }

    Object.keys(THEMES).forEach(function (name) {
      var button = el('button', 'CanHaveInputFocus', THEMES[name]);
      button.type = 'button';
      button.addEventListener('click', function (ev) {
        choose(name);
        // Mouse users go straight back to typing; keyboard users keep their place.
        var input = document.querySelector('#windowport .Input');
        if (ev.detail && input) input.focus();
      });
      buttons[name] = button;
      bar.appendChild(button);
    });

    refresh();
    return bar;
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.body.appendChild(buildShell());
    document.body.appendChild(buildSwitch());
  });

  // First visit: the font may arrive after Quixe has measured the page.
  window.addEventListener('load', function () { whenFontReady(remeasure); });
})();
