// import { Routes } from '@angular/router';
// import { RegistrationComponent } from './components/registration/registration';

//  export const routes: Routes = [
//   { path: '', redirectTo: 'signup', pathMatch: 'full' },  
//   { path: 'signup', component: RegistrationComponent }
// ];


import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegistrationComponent } from './registration/registration';
import {DashboardComponent } from './dashboard/dashboard';
//import { AuthGuard } from './Service/authGuard/auth-gard';


export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: RegistrationComponent },
  { path: 'dashboard', component: DashboardComponent } ];

         
