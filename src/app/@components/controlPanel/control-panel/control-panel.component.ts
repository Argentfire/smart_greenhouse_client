import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../../@services/sensor.service/sensor-service.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { IrrigationSystemComponent } from '../irrigation-system/irrigation-system.component';
import { TemperatureControlSystemComponent } from '../temperature-control-system/temperature-control-system.component';

@Component({
  selector: 'app-control-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatSlideToggleModule,
    FormsModule,
    IrrigationSystemComponent,
    TemperatureControlSystemComponent
  ],
  templateUrl: './control-panel.component.html',
  styleUrl: './control-panel.component.scss',
  schemas: []
})

export class ControlPanelComponent {
  soilMoistureSensors?: any[];
  airTemperatureSensor?: any[];
  irrigationToggled?: boolean;
  humidifierToggled?: boolean;
  windowsOpened: boolean;

  constructor(private sensorService: SensorService) {
    this.windowsOpened = false;
  }

  ngOnInit() {
    this.sensorService.getSoilMoistureSensors().subscribe((data: any) => {
      if (data) {
        this.soilMoistureSensors = data;
      }
    });

    this.sensorService.getAirSensor().subscribe((data: any) => {
      if (data) {
        this.airTemperatureSensor = data;
      }
    });

    this.sensorService.getIrrigationStatus().subscribe((data: any) => {});

    this.sensorService.getHumidifierStatus().subscribe((data: any) => {});

  }
}
