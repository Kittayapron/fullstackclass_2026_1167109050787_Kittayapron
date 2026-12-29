(() => {
  const initializeEmojis = () => {
    document.querySelectorAll('.squish-emoji').forEach((button) => {
      if (button.dataset.bgBound === 'true') {
        return;
      }

      button.dataset.bgBound = 'true';
      let holdTimer = null;

      const startSquish = (event) => {
        event.stopPropagation();
        button.classList.remove('is-popping');
        button.classList.add('is-squishing');
        clearTimeout(holdTimer);
      };

      const releaseSquish = () => {
        if (!button.classList.contains('is-squishing')) {
          return;
        }

        button.classList.remove('is-squishing');
        button.classList.add('is-popping');
        spawnSparkle(button);
        holdTimer = setTimeout(() => button.classList.remove('is-popping'), 260);
      };

      button.addEventListener('pointerdown', startSquish);
      button.addEventListener('pointerup', releaseSquish);
      button.addEventListener('pointercancel', releaseSquish);
      button.addEventListener('pointerleave', releaseSquish);
    });
  };

  function spawnSparkle(element) {
    const rect = element.getBoundingClientRect();
    const spark = document.createElement('span');
    spark.textContent = ['✨', '💗', '⭐'][Math.floor(Math.random() * 3)];
    spark.style.cssText = `
      position: fixed;
      left: ${rect.left + rect.width / 2}px;
      top: ${rect.top + 6}px;
      transform: translate(-50%, 0);
      font-size: 16px;
      pointer-events: none;
      z-index: 3;
      transition: transform 650ms ease-out, opacity 650ms ease-out;
    `;
    document.body.appendChild(spark);

    requestAnimationFrame(() => {
      spark.style.transform = 'translate(-50%, -36px) scale(1.25)';
      spark.style.opacity = '0';
    });

    setTimeout(() => spark.remove(), 700);
  }

  initializeEmojis();
  setTimeout(initializeEmojis, 300);
  setTimeout(initializeEmojis, 1000);
})();
