import { Component, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UnauthorisedCarInterface } from '../unauthorised-cars/unauthorised-car.interface';
import { UnauthorisedCarService } from '../unauthorised-cars/unauthorised-car.service';

@Component({
  selector: 'app-submit-unauthorised-car',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './submit-unauthorised-car.component.html',
  styleUrl: './submit-unauthorised-car.component.scss'
})
export class SubmitUnauthorisedCarComponent {

  unauthorisedCarForm = new FormGroup({
    Registration: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{2,3}[A-Z]{1,2}[0-9]{1,5}$/)
    ]),
    Make: new FormControl(''),
    Model: new FormControl(''),
    Colour: new FormControl(''),
    CarImage: new FormControl(''),
    Location: new FormControl('', [Validators.required]),
    Notes: new FormControl(''),
    Clamped: new FormControl(false, [Validators.required]),
    Towed: new FormControl(false, [Validators.required]),
    IncidentTime: new FormControl('', [Validators.required]),
    ReportedByEmail: new FormControl('', [
      Validators.required,
      Validators.email
    ])
  });

  unauthorisedCarService = inject(UnauthorisedCarService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  unauthorisedCar = input<UnauthorisedCarInterface | undefined>();
  currentUnauthorisedCar: UnauthorisedCarInterface | undefined;
  submitted = false;

  onSubmit() {
    console.log('onSubmit called');
    this.submitted = true;

    if (this.unauthorisedCarForm.invalid) {
      console.log('Form invalid, not submitting', this.unauthorisedCarForm.errors, this.unauthorisedCarForm.value);
      this.unauthorisedCarForm.markAllAsTouched();
      return;
    }

    console.log('Form valid, submitting', this.unauthorisedCarForm.value);

    if (!this.currentUnauthorisedCar || !this.currentUnauthorisedCar._id) {
      this.createNew(this.unauthorisedCarForm.value as UnauthorisedCarInterface);
    } else {
      this.updateExisting(this.currentUnauthorisedCar._id, this.unauthorisedCarForm.value as UnauthorisedCarInterface);
    }
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('_id');
    if (id) {
      this.unauthorisedCarService.getUnauthorisedCarById(id).subscribe({
        next: (car) => {
          this.currentUnauthorisedCar = car;
          this.unauthorisedCarForm.patchValue(car);
        },
        error: (err) => {
          console.error('Error loading unauthorised car for update', err);
        }
      });
    }
  }

  updateExisting(id: string, updatedValues: UnauthorisedCarInterface) {
    this.unauthorisedCarService.updateUnauthorisedCar(id, { ...updatedValues })
      .subscribe({
        next: response => {
          this.router.navigateByUrl('/unauthorised-cars');
        },
        error: (err: Error) => {
          console.log(err.message);
        }
      });
  }

  createNew(formValues: UnauthorisedCarInterface) {
    this.unauthorisedCarService.addUnauthorisedCar({ ...formValues })
      .subscribe({
        next: response => {
          this.router.navigateByUrl('/unauthorised-cars');
        },
        error: (err: Error) => {
          console.log(err.message);
        }
      });
  }
}