import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  currentSlide = 0;
  totalSlides = 4;
  isAnimating = false;
  slides = [0, 1, 2, 3];
  touchStartY = 0;
  touchEndY = 0;

  goToSlide(index: number) {
    if (index < 0 || index >= this.totalSlides || this.isAnimating) return;
    this.isAnimating = true;
    this.currentSlide = index;
    // Lock animations during the CSS 1s transition
    setTimeout(() => { this.isAnimating = false; }, 1200);
  }

  @HostListener('window:wheel', ['$event'])
  onWheel(e: WheelEvent) {
    if (this.isAnimating) return;
    const direction = Math.sign(e.deltaY);
    if (direction > 0 && this.currentSlide < this.totalSlides - 1) {
      this.goToSlide(this.currentSlide + 1);
    } else if (direction < 0 && this.currentSlide > 0) {
      this.goToSlide(this.currentSlide - 1);
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (this.isAnimating) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      if (this.currentSlide < this.totalSlides - 1) {
        e.preventDefault();
        this.goToSlide(this.currentSlide + 1);
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      if (this.currentSlide > 0) {
        e.preventDefault();
        this.goToSlide(this.currentSlide - 1);
      }
    }
  }

  @HostListener('window:touchstart', ['$event'])
  onTouchStart(e: TouchEvent) {
    this.touchStartY = e.changedTouches[0].screenY;
  }

  @HostListener('window:touchend', ['$event'])
  onTouchEnd(e: TouchEvent) {
    this.touchEndY = e.changedTouches[0].screenY;
    this.handleSwipe();
  }

  @HostListener('window:touchmove', ['$event'])
  onTouchMove(e: TouchEvent) {
    // Prevent default scroll behavior on touch move (e.g. mobile pull to refresh)
    const activeElement = document.activeElement as HTMLElement;
    if (activeElement && activeElement.tagName === 'INPUT') return;
    try {
      e.preventDefault();
    } catch (err) { }
  }

  handleSwipe() {
    if (this.isAnimating) return;
    const swipeThreshold = 50;
    const diff = this.touchStartY - this.touchEndY;

    if (diff > swipeThreshold && this.currentSlide < this.totalSlides - 1) {
      this.goToSlide(this.currentSlide + 1);
    } else if (diff < -swipeThreshold && this.currentSlide > 0) {
      this.goToSlide(this.currentSlide - 1);
    }
  }
}
