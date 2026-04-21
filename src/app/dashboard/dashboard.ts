import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports:[CommonModule,ReactiveFormsModule],
   templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

   noteForm: FormGroup;
  isExpanded = false;

  constructor(private fb: FormBuilder) {
    this.noteForm = this.fb.group({
      title: [''],
      description: ['']
    });
  }

  expandNote() {
    this.isExpanded = true;
  }

  closeNote() {
    console.log(this.noteForm.value); 

    this.noteForm.reset();
    this.isExpanded = false;
  }
}