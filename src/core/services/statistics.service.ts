import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { StatisticsModel } from '../../app/core/models/statistics.model';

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