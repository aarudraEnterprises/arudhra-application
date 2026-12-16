import { Component } from '@angular/core';

import { HeroComponent } from '../../shared/components/hero/hero';
import { AboutSectionComponent } from '../../shared/components/about-section/about-section';
import { ServiceSectionComponent } from '../../shared/components/service-section/service-section';
import { WhyChooseUsComponent } from '../../shared/components/why-choose-us/why-choose-us';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutSectionComponent,
    ServiceSectionComponent,
    WhyChooseUsComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

}