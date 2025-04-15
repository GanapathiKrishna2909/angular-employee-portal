import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiService, ApiResponse, Pagination } from '../../core/api.service';
import {
  Employee,
  EmployeeListItem,
  EmployeeFilterParams,
  Department,
  CreateEmployeeDto,
  UpdateEmployeeDto,
} from './employee.model';

export interface EmployeeListResponse {
  employees: EmployeeListItem[];
  pagination: Pagination;
}

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly ENDPOINT = 'employees';
  private readonly DEPT_ENDPOINT = 'departments';

  private employeeListSubject = new BehaviorSubject<EmployeeListItem[]>([]);
  public employeeList$ = this.employeeListSubject.asObservable();

  constructor(private apiService: ApiService) {}

  getEmployees(
    filters: EmployeeFilterParams = {}
  ): Observable<ApiResponse<EmployeeListResponse>> {
    return this.apiService
      .get<EmployeeListResponse>(this.ENDPOINT, filters as any)
      .pipe(
        tap((response) => {
          this.employeeListSubject.next(response.data.employees);
        })
      );
  }

  getEmployee(id: string): Observable<ApiResponse<Employee>> {
    return this.apiService.getById<Employee>(this.ENDPOINT, id);
  }

  createEmployee(dto: CreateEmployeeDto): Observable<ApiResponse<Employee>> {
    return this.apiService.post<Employee>(this.ENDPOINT, dto).pipe(
      tap((response) => {
        const current = this.employeeListSubject.value;
        const newItem: EmployeeListItem = {
          id: response.data.id,
          employeeId: response.data.employeeId,
          firstName: response.data.firstName,
          lastName: response.data.lastName,
          email: response.data.email,
          department: response.data.department,
          jobTitle: response.data.jobTitle,
          status: response.data.status,
          hireDate: response.data.hireDate,
          avatarUrl: response.data.avatarUrl,
        };
        this.employeeListSubject.next([newItem, ...current]);
      })
    );
  }

  updateEmployee(
    id: string,
    dto: UpdateEmployeeDto
  ): Observable<ApiResponse<Employee>> {
    return this.apiService.put<Employee>(this.ENDPOINT, id, dto).pipe(
      tap((response) => {
        const current = this.employeeListSubject.value;
        const updated = current.map((e) =>
          e.id === id
            ? {
                ...e,
                firstName: response.data.firstName,
                lastName: response.data.lastName,
                email: response.data.email,
                department: response.data.department,
                jobTitle: response.data.jobTitle,
                status: response.data.status,
              }
            : e
        );
        this.employeeListSubject.next(updated);
      })
    );
  }

  deleteEmployee(id: string): Observable<ApiResponse<void>> {
    return this.apiService.delete<void>(this.ENDPOINT, id).pipe(
      tap(() => {
        const current = this.employeeListSubject.value.filter(
          (e) => e.id !== id
        );
        this.employeeListSubject.next(current);
      })
    );
  }

  getDepartments(): Observable<ApiResponse<Department[]>> {
    return this.apiService.get<Department[]>(this.DEPT_ENDPOINT);
  }

  exportEmployees(filters: EmployeeFilterParams): Observable<Blob> {
    return this.apiService.downloadFile(`${this.ENDPOINT}/export`, filters as any);
  }

  bulkUpdateStatus(
    ids: string[],
    status: string
  ): Observable<ApiResponse<{ updated: number }>> {
    return this.apiService.post(`${this.ENDPOINT}/bulk-status`, { ids, status });
  }

  getEmployeesByDepartment(
    departmentId: string
  ): Observable<ApiResponse<EmployeeListItem[]>> {
    return this.apiService.get<EmployeeListItem[]>(
      `${this.ENDPOINT}?departmentId=${departmentId}`
    );
  }

  searchEmployees(query: string): Observable<EmployeeListItem[]> {
    return this.apiService
      .get<EmployeeListResponse>(this.ENDPOINT, { search: query, limit: 10 })
      .pipe(map((res) => res.data.employees));
  }
}

// Updated: 2023-08-29

// Updated: 2023-09-21

// Updated: 2023-10-13

// Updated: 2024-01-17

// Updated: 2024-01-22

// Updated: 2024-03-22

// Updated: 2024-04-09

// Updated: 2024-05-02

// Updated: 2024-05-23

// Updated: 2024-08-16

// Updated: 2024-12-01

// Updated: 2025-03-25

// Updated: 2025-04-04

// Updated: 2025-04-15
