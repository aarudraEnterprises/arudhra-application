import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServiceModel } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private http = inject(HttpClient);

  getServices(): Observable<ServiceModel[]> {

    return this.http.get<ServiceModel[]>(
      'assets/data/services.json'
    );

  }

}