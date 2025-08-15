import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSliderModule } from '@angular/material/slider';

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
export class TemperatureControlSystemComponent {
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

  constructor(
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer
  ) {
    this.initPropertyValues();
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
}
