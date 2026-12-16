import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class GalleryComponent {
  galleryItems = [
    { title: 'Corporate break setup', image: '/assets/images/buffet/buffet-counter.jpg' },
    { title: 'Lunch service', image: '/assets/images/cafeteria/dining-area.jpg' },
    { title: 'Fresh juice station', image: '/assets/images/beverages/lemonade.jpg' },
    { title: 'Buffet display', image: '/assets/images/buffet/buffet-display.jpg' },
    { title: 'Cafe seating area', image: '/assets/images/cafeteria/serving-area.jpg' },
    { title: 'Office pantry setup', image: '/assets/images/gallery/gallery-01.jpg' }
  ];
}
