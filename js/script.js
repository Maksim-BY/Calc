(function () {
  'use strict';

  const form = document.getElementById('cubeForm');
  const resultEl = document.getElementById('result');
  const valueEl = document.getElementById('resultValue');
  const subEl = document.getElementById('resultSub');

  // Аккуратный формат чисел с разделителями и округлением
  function formatNumber(num) {
    if (!isFinite(num)) return '—';
    if (num === 0) return '0';
    const abs = Math.abs(num);
    let digits = 2;
    if (abs >= 1000) digits = 2;
    else if (abs >= 1) digits = 3;
    else digits = 4;
    return num.toLocaleString('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: digits
    });
  }

  function showResult(volume, length, width, height) {
    resultEl.classList.remove('is-empty');
    valueEl.textContent = formatNumber(volume) + ' м³';
    subEl.textContent =
      length + ' × ' + width + ' × ' + height + ' м';
  }

  function showEmpty(msg) {
    resultEl.classList.add('is-empty');
    valueEl.textContent = '—';
    subEl.textContent = msg;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const length = parseFloat(document.getElementById('length').value);
    const width  = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);

    if (
      !isFinite(length) || length <= 0 ||
      !isFinite(width)  || width  <= 0 ||
      !isFinite(height) || height <= 0
    ) {
      showEmpty('введите положительные значения');
      return;
    }

    const volume = length * width * height;
    showResult(volume, length, width, height);
  });

  form.addEventListener('reset', function () {
    setTimeout(function () {
      showEmpty('заполни все поля');
    }, 0);
  });

  // Стартовое состояние
  showEmpty('заполни все поля');
})();