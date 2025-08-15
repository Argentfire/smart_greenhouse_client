import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../../@services/sensor.service/sensor-service.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'irrigation-system',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSlideToggleModule,
    MatIconModule,
    MatSliderModule,
    MatTooltipModule,
  ],
  templateUrl: './irrigation-system.component.html',
  styleUrl: './irrigation-system.component.scss',
})
export class IrrigationSystemComponent {
  soilMoisture?: number;
  soilMoistureSensors?: any[];
  allSensorsDataTooltip?: string;
  irrigationManualOverride?: boolean;
  irrigationStarted?: boolean;
  showDataAsPercentage?: boolean;
  irrigationStartAt?: number;
  irrigationStopAt?: number;

  constructor(private sensorService: SensorService) {
    this.initPropertyValues();
  }

  ngOnInit() {
    this.sensorService.getSoilMoistureSensors().subscribe((data: any) => {
      if (data) {
        this.soilMoistureSensors = data;
        this.setSoilMoistureSensorsTooltipData();
        const soilMoistureDataReading: number[] = data.map((item: any) => item.moistureLevel);
        let averageMoistureLevel: number = 0;

        for(let reading of soilMoistureDataReading) {
          averageMoistureLevel += reading;
        }
        averageMoistureLevel = averageMoistureLevel / soilMoistureDataReading.length;
        this.soilMoisture = averageMoistureLevel;
      }
    });

    this.sensorService.getIrrigationStatus().subscribe((data: any) => {});

  }

  private setSoilMoistureSensorsTooltipData() {
    if (this.soilMoistureSensors && this.soilMoistureSensors.length > 0) {
      this.allSensorsDataTooltip = this.soilMoistureSensors.map(sensor => `Sensor ID: ${sensor.id}, Moisture Level: ${sensor.moistureLevel}`).join('\n');
    } else {
      this.allSensorsDataTooltip = 'No data from sensors';
    }
  }

  private initPropertyValues() {
    this.soilMoisture = 0;
    this.allSensorsDataTooltip = 'No data from sensors';
    this.irrigationManualOverride = false;
    this.irrigationStarted = false;
    this.showDataAsPercentage = false;
    this.irrigationStartAt = 0;
    this.irrigationStopAt = 0;
  }
}
