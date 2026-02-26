import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SlideService {
  readonly currentSlide = signal(0);
  readonly totalSlides = signal(4);
  readonly isAnimating = signal(false);
  readonly slides = computed(() => Array.from({ length: this.totalSlides() }, (_, i) => i));

  goToSlide(index: number) {
    if (index < 0 || index >= this.totalSlides() || this.isAnimating()) return;
    this.isAnimating.set(true);
    this.currentSlide.set(index);
    // Lock animations during the CSS 1s transition
    setTimeout(() => { this.isAnimating.set(false); }, 1200);
  }
}
