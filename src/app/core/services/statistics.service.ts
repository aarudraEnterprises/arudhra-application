import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StatisticsModel } from '../models/statistics.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  private http = inject(HttpClient);

  getStatistics(): Observable<StatisticsModel[]> {
    return this.http.get<StatisticsModel[]>(
      'assets/data/statistics.json'
    );
  }
}