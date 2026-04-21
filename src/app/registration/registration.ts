import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../Service/userService/user-service';
import { error } from 'console';
import { email } from '@angular/forms/signals';



@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule], // ✅ ADD THIS
  templateUrl: './registration.html',
  styleUrls: ['./registration.css']
})



export class RegistrationComponent {   // ✅ correct name

  registerForm: FormGroup;
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router,private userservice:UserService) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      service:"advance"
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    this.userservice.register(this.registerForm.value).subscribe({
      next:(result:any)=>{
        console.log(result);
        this.router.navigate(['/login']);
      },
      error:(error:any)=>{
        console.log(error);
      }
    });
    console.log(this.registerForm.value);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
