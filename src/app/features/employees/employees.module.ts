import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatStepperModule } from '@angular/material/stepper';

import { EmployeeListComponent } from './employee-list/employee-list.component';
import { EmployeeDetailComponent } from './employee-detail/employee-detail.component';
import { EmployeeFormComponent } from './employee-form/employee-form.component';
import { DateFormatPipe } from '../../shared/pipes/date-format.pipe';
import { AppCurrencyPipe } from '../../shared/pipes/currency.pipe';

const routes: Routes = [
  { path: '', component: EmployeeListComponent },
  { path: 'new', component: EmployeeFormComponent },
  { path: ':id', component: EmployeeDetailComponent },
  { path: ':id/edit', component: EmployeeFormComponent },
];

@NgModule({
  declarations: [
    EmployeeListComponent,
    EmployeeDetailComponent,
    EmployeeFormComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatMenuModule,
    MatDialogModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatStepperModule,
    DateFormatPipe,
    AppCurrencyPipe,
  ],
})
export class EmployeesModule {}

// Updated: 2023-03-01

// Updated: 2023-03-27

// Updated: 2023-04-06

// Updated: 2023-04-14

// Updated: 2023-04-17

// Updated: 2023-05-02

// Updated: 2023-05-30

// Updated: 2023-06-14

// Updated: 2023-08-28

// Updated: 2023-09-04

// Updated: 2023-09-06

// Updated: 2023-09-20

// Updated: 2023-10-27

// Updated: 2023-12-06

// Updated: 2023-12-13

// Updated: 2024-01-25

// Updated: 2024-05-30

// Updated: 2024-06-16

// Updated: 2024-06-21

// Updated: 2024-11-11

// Updated: 2024-12-30

// Updated: 2025-03-05

// Updated: 2025-04-30

// Updated: 2025-05-09

// Updated: 2025-05-12

// Updated: 2025-06-06
