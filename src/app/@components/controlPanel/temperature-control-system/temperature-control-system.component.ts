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
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSliderModule } from '@angular/material/slider';
import { interval, Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'temperature-control-system',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSlideToggleModule,
    MatIconModule,
    MatSliderModule,
    MatButtonModule,
  ],
  templateUrl: './temperature-control-system.component.html',
  styleUrl: './temperature-control-system.component.scss',
})
export class TemperatureControlSystemComponent
  implements OnInit, AfterViewInit, OnDestroy
{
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

  async ngOnInit() {}

  async ngAfterViewInit() {
    await this.getWindowStatus();
    await this.getHumidifierStatus();
    await this.getTemperatureAndHumidityAutomationConfiguration();
    this.startTimer(30000);


    const humidifierData: any = await this.sensorService.getHumidifierStatus();
    if (humidifierData) {
      if (humidifierData.success) {
        this.currentHumidity = humidifierData.response;
      }
    }
  }

  startTimer(timerInterval: number) {
    this.subscription = interval(timerInterval).subscribe(async () => {
      this.getWindowStatus();
      this.getHumidifierStatus();
      await this.getTemperatureAndHumidityAutomationConfiguration();

      const temperatureAndHumidityData = await this.sensorService.getAirTemperatureAndHumidity<any>();
      if (temperatureAndHumidityData) {
        if (temperatureAndHumidityData.success) {
          this.updateTemperatureAndHumidityData(temperatureAndHumidityData);
        }
      }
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
    const result: any = await this.sensorService.getWindowStatus();
    this.windowsOpened = result.response === '1' ? true : false;
  }

  private async getHumidifierStatus() {
    const result: any = await this.sensorService.getHumidifierStatus();
    this.isHumidifierStarted = result.response === '1' ? true : false;
  }

  private async getTemperatureAndHumidityAutomationConfiguration() {
    const data = await this.sensorService.getTemperatureAutomationConfiguration<any>();
    if (data) {
      if (data.success) {
        const config = data.result;
        this.openWindowsAtTemperature = config.openWindowsAt;
        this.closeWindowsAtTemperature = config.closeWindowsAt;
        this.humidifierStartAt = config.startHumidifierAt;
        this.humidifierStopAt = config.stopHumidifierAt;
      }
    }
  }

  private updateTemperatureAndHumidityData(data: any) {
    const airTemperature: number = data.result.temperature;
    const airHumidity: number = data.result.humidity;
    this.currentTemperature = airTemperature;
    this.currentHumidity = airHumidity;
  }

  private updateTemperatureData(data: any) {
    const airTemperature: number = data.result.temperature;
    this.currentTemperature = airTemperature;
  }

  private updateHumidityData(data: any) {
    const airHumidity: number = data.result.humidity;
    this.currentHumidity = airHumidity;
  }

  async refreshTemperatureData() {
    const data = await this.sensorService.getAirTemperature<any>();
    if (data) {
      if (data.success) {
        this.updateTemperatureData(data);
      }
    }
  }

  async refreshHumidityData() {
    const data = await this.sensorService.getAirHumidity<any>();
    if (data) {
      if (data.success) {
        this.updateHumidityData(data);
      }
    }
  }

  onWindowsToggle() {
    if (this.windowsOpened) {
      this.sensorService.openWindows().subscribe((data: any) => {});
    } else {
      this.sensorService.closeWindows().subscribe((data: any) => {});
    }
  }

  onHumidifierToggle() {
    if (this.isHumidifierStarted) {
      this.sensorService.stopHumidifier().subscribe((data: any) => {});
    } else {
      this.sensorService.startHumidifier().subscribe((data: any) => {});
    }
  }

  onTemperatureManualOverrideToggle() {
    this.sensorService.toggleTemperatureControlManualOverride();
  }

  onHumidifierManualOverrideToggle() {
    this.sensorService.toggleHumidifierControlManualOverride();
  }

  applyChanges() {
    const settings = {
      openWindowsAtTemperature: this.openWindowsAtTemperature,
      closeWindowsAtTemperature: this.closeWindowsAtTemperature,
      humidifierStartAt: this.humidifierStartAt,
      humidifierStopAt: this.humidifierStopAt,
    };
    this.sensorService.setTemperatureControlSystemSettings(settings);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
