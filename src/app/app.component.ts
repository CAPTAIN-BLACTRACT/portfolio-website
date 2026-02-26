import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SlideService } from './services/slide.service';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NavbarComponent, HeroComponent, AboutComponent, ProjectsComponent, ContactComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  slideService = inject(SlideService);

  touchStartY = 0;
  touchEndY = 0;

  @HostListener('window:wheel', ['$event'])
  onWheel(e: WheelEvent) {
    if (this.slideService.isAnimating()) return;
    const direction = Math.sign(e.deltaY);
    if (direction > 0 && this.slideService.currentSlide() < this.slideService.totalSlides() - 1) {
      this.slideService.goToSlide(this.slideService.currentSlide() + 1);
    } else if (direction < 0 && this.slideService.currentSlide() > 0) {
      this.slideService.goToSlide(this.slideService.currentSlide() - 1);
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (this.slideService.isAnimating()) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      if (this.slideService.currentSlide() < this.slideService.totalSlides() - 1) {
        e.preventDefault();
        this.slideService.goToSlide(this.slideService.currentSlide() + 1);
      }
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      if (this.slideService.currentSlide() > 0) {
        e.preventDefault();
        this.slideService.goToSlide(this.slideService.currentSlide() - 1);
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
    const activeElement = document.activeElement as HTMLElement;
    if (activeElement && activeElement.tagName === 'INPUT') return;
    try {
      e.preventDefault();
    } catch (err) { }
  }

  handleSwipe() {
    if (this.slideService.isAnimating()) return;
    const swipeThreshold = 50;
    const diff = this.touchStartY - this.touchEndY;

    if (diff > swipeThreshold && this.slideService.currentSlide() < this.slideService.totalSlides() - 1) {
      this.slideService.goToSlide(this.slideService.currentSlide() + 1);
    } else if (diff < -swipeThreshold && this.slideService.currentSlide() > 0) {
      this.slideService.goToSlide(this.slideService.currentSlide() - 1);
    }
  }
}
