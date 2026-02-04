import { Routes } from '@angular/router';
import { App } from './app';
import { Home } from './parts/home/home';
import { UserProfile } from './AcctSettings/user-profile/user-profile';
import { UserBio } from './AcctSettings/user-bio/user-bio';
import { PaymentInfo } from './AcctSettings/payment-info/payment-info';

export const routes: Routes = [
    {path: 'home',
    component: Home,
},
    {path: 'profile',
    component: UserProfile,
},
    {path: 'Bio',
    component: UserBio,
},
    {path: 'Payment',
    component: PaymentInfo,
},

];
