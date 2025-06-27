import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgChartsModule } from 'ng2-charts';

import { DashboardComponent } from './dashboard.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
];

@NgModule({
  declarations: [DashboardComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    NgChartsModule,
  ],
})
export class DashboardModule {}

// Updated: 2023-02-20

// Updated: 2023-03-23

// Updated: 2023-04-28

// Updated: 2023-05-29

// Updated: 2023-06-23

// Updated: 2023-08-17

// Updated: 2023-08-29

// Updated: 2023-10-18

// Updated: 2024-01-29

// Updated: 2024-02-02

// Updated: 2024-02-26

// Updated: 2024-04-03

// Updated: 2024-09-06

// Updated: 2024-10-07

// Updated: 2024-11-15

// Updated: 2024-11-18

// Updated: 2025-01-30

// Updated: 2025-02-11

// Updated: 2025-02-25

// Updated: 2025-04-11

// Updated: 2025-06-27

// Updated: 2025-06-27
