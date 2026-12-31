import { Routes } from '@angular/router';
import { AdminDashboard } from './Admin/admin-dashboard/admin-dashboard';
import { RecruiterApproval } from './Admin/recruiter-approval/recruiter-approval';

export const routes: Routes = [
    { path: '', component: AdminDashboard },
    { path: 'admin-dashboard', component: AdminDashboard },
    { path: 'confirm-recruiter-account', component: RecruiterApproval },
];
