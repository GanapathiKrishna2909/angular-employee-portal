import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { AttendanceComponent } from './attendance.component';
import { DateFormatPipe } from '../../shared/pipes/date-format.pipe';

const routes: Routes = [{ path: '', component: AttendanceComponent }];

@NgModule({
  declarations: [AttendanceComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    DateFormatPipe,
  ],
})
export class AttendanceModule {}

// Updated: 2023-05-03

// Updated: 2023-06-25

// Updated: 2023-08-17

// Updated: 2023-08-25

// Updated: 2023-11-07

// Updated: 2023-11-14

// Updated: 2024-02-06

// Updated: 2024-02-29

// Updated: 2024-06-04

// Updated: 2024-08-16

// Updated: 2024-10-11

// Updated: 2025-05-23
