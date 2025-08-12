import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SensorService } from '../../../@services/sensor.service/sensor-service.service';

@Component({
  selector: 'app-sensor-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sensor-details.component.html',
  styleUrl: './sensor-details.component.scss',
})
export class SensorDetailsComponent {
  sensor?: any;
  constructor(
    private route: ActivatedRoute,
    private sensorService: SensorService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const sensorId = params['sensorId'];
      this.sensorService
        .getSoilMoistureSensor(sensorId)
        .subscribe((data: any) => {
          if (data) {
            debugger;
            this.sensor = data;
          }
        });
    });
  }
}
