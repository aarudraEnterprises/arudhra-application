import { Routes } from '@angular/router';

import { HomeComponent } from './app/features/home/home';
import { AboutComponent } from './app/features/about/about';
import { ServicesComponent } from './app/features/services/services';
import { GalleryComponent } from './app/features/gallery/gallery';
import { ContactComponent } from './app/features/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: 'services',
    component: ServicesComponent
  },
  {
    path: 'gallery',
    component: GalleryComponent
  },
  {
    path: 'contact',
    component: ContactComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];