import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormControl } from '@angular/forms';
import {
  Subject,
  debounceTime,
  distinctUntilChanged,
  takeUntil,
} from 'rxjs';
import { Router } from '@angular/router';

import { EmployeeService } from '../employee.service';
import {
  EmployeeListItem,
  EmployeeStatus,
  EmployeeFilterParams,
} from '../employee.model';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeListComponent implements OnInit, OnDestroy {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns = [
    'avatar',
    'employeeId',
    'name',
    'department',
    'jobTitle',
    'status',
    'hireDate',
    'actions',
  ];

  dataSource = new MatTableDataSource<EmployeeListItem>();
  totalCount = 0;
  isLoading = false;
  selectedRows = new Set<string>();

  searchControl = new FormControl('');
  statusFilter = new FormControl('');
  departmentFilter = new FormControl('');

  currentFilters: EmployeeFilterParams = {
    page: 1,
    limit: 20,
    sortBy: 'firstName',
    sortOrder: 'asc',
  };

  statusOptions: { value: EmployeeStatus | ''; label: string }[] = [
    { value: '', label: 'All Statuses' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'on_leave', label: 'On Leave' },
    { value: 'terminated', label: 'Terminated' },
  ];

  departments: string[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.setupSearchDebounce();
    this.setupFilterSubscriptions();
  }

  private setupSearchDebounce(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((query) => {
        this.currentFilters = {
          ...this.currentFilters,
          search: query || undefined,
          page: 1,
        };
        this.loadEmployees();
      });
  }

  private setupFilterSubscriptions(): void {
    this.statusFilter.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((status) => {
        this.currentFilters = {
          ...this.currentFilters,
          status: (status as EmployeeStatus) || undefined,
          page: 1,
        };
        this.loadEmployees();
      });

    this.departmentFilter.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((dept) => {
        this.currentFilters = {
          ...this.currentFilters,
          department: dept || undefined,
          page: 1,
        };
        this.loadEmployees();
      });
  }

  loadEmployees(): void {
    this.isLoading = true;
    this.cdr.markForCheck();

    this.employeeService
      .getEmployees(this.currentFilters)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.dataSource.data = response.data.employees;
          this.totalCount = response.data.pagination.total;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.isLoading = false;
          this.snackBar.open(
            err.message || 'Failed to load employees',
            'Close',
            { duration: 4000, panelClass: 'snack-error' }
          );
          this.cdr.markForCheck();
        },
      });
  }

  onSortChange(sort: Sort): void {
    this.currentFilters = {
      ...this.currentFilters,
      sortBy: sort.active,
      sortOrder: sort.direction as 'asc' | 'desc',
    };
    this.loadEmployees();
  }

  onPageChange(event: PageEvent): void {
    this.currentFilters = {
      ...this.currentFilters,
      page: event.pageIndex + 1,
      limit: event.pageSize,
    };
    this.loadEmployees();
  }

  viewEmployee(id: string): void {
    this.router.navigate(['/employees', id]);
  }

  editEmployee(id: string): void {
    this.router.navigate(['/employees', id, 'edit']);
  }

  deleteEmployee(id: string, name: string): void {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;
    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.snackBar.open(`${name} deleted successfully`, 'Close', { duration: 3000 });
        this.loadEmployees();
      },
      error: (err) => {
        this.snackBar.open(err.message || 'Delete failed', 'Close', {
          duration: 4000,
          panelClass: 'snack-error',
        });
      },
    });
  }

  exportEmployees(): void {
    this.employeeService.exportEmployees(this.currentFilters).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `employees-${Date.now()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      },
      error: () => {
        this.snackBar.open('Export failed', 'Close', { duration: 3000 });
      },
    });
  }

  getStatusClass(status: EmployeeStatus): string {
    const classMap: Record<EmployeeStatus, string> = {
      active: 'status-active',
      inactive: 'status-inactive',
      on_leave: 'status-leave',
      terminated: 'status-terminated',
    };
    return classMap[status] ?? '';
  }

  getInitials(firstName: string, lastName: string): string {
    return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-02-27

// Updated: 2023-03-09

// Updated: 2023-04-07

// Updated: 2023-06-14

// Updated: 2023-06-27

// Updated: 2023-07-11

// Updated: 2023-07-30

// Updated: 2023-08-31

// Updated: 2023-10-12

// Updated: 2023-10-30

// Updated: 2023-12-27

// Updated: 2023-12-29

// Updated: 2024-01-01

// Updated: 2024-01-04

// Updated: 2024-01-25

// Updated: 2024-05-09

// Updated: 2024-06-18

// Updated: 2024-07-10

// Updated: 2024-07-22

// Updated: 2024-08-07

// Updated: 2024-09-12

// Updated: 2024-09-30

// Updated: 2025-01-03

// Updated: 2025-02-06

// Updated: 2025-02-11

// Updated: 2025-02-14

// Updated: 2025-04-22
