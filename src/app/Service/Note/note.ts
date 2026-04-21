import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  constructor(private http: HttpClient) {}

  getNotes() {
    return this.http.get('https://your-api.com/notes');
  }

  createNote(data: any) {
    return this.http.post('https://your-api.com/notes', data);
  }
}