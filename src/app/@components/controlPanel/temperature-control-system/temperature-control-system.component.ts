import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../../@services/sensor.service/sensor-service.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSliderModule } from '@angular/material/slider';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'temperature-control-system',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSlideToggleModule,
    MatIconModule,
    MatSliderModule,
  ],
  templateUrl: './temperature-control-system.component.html',
  styleUrl: './temperature-control-system.component.scss',
})
export class TemperatureControlSystemComponent implements OnInit, OnDestroy {
  currentTemperature?: number;
  currentHumidity?: number;
  temperatureControlManualOverride?: boolean;
  windowsOpened?: boolean;
  openWindowsAtTemperature?: number;
  closeWindowsAtTemperature?: number;
  humidityControlManualOverride?: boolean;
  isHumidifierStarted?: boolean;
  humidifierStartAt?: number;
  humidifierStopAt?: number;
  subscription: Subscription;

  constructor(private sensorService: SensorService) {
    this.initPropertyValues();
    this.subscription = interval(999999).subscribe(() => {});
  }

  ngOnInit() {
    this.getWindowStatus();
    this.startTimer(30000);

    this.sensorService.getHumidifierStatus().subscribe((data: any) => {});
  }

  startTimer(timerInterval: number) {
    this.subscription = interval(timerInterval)
      .subscribe(() => {
        this.getWindowStatus();
      });
  }

  private initPropertyValues() {
    this.currentTemperature = 0;
    this.currentHumidity = 0;
    this.temperatureControlManualOverride = false;
    this.windowsOpened = false;
    this.openWindowsAtTemperature = 0;
    this.closeWindowsAtTemperature = 0;
    this.humidityControlManualOverride = false;
    this.isHumidifierStarted = false;
    this.humidifierStartAt = 0;
    this.humidifierStopAt = 0;
  }

  private async getWindowStatus() {
    const result: any = (await this.sensorService.getWindowStatus());
    this.windowsOpened = result.response === '1' ? true : false;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
