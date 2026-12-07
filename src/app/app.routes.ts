import { Routes } from '@angular/router';
import { PageUserComponent } from './pages/page-user/page-user.component';
import { PageVehiculeComponent } from './pages/page-vehicule/page-vehicule.component';

export const routes: Routes = [
    {path: 'userPage', component: PageUserComponent, pathMatch: 'full'},
    {path: 'vehiculePage', component: PageVehiculeComponent, pathMatch: 'full'}, 
    {path: '', redirectTo: 'userPage', pathMatch: 'full'}
];
