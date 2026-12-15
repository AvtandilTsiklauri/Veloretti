import { Routes } from '@angular/router';
import { Products } from './pages/products/products';
import { City } from './pages/city/city';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';

export const routes: Routes = [
  { path: 'products', component: Products },
  { path: 'city', component: City },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
];