import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-temperature-sensor-card',
  standalone: true,
  imports: [],
  templateUrl: './temperature-sensor-card.component.html',
  styleUrl: './temperature-sensor-card.component.scss'
})
export class TemperatureSensorCardComponent {
  @Input() sensor: any;
  imageUrl?: string;

  constructor() {
    this.imageUrl = 'assets/dht11_sensor.png';
  }
}
