import { Component, inject, OnInit } from '@angular/core';
import { ServiceService } from '../../../core/services/service';
import { ServiceModel } from '../../../core/models/service.model';

@Component({
  selector: 'app-service-section',
  standalone: true,
  templateUrl: './service-section.html',
  styleUrl: './service-section.css'
})
export class ServiceSectionComponent implements OnInit {

  private service = inject(ServiceService);

  services: ServiceModel[] = [];

  ngOnInit(): void {
    this.service.getServices().subscribe({
      next: (data: ServiceModel[]) => {
        this.services = data;
      }
    });
  }

}