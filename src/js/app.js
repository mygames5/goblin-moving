import goblinImage from '../img/goblin.png';

document.addEventListener('DOMContentLoaded', () => {
  const cells = document.querySelectorAll('.cell');
  
  // создаю картинку гоблина через код
  const goblin = document.createElement('img');
  goblin.src = goblinImage;
  goblin.classList.add('goblin');

  let currentIndex = -1; // запоминаю где гоблин сейчас чтобы он не топтался на месте

  function moveGoblin() {
    let randomIndex;
    
    // выбираю случайную клетку пока она не будет отличаться от текущей
    do {
      randomIndex = Math.floor(Math.random() * cells.length);
    } while (randomIndex === currentIndex);

    // перекидываю гоблина в новую ячейку
    cells[randomIndex].appendChild(goblin);
    
    currentIndex = randomIndex;
  }

  // ставлю гоблина на поле при запуске
  moveGoblin();

  // запускаю бесконечный цикл прыжков раз в секунду
  setInterval(moveGoblin, 1000);
});