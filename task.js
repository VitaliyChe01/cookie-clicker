const cookie = document.getElementById('cookie');
const clickCounter = document.getElementById('clicker__counter');
const speedCounter = document.getElementById('clicker__speed');

let clickCount = 0;
let lastClickTime = null;
let lastSpeed = 0;

const minSize = 150;
const maxSize = 250;
let isGrowing = true;

function updateCookieSize() {
  // Получаем текущие размеры
  let currentWidth = parseInt(cookie.style.width) || 200;
  let currentHeight = parseInt(cookie.style.height) || 200;
  
  if (isGrowing) {
    currentWidth += 20;
    currentHeight += 20;
  } else {
    currentWidth -= 20;
    currentHeight -= 20;
  }
  
  if (currentWidth >= maxSize) {
    isGrowing = false;
  } else if (currentWidth <= minSize) {
    isGrowing = true;
  }
  
  cookie.style.width = currentWidth + 'px';
  cookie.style.height = currentHeight + 'px';
}

function updateSpeed() {
  const currentTime = Date.now();
  
  if (lastClickTime !== null) {
    const timeDiff = (currentTime - lastClickTime) / 1000;
    
    if (timeDiff > 0) {
      lastSpeed = Math.round((1 / timeDiff) * 100) / 100; // Округляем до 2 знаков
    }
  } else {
    lastSpeed = 0;
  }
  
  lastClickTime = currentTime;
  
  speedCounter.textContent = lastSpeed.toFixed(1);
}

cookie.addEventListener('click', function() {
  clickCount += 1;
  clickCounter.textContent = clickCount;
  
  updateCookieSize();
  
  updateSpeed();
});