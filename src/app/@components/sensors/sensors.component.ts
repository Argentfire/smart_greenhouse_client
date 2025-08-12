import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SensorCardComponent } from './sensor-card/sensor-card.component';
import { SensorService } from '../../@services/sensor.service/sensor-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sensors',
  standalone: true,
  imports: [SensorCardComponent, CommonModule],
  templateUrl: './sensors.component.html',
  styleUrl: './sensors.component.scss',
})
export class SensorsComponent {
  sensors?: any[];

  constructor(private sensorService: SensorService,
    private router: Router) {

    }

  ngOnInit() {
    this.sensorService.getSoilMoistureSensors().subscribe((data: any) => {
      if(data) {
        this.sensors = data;
      }
    });
  }

  onSensorClick(sensor: any) {
    this.router.navigate(['/sensor-details'], {
      queryParams: {
        sensorId: sensor.id,
      },
    });

  }
}
