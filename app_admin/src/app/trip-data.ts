import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {
  private apiURL = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('travlr-token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getTrips(): Observable<any[]> {
    return this.http.get<any[]>(this.apiURL);
  }

  getTrip(tripCode: string): Observable<any> {
    return this.http.get<any>(`${this.apiURL}/${tripCode}`);
  }

  addTrip(trip: any): Observable<any> {
    return this.http.post<any>(this.apiURL, trip, {
      headers: this.getAuthHeaders()
    });
  }

  updateTrip(tripCode: string, trip: any): Observable<any> {
    return this.http.put<any>(`${this.apiURL}/${tripCode}`, trip, {
      headers: this.getAuthHeaders()
    });
  }

  deleteTrip(tripCode: string): Observable<any> {
    return this.http.delete<any>(`${this.apiURL}/${tripCode}`, {
      headers: this.getAuthHeaders()
    });
  }
}