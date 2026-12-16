import { Component, inject, OnInit } from '@angular/core';

import { StatisticsService } from '../../../core/services/statistics.service';
import { StatisticsModel } from '../../../core/models/statistics.model';

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [],
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.css'
})
export class WhyChooseUsComponent implements OnInit {

  private statisticsService = inject(StatisticsService);

  statistics: StatisticsModel[] = [];

  ngOnInit(): void {

    this.statisticsService.getStatistics().subscribe({

      next: (response) => {

        this.statistics = response;

      },

      error: (error) => {

        console.error(error);

      }

    });

  }

}