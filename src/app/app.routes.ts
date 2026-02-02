import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { RoleGuard } from './guards/role.guard';


export const routes: Routes = [
    { path: 'login', component: LoginComponent }, 
    { path: 'admin', component: AdminDashboardComponent, canActivate: [RoleGuard], data: { role: 'admin' } }, 
    { path: 'user', component: UserDashboardComponent,canActivate: [RoleGuard], data: { role: 'user' } }, 
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: '**', redirectTo: '/login' }
];
