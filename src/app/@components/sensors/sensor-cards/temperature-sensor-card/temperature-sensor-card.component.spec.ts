import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemperatureSensorCardComponent } from './temperature-sensor-card.component';

describe('TemperatureSensorCardComponent', () => {
  let component: TemperatureSensorCardComponent;
  let fixture: ComponentFixture<TemperatureSensorCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemperatureSensorCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemperatureSensorCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
