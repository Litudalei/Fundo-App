import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../Service/userService/user-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router,private userservice:UserService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    console.log("checking");
   /* if (this.loginForm.valid)
     {
       debugger
       this.userservice.login(this.loginForm.value).subscribe({
        next: (result: any) => {
          console.log('SignIN successful:', result);
          //this.snackBar.open('SignIN Successful!', 'Close',
          //  {
           //   duration: 3000,
            //  panelClass: ['success-snackbar']
           // });
        },
        error: () => {
          console.error('SignUp failed:');
         // this.snackBar.open('SignUp failed!', 'Close', {
           // duration: 3000,
            //panelClass: ['error-snackbar']
          //});
        }
     // }
     
    )*/
this.userservice.login(this.loginForm.value).subscribe({
        next: (result: any) => {
          console.log('SignIN successful:', result);
          localStorage.setItem("token",result.id);
          //this.snackBar.open('SignIN Successful!', 'Close',
          //  {
           //   duration: 3000,
            //  panelClass: ['success-snackbar']
           // });
        },
        error: () => {
          console.error('SignUp failed:');
         // this.snackBar.open('SignUp failed!', 'Close', {
           // duration: 3000,
            //panelClass: ['error-snackbar']
          //});
        }})
      console.log(this.loginForm.value);
    
  }

  goToRegistration() {
    this.router.navigate(['/signup']);
  }
}
