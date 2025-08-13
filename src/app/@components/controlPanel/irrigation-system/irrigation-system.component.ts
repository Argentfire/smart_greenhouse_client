import { Component, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorService } from '../../../@services/sensor.service/sensor-service.service';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  selector: 'irrigation-system',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSlideToggleModule,
    MatIconModule,
    MatSliderModule,
  ],
  templateUrl: './irrigation-system.component.html',
  styleUrl: './irrigation-system.component.scss',
})
export class IrrigationSystemComponent {
  irrigationManualOverride?: boolean;
  irrigationStarted?: boolean;
  showDataAsPercentage?: boolean;
  irrigationStartAt?: number;
  irrigationStopAt?: number;

  constructor(
    private matIconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer
  ) {
    this.initPropertyValues();
    
    this.matIconRegistry.addSvgIcon(
      'info-icon',
      this.domSanitizer.bypassSecurityTrustResourceUrl('assets/info.svg')
    );
  }

  private initPropertyValues() {
    this.irrigationManualOverride = false;
    this.irrigationStarted = false;
    this.showDataAsPercentage = false;
    this.irrigationStartAt = 0;
    this.irrigationStopAt = 0;
  }
}
