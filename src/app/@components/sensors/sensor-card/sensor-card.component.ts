import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-sensor-card',
  standalone: true,
  templateUrl: './sensor-card.component.html',
  styleUrl: './sensor-card.component.scss'
})
export class SensorCardComponent {
  @Input() sensor: any;
}
