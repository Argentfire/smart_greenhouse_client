import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SoilMoistureSensorCardComponent } from './sensor-cards/soil-moisture-sensor-card/soil-moisture-sensor-card.component';
import { TemperatureSensorCardComponent } from './sensor-cards/temperature-sensor-card/temperature-sensor-card.component';
import { SensorService } from '../../@services/sensor.service/sensor-service.service';
import { Router } from '@angular/router';
import { NavigationService } from '../../@services/navigation.service';
import { SoilMoistureSensor } from '../../@models/soilMoistureSensor';
import { TemperatureSensor } from '../../@models/temperatureSensor';

@Component({
  selector: 'app-sensors',
  standalone: true,
  imports: [
    SoilMoistureSensorCardComponent,
    TemperatureSensorCardComponent,
    CommonModule,
  ],
  templateUrl: './sensors.component.html',
  styleUrl: './sensors.component.scss',
})
export class SensorsComponent {
  soilMoistureSensors: SoilMoistureSensor[];
  temperatureSensors: TemperatureSensor[];

  constructor(
    private sensorService: SensorService,
    private router: Router,
    private navigationService: NavigationService
  ) {
    this.soilMoistureSensors = [];
    this.temperatureSensors = [];
  }

  async ngOnInit() {
    this.navigationService.setCurrentView('Sensors');

    const soilMoistureSensors =
      await this.sensorService.getSoilMoistureSensors<any>();
    if (soilMoistureSensors) {
      for (let item of soilMoistureSensors.result) {
        const soilSensor: SoilMoistureSensor = {
          id: item.id,
          name: item.name,
          index: item.index,
          sensorNumber: item.sensorNumber,
          moistureLevel: item.moistureLevel,
          type: item.type,
        };
        this.soilMoistureSensors.push(soilSensor);
      }
    }

    const temperatureSensors =
      await this.sensorService.getTemperatureSensor<any>();
    if (temperatureSensors) {
      const temperatureSensorsData = temperatureSensors.result;
        const tempSensor: TemperatureSensor = {
          id: temperatureSensorsData.id,
          name: temperatureSensorsData.name,
          index: temperatureSensorsData.index,
          sensorNumber: temperatureSensorsData.sensorNumber,
          temperature: temperatureSensorsData.temperature,
          humidity: temperatureSensorsData.humidity,
          type: temperatureSensorsData.type,
        };
        this.temperatureSensors.push(tempSensor);
    }
  }

  onSensorClick(sensor: any) {
    this.router.navigate(['/sensor-details'], {
      queryParams: {
        sensor: sensor
      },
    });
  }
}
