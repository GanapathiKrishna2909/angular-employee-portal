import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, ApiResponse } from '../../core/api.service';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  workHours: number;
  overtime: number;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'holiday' | 'weekend';
  notes?: string;
}

export interface AttendanceFilter {
  startDate?: string;
  endDate?: string;
  employeeId?: string;
  department?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface MonthlyReport {
  employeeId: string;
  month: number;
  year: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  totalWorkHours: number;
  overtimeHours: number;
  attendancePercentage: number;
}

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  constructor(private apiService: ApiService) {}

  getAttendance(filters: AttendanceFilter): Observable<ApiResponse<{ records: AttendanceRecord[]; total: number }>> {
    return this.apiService.get('attendance', filters as any);
  }

  checkIn(employeeId: string, notes?: string): Observable<ApiResponse<AttendanceRecord>> {
    return this.apiService.post('attendance/check-in', { employeeId, notes });
  }

  checkOut(attendanceId: string, notes?: string): Observable<ApiResponse<AttendanceRecord>> {
    return this.apiService.patch('attendance', attendanceId, { checkOut: new Date().toISOString(), notes });
  }

  getMonthlyReport(employeeId: string, month: number, year: number): Observable<ApiResponse<MonthlyReport>> {
    return this.apiService.get(`attendance/monthly-report`, { employeeId, month, year });
  }

  exportAttendance(filters: AttendanceFilter): Observable<Blob> {
    return this.apiService.downloadFile('attendance/export', filters as any);
  }

  bulkMarkAttendance(date: string, records: { employeeId: string; status: string }[]): Observable<ApiResponse<{ updated: number }>> {
    return this.apiService.post('attendance/bulk', { date, records });
  }
}

// Updated: 2023-04-11

// Updated: 2023-04-14

// Updated: 2023-05-09

// Updated: 2023-05-12

// Updated: 2023-08-31

// Updated: 2023-11-09

// Updated: 2024-04-02

// Updated: 2024-04-03

// Updated: 2024-05-09

// Updated: 2024-06-23

// Updated: 2024-07-02

// Updated: 2024-09-17

// Updated: 2024-10-25

// Updated: 2025-01-16

// Updated: 2025-03-21
