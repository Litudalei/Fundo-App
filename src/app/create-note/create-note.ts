import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-note',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-note.html',
  styleUrls: ['./create-note.css']
})
export class CreateNoteComponent {

  @Output() noteCreated = new EventEmitter<any>();

  title = '';
  description = '';
  isExpanded = false;

  expand() {
    this.isExpanded = true;
  }

  addNote() {
    if (!this.title && !this.description) return;

    this.noteCreated.emit({
      title: this.title,
      description: this.description
    });

    this.title = '';
    this.description = '';
    this.isExpanded = false;
  }
}