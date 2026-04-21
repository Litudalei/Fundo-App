import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Note } from '../models/note';
@Component({
  selector: 'app-note-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './note-card.html',
  styleUrls: ['./note-card.css']
})
export class NoteCardComponent {

  @Input() note!: Note;   

  isExpanded: boolean = false;

  toggle(): void {
    this.isExpanded = !this.isExpanded;
  }
}