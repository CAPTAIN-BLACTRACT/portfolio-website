import { Component, inject } from '@angular/core';
import { SlideService } from '../../services/slide.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  host: { style: 'display: contents' },
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  slideService = inject(SlideService);
}
