import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService, ApiResponse } from '../../core/api.service';

export type LeaveType = 'annual' | 'sick' | 'maternity' | 'paternity' | 'unpaid' | 'emergency';
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar?: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: LeaveStatus;
  approverId?: string;
  approverName?: string;
  approvedAt?: string;
  rejectedReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LeaveBalance {
  employeeId: string;
  annual: { total: number; used: number; remaining: number };
  sick: { total: number; used: number; remaining: number };
  maternity: { total: number; used: number; remaining: number };
  paternity: { total: number; used: number; remaining: number };
}

export interface CreateLeaveRequestDto {
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
}

@Injectable({ providedIn: 'root' })
export class LeaveService {
  constructor(private apiService: ApiService) {}

  getLeaveRequests(filters?: any): Observable<ApiResponse<{ requests: LeaveRequest[]; total: number }>> {
    return this.apiService.get('leave-requests', filters);
  }

  getMyLeaveRequests(filters?: any): Observable<ApiResponse<{ requests: LeaveRequest[]; total: number }>> {
    return this.apiService.get('leave-requests/my', filters);
  }

  createLeaveRequest(dto: CreateLeaveRequestDto): Observable<ApiResponse<LeaveRequest>> {
    return this.apiService.post('leave-requests', dto);
  }

  cancelLeaveRequest(id: string): Observable<ApiResponse<LeaveRequest>> {
    return this.apiService.patch('leave-requests', id, { status: 'cancelled' });
  }

  approveLeaveRequest(id: string, comment?: string): Observable<ApiResponse<LeaveRequest>> {
    return this.apiService.patch('leave-requests', id, { status: 'approved', comment });
  }

  rejectLeaveRequest(id: string, reason: string): Observable<ApiResponse<LeaveRequest>> {
    return this.apiService.patch('leave-requests', id, { status: 'rejected', rejectedReason: reason });
  }

  getLeaveBalance(employeeId: string): Observable<ApiResponse<LeaveBalance>> {
    return this.apiService.get(`leave-balance/${employeeId}`);
  }

  getPendingApprovals(): Observable<ApiResponse<{ requests: LeaveRequest[]; total: number }>> {
    return this.apiService.get('leave-requests', { status: 'pending' });
  }
}

// Updated: 2023-02-26

// Updated: 2023-03-16

// Updated: 2023-04-04

// Updated: 2023-04-27

// Updated: 2023-05-22

// Updated: 2023-06-07

// Updated: 2023-06-08

// Updated: 2023-08-28

// Updated: 2023-10-31

// Updated: 2024-02-16

// Updated: 2024-04-11

// Updated: 2024-04-22

// Updated: 2024-07-18

// Updated: 2024-12-04

// Updated: 2024-12-16

// Updated: 2025-01-18

// Updated: 2025-06-25
