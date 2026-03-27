import { Routes } from '@angular/router';
import { CarsComponent } from './cars/cars.component';
import { HomeComponent } from './home/home.component';
import { SubmitcarComponent } from './submitcar/submitcar.component';
import { Users } from './users/users';
import { LoginComponent } from './login/login.component';
import { UnauthorisedCarsComponent } from './unauthorised-cars/unauthorised-cars.component';
import { SubmitUnauthorisedCarComponent } from './submit-unauthorised-car/submit-unauthorised-car.component';

export const routes: Routes = [
  { path: '', redirectTo: '/car-list', pathMatch: 'full' },
  { path: 'home', redirectTo: '/' },
  { path: 'car-list', component: CarsComponent },
  { path: 'car-form', component: SubmitcarComponent },
  { path: 'car-form/:_id', component: SubmitcarComponent },
  { path: 'unauthorised-cars', component: UnauthorisedCarsComponent },
  { path: 'unauthorised-car-form', component: SubmitUnauthorisedCarComponent },
  { path: 'unauthorised-car-form/:_id', component: SubmitUnauthorisedCarComponent },
  { path: 'users', component: Users },
  { path: 'login', component: LoginComponent }
];