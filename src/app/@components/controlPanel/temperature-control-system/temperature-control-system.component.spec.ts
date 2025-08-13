import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemperatureControlSystemComponent } from './temperature-control-system.component';

describe('TemperatureControlSystemComponent', () => {
  let component: TemperatureControlSystemComponent;
  let fixture: ComponentFixture<TemperatureControlSystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemperatureControlSystemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemperatureControlSystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
