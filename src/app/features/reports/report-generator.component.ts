import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

import { ApiService } from '../../core/api.service';

export type ReportType =
  | 'employee_summary'
  | 'attendance_monthly'
  | 'leave_utilization'
  | 'payroll_summary'
  | 'headcount_by_dept'
  | 'turnover_analysis';

export type ExportFormat = 'csv' | 'xlsx' | 'pdf';

export interface ReportDefinition {
  type: ReportType;
  label: string;
  description: string;
  icon: string;
  supportedFormats: ExportFormat[];
}

@Component({
  selector: 'app-report-generator',
  templateUrl: './report-generator.component.html',
  styleUrls: ['./report-generator.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportGeneratorComponent implements OnInit, OnDestroy {
  filterForm!: FormGroup;
  isGenerating = false;
  reportPreviewData: any[] = [];
  reportColumns: string[] = [];
  selectedReport: ReportDefinition | null = null;
  totalRows = 0;

  reportTypes: ReportDefinition[] = [
    {
      type: 'employee_summary',
      label: 'Employee Summary',
      description: 'Comprehensive employee list with demographics, tenure, and status',
      icon: 'people',
      supportedFormats: ['csv', 'xlsx', 'pdf'],
    },
    {
      type: 'attendance_monthly',
      label: 'Monthly Attendance',
      description: 'Attendance rates, late arrivals, and absences by employee',
      icon: 'event_available',
      supportedFormats: ['csv', 'xlsx'],
    },
    {
      type: 'leave_utilization',
      label: 'Leave Utilization',
      description: 'Leave taken vs. available by type and department',
      icon: 'beach_access',
      supportedFormats: ['csv', 'xlsx', 'pdf'],
    },
    {
      type: 'headcount_by_dept',
      label: 'Headcount by Department',
      description: 'Current headcount breakdown with growth trends',
      icon: 'account_tree',
      supportedFormats: ['csv', 'xlsx'],
    },
    {
      type: 'turnover_analysis',
      label: 'Turnover Analysis',
      description: 'Attrition rates, exit reasons, and retention metrics',
      icon: 'swap_horiz',
      supportedFormats: ['csv', 'xlsx', 'pdf'],
    },
  ];

  departments: string[] = ['Engineering', 'HR', 'Finance', 'Sales', 'Marketing', 'Operations'];
  exportFormats: { value: ExportFormat; label: string; icon: string }[] = [
    { value: 'csv', label: 'CSV', icon: 'table_view' },
    { value: 'xlsx', label: 'Excel', icon: 'grid_on' },
    { value: 'pdf', label: 'PDF', icon: 'picture_as_pdf' },
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    const today = new Date();
    const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    this.filterForm = this.fb.group({
      reportType: ['', Validators.required],
      startDate: [firstOfMonth, Validators.required],
      endDate: [today, Validators.required],
      departments: [[]],
      exportFormat: ['xlsx'],
      includeInactive: [false],
      groupBy: ['department'],
    });

    this.filterForm.get('reportType')?.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((type) => {
        this.selectedReport = this.reportTypes.find((r) => r.type === type) ?? null;
        this.reportPreviewData = [];
        this.reportColumns = [];
        this.cdr.markForCheck();
      });
  }

  generateReport(): void {
    if (this.filterForm.invalid) {
      this.filterForm.markAllAsTouched();
      return;
    }

    const params = this.filterForm.getRawValue();
    this.isGenerating = true;
    this.cdr.markForCheck();

    this.apiService
      .get<{ columns: string[]; rows: any[]; total: number }>('reports/preview', params)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.reportColumns = res.data.columns;
          this.reportPreviewData = res.data.rows.slice(0, 50);
          this.totalRows = res.data.total;
          this.isGenerating = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.isGenerating = false;
          this.snackBar.open(err.message || 'Report generation failed', 'Close', { duration: 4000 });
          this.cdr.markForCheck();
        },
      });
  }

  exportReport(format: ExportFormat): void {
    const params = { ...this.filterForm.getRawValue(), format };
    this.apiService
      .downloadFile('reports/export', params)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `report-${params.reportType}-${Date.now()}.${format}`;
          a.click();
          URL.revokeObjectURL(url);
          this.snackBar.open('Report downloaded!', 'Close', { duration: 2000 });
        },
        error: () => {
          this.snackBar.open('Export failed', 'Close', { duration: 4000 });
        },
      });
  }

  resetForm(): void {
    this.filterForm.reset();
    this.reportPreviewData = [];
    this.reportColumns = [];
    this.selectedReport = null;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-03-02

// Updated: 2023-03-07

// Updated: 2023-03-10

// Updated: 2023-03-13

// Updated: 2023-03-14

// Updated: 2023-10-19

// Updated: 2024-01-17

// Updated: 2024-05-15

// Updated: 2024-05-23

// Updated: 2024-09-24

// Updated: 2024-10-07

// Updated: 2024-10-22

// Updated: 2024-11-08

// Updated: 2024-11-12

// Updated: 2024-12-03

// Updated: 2025-01-09

// Updated: 2025-02-22

// Updated: 2025-02-22

// Updated: 2025-03-28

// Updated: 2025-06-24
