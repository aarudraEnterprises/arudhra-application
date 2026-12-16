import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent {
  highlights = [
    'Corporate cafeteria and pantry management',
    'Fresh, hygienic meal preparation',
    'High-volume event and office catering',
    'Reliable service for IT and corporate teams'
  ];

  stats = [
    { label: 'Corporate clients', value: '50+' },
    { label: 'Meals served', value: '1L+' },
    { label: 'Event setups', value: '250+' },
    { label: 'Customer loyalty', value: '99%' }
  ];
}
