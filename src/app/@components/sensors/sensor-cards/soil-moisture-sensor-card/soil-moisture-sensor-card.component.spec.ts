import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoilMoistureSensorCardComponent } from './soil-moisture-sensor-card.component';

describe('SoilMoistureSensorCardComponent', () => {
  let component: SoilMoistureSensorCardComponent;
  let fixture: ComponentFixture<SoilMoistureSensorCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoilMoistureSensorCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoilMoistureSensorCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
