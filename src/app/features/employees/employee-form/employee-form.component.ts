import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

import { EmployeeService } from '../employee.service';
import { Department } from '../employee.model';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeFormComponent implements OnInit, OnDestroy {
  employeeForm!: FormGroup;
  isEditMode = false;
  employeeId: string | null = null;
  isLoading = false;
  isSaving = false;
  departments: Department[] = [];
  currentStep = 0;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadDepartments();

    this.employeeId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.employeeId && this.route.snapshot.url.some(s => s.path === 'edit');

    if (this.isEditMode && this.employeeId) {
      this.loadEmployee(this.employeeId);
    }
  }

  private initForm(): void {
    this.employeeForm = this.fb.group({
      personalInfo: this.fb.group({
        firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
        email: ['', [Validators.required, Validators.email]],
        phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-()]{7,20}$/)]],
        dateOfBirth: ['', Validators.required],
        gender: ['', Validators.required],
      }),
      employmentInfo: this.fb.group({
        departmentId: ['', Validators.required],
        jobTitle: ['', [Validators.required, Validators.maxLength(100)]],
        managerId: [''],
        employmentType: ['full_time', Validators.required],
        hireDate: ['', Validators.required],
        baseSalary: [null, [Validators.required, Validators.min(0)]],
        currency: ['USD', Validators.required],
      }),
      addressInfo: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required],
        zip: ['', Validators.required],
        country: ['', Validators.required],
      }),
      emergencyContact: this.fb.group({
        name: ['', Validators.required],
        relationship: ['', Validators.required],
        phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-()]{7,20}$/)]],
        email: ['', Validators.email],
      }),
    });
  }

  private loadDepartments(): void {
    this.employeeService
      .getDepartments()
      .pipe(takeUntil(this.destroy$))
      .subscribe((res) => {
        this.departments = res.data;
        this.cdr.markForCheck();
      });
  }

  private loadEmployee(id: string): void {
    this.isLoading = true;
    this.cdr.markForCheck();

    this.employeeService
      .getEmployee(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          const emp = res.data;
          this.employeeForm.patchValue({
            personalInfo: {
              firstName: emp.firstName,
              lastName: emp.lastName,
              email: emp.email,
              phone: emp.phone,
              dateOfBirth: emp.dateOfBirth,
              gender: emp.gender,
            },
            employmentInfo: {
              departmentId: emp.departmentId,
              jobTitle: emp.jobTitle,
              managerId: emp.managerId,
              employmentType: emp.employmentType,
              hireDate: emp.hireDate,
              baseSalary: emp.baseSalary,
              currency: emp.currency,
            },
            addressInfo: emp.address,
            emergencyContact: emp.emergencyContact,
          });
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.isLoading = false;
          this.snackBar.open('Failed to load employee data', 'Close', { duration: 4000 });
          this.router.navigate(['/employees']);
        },
      });
  }

  get personalInfo(): FormGroup {
    return this.employeeForm.get('personalInfo') as FormGroup;
  }

  get employmentInfo(): FormGroup {
    return this.employeeForm.get('employmentInfo') as FormGroup;
  }

  get addressInfo(): FormGroup {
    return this.employeeForm.get('addressInfo') as FormGroup;
  }

  get emergencyContact(): FormGroup {
    return this.employeeForm.get('emergencyContact') as FormGroup;
  }

  getFieldError(group: FormGroup, field: string): string {
    const control = group.get(field);
    if (!control || !control.touched || !control.errors) return '';
    if (control.errors['required']) return `${field} is required`;
    if (control.errors['email']) return 'Invalid email address';
    if (control.errors['minlength'])
      return `Minimum ${control.errors['minlength'].requiredLength} characters`;
    if (control.errors['pattern']) return 'Invalid format';
    if (control.errors['min']) return 'Must be a positive value';
    return 'Invalid value';
  }

  submit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      this.snackBar.open('Please fix form errors before saving', 'Close', { duration: 3000 });
      return;
    }

    const formValue = this.employeeForm.getRawValue();
    const dto = {
      ...formValue.personalInfo,
      ...formValue.employmentInfo,
      address: formValue.addressInfo,
      emergencyContact: formValue.emergencyContact,
    };

    this.isSaving = true;
    this.cdr.markForCheck();

    const operation = this.isEditMode && this.employeeId
      ? this.employeeService.updateEmployee(this.employeeId, dto)
      : this.employeeService.createEmployee(dto);

    operation.pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        this.isSaving = false;
        this.snackBar.open(
          `Employee ${this.isEditMode ? 'updated' : 'created'} successfully`,
          'Close',
          { duration: 3000 }
        );
        this.router.navigate(['/employees', res.data.id]);
      },
      error: (err) => {
        this.isSaving = false;
        this.snackBar.open(err.message || 'Save failed', 'Close', {
          duration: 4000,
          panelClass: 'snack-error',
        });
        this.cdr.markForCheck();
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/employees']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

// Updated: 2023-02-23

// Updated: 2023-03-23

// Updated: 2023-06-07

// Updated: 2023-09-04

// Updated: 2024-01-22

// Updated: 2024-07-15

// Updated: 2024-08-02

// Updated: 2024-11-18

// Updated: 2024-12-11

// Updated: 2024-12-11

// Updated: 2025-01-06

// Updated: 2025-02-25

// Updated: 2025-02-26

// Updated: 2025-05-15

// Updated: 2025-06-13
