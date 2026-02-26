import { Injectable, signal, computed, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Location } from '@angular/common';
import { filter } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SlideService {
  private router = inject(Router);
  private location = inject(Location);

  readonly currentSlide = signal(0);
  readonly totalSlides = signal(4);
  readonly isAnimating = signal(false);
  readonly slides = computed(() => Array.from({ length: this.totalSlides() }, (_, i) => i));

  private slideRoutes = ['/', '/about', '/projects', '/contact'];

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      const path = event.urlAfterRedirects.split('?')[0];
      const index = this.slideRoutes.indexOf(path);

      if (index !== -1 && index !== this.currentSlide()) {
        this.goToSlide(index, true);
      }
    });

    // Handle initial load directly without animation lock
    setTimeout(() => {
      const path = this.location.path() || '/';
      const index = this.slideRoutes.indexOf(path);
      if (index !== -1 && index !== this.currentSlide()) {
        this.currentSlide.set(index);
      }
    }, 0);
  }

  goToSlide(index: number, fromRouter = false) {
    if (index < 0 || index >= this.totalSlides() || (this.isAnimating() && !fromRouter)) return;

    this.isAnimating.set(true);
    this.currentSlide.set(index);

    if (!fromRouter) {
      this.router.navigateByUrl(this.slideRoutes[index] || '/');
    }

    // Lock animations during the CSS 1s transition
    setTimeout(() => { this.isAnimating.set(false); }, 1200);
  }
}
