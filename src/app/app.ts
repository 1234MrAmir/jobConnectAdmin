import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdminDashboard } from './Admin/admin-dashboard/admin-dashboard';

@Component({
  imports: [RouterOutlet, AdminDashboard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('jobConnect_Admin');
}
