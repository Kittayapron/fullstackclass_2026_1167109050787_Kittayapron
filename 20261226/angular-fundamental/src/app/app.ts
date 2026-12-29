import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculationHistory } from './calculation-history/calculation-history';
import { CalculationResult } from '../model/calculation';

@Component({
  imports: [FormsModule, CalculationHistory],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  firstNumber: number | null = null;
  operator = '';
  secondNumber: number | null = null;
  errorMessage = '';
  results: CalculationResult[] = [];
  private starCanvas: HTMLCanvasElement | null = null;
  private starContext: CanvasRenderingContext2D | null = null;
  private starFrameId = 0;
  private starTimerId = 0;
  private emojiStarTimerId = 0;
  private readonly emojiStars = new Set<HTMLElement>();
  private stars: { x: number; y: number; len: number; speedX: number; speedY: number; alpha: number; radius: number }[] = [];
  private readonly maxStars = 5;
  private readonly resizeHandler = () => this.resizeStarCanvas();

  ngAfterViewInit(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.scheduleEmojiStar();

    this.starCanvas = document.querySelector<HTMLCanvasElement>('#gentle-star-rain');
    if (!this.starCanvas) {
      return;
    }

    this.starContext = this.starCanvas.getContext('2d');
    this.resizeStarCanvas();
    window.addEventListener('resize', this.resizeHandler);
    this.spawnStar();
    this.scheduleNextStar();
    this.animateStars();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.starFrameId);
    window.clearTimeout(this.starTimerId);
    window.clearTimeout(this.emojiStarTimerId);
    for (const star of this.emojiStars) {
      star.getAnimations().forEach((animation) => animation.cancel());
      star.remove();
    }
    this.emojiStars.clear();
    window.removeEventListener('resize', this.resizeHandler);
  }

  private scheduleEmojiStar(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const delay = 1600 + Math.random() * 1200;
    this.emojiStarTimerId = window.setTimeout(() => {
      this.spawnEmojiStar();
      this.scheduleEmojiStar();
    }, delay);
  }

  private spawnEmojiStar(): void {
    if (this.emojiStars.size >= 8) {
      return;
    }

    const layer = document.querySelector<HTMLElement>('.emoji-star-rain');
    if (!layer) {
      return;
    }

    const star = document.createElement('span');
    const symbols = ['✨', '⭐', '🌟', '💫'];
    star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    star.className = 'falling-star';
    star.setAttribute('aria-hidden', 'true');

    const startX = Math.random() * window.innerWidth;
    const size = 18 + Math.random() * 16;
    const duration = 9000 + Math.random() * 4000;
    const drift = 30 + Math.random() * 90;

    star.style.left = `${startX}px`;
    star.style.fontSize = `${size}px`;
    layer.appendChild(star);
    this.emojiStars.add(star);

    const animation = star.animate(
      [
        { transform: 'translate3d(0, -48px, 0) rotate(-8deg)', opacity: 0 },
        { transform: `translate3d(${drift * 0.35}px, ${window.innerHeight * 0.25}px, 0) rotate(70deg)`, opacity: 0.82, offset: 0.18 },
        { transform: `translate3d(${drift * 0.7}px, ${window.innerHeight * 0.7}px, 0) rotate(180deg)`, opacity: 0.72, offset: 0.75 },
        { transform: `translate3d(${drift}px, ${window.innerHeight + 60}px, 0) rotate(270deg)`, opacity: 0 },
      ],
      {
        duration,
        easing: 'linear',
        fill: 'forwards',
      },
    );

    animation.onfinish = () => {
      this.emojiStars.delete(star);
      star.remove();
    };
  }

  private resizeStarCanvas(): void {
    if (!this.starCanvas) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.starCanvas.width = window.innerWidth * dpr;
    this.starCanvas.height = window.innerHeight * dpr;
    this.starCanvas.style.width = `${window.innerWidth}px`;
    this.starCanvas.style.height = `${window.innerHeight}px`;
    this.starContext?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private spawnStar(): void {
    if (this.stars.length >= this.maxStars) {
      return;
    }

    this.stars.push({
      x: Math.random() * window.innerWidth * 1.1,
      y: -24,
      len: 30 + Math.random() * 28,
      speedX: -(1.0 + Math.random() * 0.75),
      speedY: 1.8 + Math.random() * 1.2,
      alpha: 0.58 + Math.random() * 0.27,
      radius: 1.3 + Math.random() * 0.9,
    });
  }

  private scheduleNextStar(): void {
    const delay = 2400 + Math.random() * 1400;
    this.starTimerId = window.setTimeout(() => {
      this.spawnStar();
      this.scheduleNextStar();
    }, delay);
  }

  private animateStars(): void {
    if (!this.starContext) {
      return;
    }

    this.starContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = this.stars.length - 1; i >= 0; i--) {
      const star = this.stars[i];
      star.x += star.speedX;
      star.y += star.speedY;

      const tailX = star.x - star.speedX * (star.len / star.speedY);
      const tailY = star.y - star.len;
      const gradient = this.starContext.createLinearGradient(star.x, star.y, tailX, tailY);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.85, star.alpha)})`);
      gradient.addColorStop(0.55, `rgba(244, 151, 182, ${star.alpha * 0.55})`);
      gradient.addColorStop(1, 'rgba(244, 151, 182, 0)');

      this.starContext.beginPath();
      this.starContext.strokeStyle = gradient;
      this.starContext.lineWidth = star.radius;
      this.starContext.lineCap = 'round';
      this.starContext.moveTo(star.x, star.y);
      this.starContext.lineTo(tailX, tailY);
      this.starContext.stroke();

      this.starContext.save();
      this.starContext.shadowBlur = 8;
      this.starContext.shadowColor = 'rgba(255, 235, 245, 0.8)';
      this.starContext.beginPath();
      this.starContext.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      this.starContext.arc(star.x, star.y, star.radius * 1.2, 0, Math.PI * 2);
      this.starContext.fill();
      this.starContext.restore();

      if (star.y > window.innerHeight + 60 || star.x < -80) {
        this.stars.splice(i, 1);
      }
    }

    this.starFrameId = requestAnimationFrame(() => this.animateStars());
  }

  calculate(): void {
    this.errorMessage = '';
    this.operator = this.operator.trim();

    if (this.firstNumber === null || this.secondNumber === null) {
      this.errorMessage = 'กรุณากรอกตัวเลขทั้งสองตัว';
      return;
    }

    if (!['+', '-', '*', '/'].includes(this.operator)) {
      this.errorMessage = 'กรุณากรอก Operator ได้แก่ +, -, *, หรือ /';
      return;
    }

    if (this.operator === '/' && this.secondNumber === 0) {
      this.errorMessage = 'ไม่สามารถหารด้วยศูนย์ได้';
      return;
    }

    let result = 0;
    switch (this.operator) {
      case '+':
        result = this.firstNumber + this.secondNumber;
        break;
      case '-':
        result = this.firstNumber - this.secondNumber;
        break;
      case '*':
        result = this.firstNumber * this.secondNumber;
        break;
      case '/':
        result = this.firstNumber / this.secondNumber;
        break;
    }

    this.results = [
      ...this.results,
      {
        id: this.results.length + 1,
        firstNumber: this.firstNumber,
        operator: this.operator as '+' | '-' | '*' | '/',
        secondNumber: this.secondNumber,
        result,
      },
    ];
  }
}
