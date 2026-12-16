import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class ServicesComponent {
  serviceItems = [
    {
      title: 'Corporate Lunch',
      description: 'Balanced lunch menus designed for office teams, with fresh ingredients and dependable delivery.',
      image: '/assets/images/services/corporate-lunch.jpg',
      icon: '🍱'
    },
    {
      title: 'Juice Counter',
      description: 'Freshly prepared fruit juices, infused drinks, and healthy beverages for daily employee wellness.',
      image: '/assets/images/services/juice-counter.jpg',
      icon: '🥤'
    },
    {
      title: 'Tea & Coffee',
      description: 'Premium tea and coffee stations that keep offices comfortable, energetic, and productive.',
      image: '/assets/images/services/tea-coffee.jpg',
      icon: '☕'
    },
    {
      title: 'Snacks Counter',
      description: 'Daily snack assortments that add convenience and delight to office break hours.',
      image: '/assets/images/services/snacks-counter.jpg',
      icon: '🍟'
    },
    {
      title: 'Buffet Setup',
      description: 'Elegant buffet arrangements for meetings, launches, and team celebrations with polished presentation.',
      image: '/assets/images/buffet/buffet-display.jpg',
      icon: '🍽️'
    },
    {
      title: 'Dessert & Fruit Station',
      description: 'Fresh fruit bowls, pastries, and beautifully arranged desserts for every corporate event.',
      image: '/assets/images/buffet/serving-counter.jpg',
      icon: '🍰'
    }
  ];
}
