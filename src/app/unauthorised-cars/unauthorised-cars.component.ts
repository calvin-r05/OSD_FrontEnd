import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { UnauthorisedCarService } from './unauthorised-car.service';
import { UnauthorisedCarInterface } from './unauthorised-car.interface';

@Component({
  selector: 'app-unauthorised-cars',
  standalone: true,
  imports: [
    AsyncPipe,
    MatButtonModule, DatePipe
  ],
  templateUrl: './unauthorised-cars.component.html',
  styleUrl: './unauthorised-cars.component.scss'
})
export class UnauthorisedCarsComponent {
  service = inject(UnauthorisedCarService);
  router = inject(Router);
  private dataService = inject(UnauthorisedCarService);

  unauthorisedCars$: Observable<UnauthorisedCarInterface[]> = this.service.getUnauthorisedCars();

  ngOnInit() {
    this.loadUnauthorisedCars();
  }

  loadUnauthorisedCars() {
    this.unauthorisedCars$ = this.service.getUnauthorisedCars();
  }

  updateExisting(id: string, updatedValues: UnauthorisedCarInterface) {
    this.service.updateUnauthorisedCar(id, { ...updatedValues })
      .subscribe({
        next: response => {
          this.router.navigateByUrl('/unauthorised-cars');
        },
        error: (err: Error) => {
          console.log(err.message);
        }
      });
  }

  goToUpdate(id: string) {
    this.router.navigate(['/unauthorised-car-form', id]);
  }

  deleteUnauthorisedCar(id: string) {
    this.dataService.deleteUnauthorisedCar(id).subscribe({
      next: response => {
        console.log('unauthorised car deleted', response);
        this.unauthorisedCars$ = this.service.getUnauthorisedCars();
      },
      error: err => console.error('Error deleting unauthorised car', err)
    });
  }
}