import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-soil-moisture-sensor-card',
  standalone: true,
  imports: [],
  templateUrl: './soil-moisture-sensor-card.component.html',
  styleUrl: './soil-moisture-sensor-card.component.scss'
})
export class SoilMoistureSensorCardComponent {
  @Input() sensor: any;
  imageUrl?: string;

  constructor() {
    this.imageUrl = 'assets/soil_moisture_sensor.png';
  }
}
