import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnauthorisedCarsComponent } from './unauthorised-cars.component';

describe('UnauthorisedCarsComponent', () => {
  let component: UnauthorisedCarsComponent;
  let fixture: ComponentFixture<UnauthorisedCarsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnauthorisedCarsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnauthorisedCarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
