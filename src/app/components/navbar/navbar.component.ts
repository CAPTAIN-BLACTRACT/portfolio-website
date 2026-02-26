import { Component, inject } from '@angular/core';
import { SlideService } from '../../services/slide.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  host: { style: 'display: contents' },
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  slideService = inject(SlideService);
}
