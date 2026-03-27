import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, Observable, retry, throwError } from 'rxjs';
import { UnauthorisedCarInterface } from './unauthorised-car.interface';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class UnauthorisedCarService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUri}/unauthorised-cars`;

  getUnauthorisedCars(): Observable<UnauthorisedCarInterface[]> {
    return this.http.get<UnauthorisedCarInterface[]>(this.apiUrl).pipe(
      retry(3),
      catchError(this.handleError)
    );
  }

  getUnauthorisedCarById(id: string): Observable<UnauthorisedCarInterface> {
    return this.http.get<UnauthorisedCarInterface>(`${this.apiUrl}/${id}`);
  }

  addUnauthorisedCar(car: UnauthorisedCarInterface): Observable<UnauthorisedCarInterface> {
    const headers = new HttpHeaders({
      'x-api-key': 'test',
      'Content-Type': 'application/json'
    });

    return this.http.post<UnauthorisedCarInterface>(this.apiUrl, car, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  updateUnauthorisedCar(id: string, car: UnauthorisedCarInterface): Observable<UnauthorisedCarInterface> {
    const headers = new HttpHeaders({
      'x-api-key': 'test',
      'Content-Type': 'application/json'
    });

    return this.http.put<UnauthorisedCarInterface>(`${this.apiUrl}/${id}`, car, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  deleteUnauthorisedCar(id: string) {
    const headers = new HttpHeaders({
      'x-api-key': 'test',
      'Content-Type': 'application/json'
    });

    return this.http.delete<UnauthorisedCarInterface>(`${this.apiUrl}/${id}`, { headers }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred';

    if (error.status === 404) {
      errorMessage = 'Unauthorised car not found (404)';
    } else if (error.status === 500) {
      errorMessage = 'Server error (500). Please try again later.';
    } else if (error.error instanceof ErrorEvent) {
      errorMessage = `Network error: ${error.error.message}`;
    }

    console.error('API Error:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }

  constructor() { }
}