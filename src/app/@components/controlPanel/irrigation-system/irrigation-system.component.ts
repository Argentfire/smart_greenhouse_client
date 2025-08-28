import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  OnDestroy,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../../@services/sensor.service/sensor-service.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatSliderModule } from '@angular/material/slider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { interval, Subscription } from 'rxjs';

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
export class IrrigationSystemComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  soilMoisture?: number;
  soilMoistureSensors?: any[];
  allSensorsDataTooltip?: string;
  irrigationManualOverride?: boolean;
  irrigationStarted?: boolean;
  showDataAsPercentage?: boolean;
  irrigationStartAt?: number;
  irrigationStopAt?: number;
  subscription: Subscription;

  constructor(private sensorService: SensorService) {
    this.initPropertyValues();
    this.subscription = interval(999999).subscribe(() => {});
  }

  ngOnInit(): void {}

  async ngAfterViewInit() {
    setTimeout(async () => {
      await this.getSoilMoistureSensorData();
      this.startTimer(30000);
    }, 1500);
  }

  startTimer(timerInterval: number) {
    this.subscription = interval(timerInterval) // Emit every 1 second
      .subscribe(() => {
        // Your function to be executed every second
        this.getSoilMoistureSensorData();
      });
  }

  onIrrigationToggle() {
    if (this.irrigationStarted) {
      this.sensorService.startIrrigation().subscribe((data: any) => {});
    } else {
      this.sensorService.stopIrrigation().subscribe((data: any) => {});
    }
  }

  private async getSoilMoistureSensorData() {
    const data = await this.sensorService.getSoilMoisture<any>();
    if (data) {
      if (data.success) {
        const soilMoistureDataReading: number[] = data.message.map(
          (item: any) => item.moistureLevel
        );
        this.soilMoistureSensors = data.message;
        this.setSoilMoistureSensorsTooltipData();
        let averageMoistureLevel: number = 0;

        for (let reading of soilMoistureDataReading) {
          averageMoistureLevel += reading;
        }
        averageMoistureLevel =
          averageMoistureLevel / soilMoistureDataReading.length;
        this.soilMoisture = averageMoistureLevel;
      }
    }
  }

  async refreshSoilMoistureData() {
    await this.getSoilMoistureSensorData();
  }

  private setSoilMoistureSensorsTooltipData() {
    if (this.soilMoistureSensors && this.soilMoistureSensors.length > 0) {
      this.allSensorsDataTooltip = this.soilMoistureSensors
        .map((sensor) => `Moisture Level: ${sensor.moistureLevel}`)
        .join('\n');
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

  ngOnDestroy() {
    this.subscription.unsubscribe(); // Clean up subscription on destroy
  }
}
