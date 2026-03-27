import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitUnauthorisedCarComponent } from './submit-unauthorised-car.component';

describe('SubmitUnauthorisedCarComponent', () => {
  let component: SubmitUnauthorisedCarComponent;
  let fixture: ComponentFixture<SubmitUnauthorisedCarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmitUnauthorisedCarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmitUnauthorisedCarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
