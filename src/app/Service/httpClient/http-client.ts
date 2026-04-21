import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl = 'https://fundoonotes.incubation.bridgelabz.com/api/';

  constructor(private http: HttpClient) {}

  
  getMethod(endpoint: string, headers: HttpHeaders = new HttpHeaders()) {
    return this.http.get(this.baseUrl + endpoint, { headers });
  }

  
  postMethod(endpoint: string, payload: any, headers: HttpHeaders = new HttpHeaders()) {
    return this.http.post(this.baseUrl + endpoint, payload, { headers });
  }
}