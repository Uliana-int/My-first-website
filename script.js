document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('myVideo');
  const playPauseBtn = document.getElementById('playPauseBtn');

  playPauseBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      playPauseBtn.textContent = "⏸"; // Меняем на символ паузы
      playPauseBtn.style.color = "#FF6B35"; // Оранжевый цвет
    } else {
      video.pause();
      playPauseBtn.textContent = "▶"; // Меняем на символ воспроизведения
      playPauseBtn.style.color = "#FF6B35"; // Оранжевый цвет
    }
  });

  // Обновляем иконку, если видео закончилось
  video.addEventListener('ended', () => {
    playPauseBtn.textContent = "▶";
  });
});


document.addEventListener('DOMContentLoaded', function() {
  const track = document.querySelector('.feedback-track');
  const cards = document.querySelectorAll('.feedback-card');
  const indicators = document.querySelectorAll('.indicator');
  const cardWidth = cards[0].offsetWidth + 20; // ширина карточки + margin
  let currentIndex = 0;

  // Функция для обновления состояния карусели
  function updateCarousel() {
    // Перемещаем трек
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    
    // Обновляем активные классы карточек
    cards.forEach((card, index) => {
      if (index === currentIndex) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
    
    // Обновляем активные индикаторы
    indicators.forEach((indicator, index) => {
      if (index === currentIndex) {
        indicator.classList.add('active');
      } else {
        indicator.classList.remove('active');
      }
    });
  }

  // Обработчики кликов по индикаторам
  indicators.forEach(indicator => {
    indicator.addEventListener('click', function() {
      currentIndex = parseInt(this.getAttribute('data-index'));
      updateCarousel();
    });
  });

  // Инициализация
  updateCarousel();
});