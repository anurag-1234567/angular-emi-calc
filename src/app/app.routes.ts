import { Routes } from '@angular/router';
import { LandingPage } from './page/landing-page/landing-page';
import { Login } from './page/login/login';
import { Register } from './page/register/register';
import { Emicalculator } from './page/emicalculator/emicalculator';

export const routes: Routes = [
    {
        path:'',component:LandingPage
    },
    {
        path:'login',component:Login
    },
    {
        path:'register',component:Register
    },
    {
        path:'emicalculator',component:Emicalculator
    },

];
