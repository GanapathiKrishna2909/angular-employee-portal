import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  pagination?: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  [key: string]: unknown;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  get<T>(endpoint: string, params?: QueryParams): Observable<ApiResponse<T>> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          httpParams = httpParams.set(key, String(value));
        }
      });
    }
    return this.http
      .get<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, {
        params: httpParams,
      })
      .pipe(
        retry({ count: 2, delay: 1000 }),
        catchError(this.handleError)
      );
  }

  getById<T>(endpoint: string, id: string | number): Observable<ApiResponse<T>> {
    return this.http
      .get<ApiResponse<T>>(`${this.baseUrl}/${endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  post<T>(endpoint: string, body: unknown): Observable<ApiResponse<T>> {
    return this.http
      .post<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, body)
      .pipe(catchError(this.handleError));
  }

  put<T>(
    endpoint: string,
    id: string | number,
    body: unknown
  ): Observable<ApiResponse<T>> {
    return this.http
      .put<ApiResponse<T>>(`${this.baseUrl}/${endpoint}/${id}`, body)
      .pipe(catchError(this.handleError));
  }

  patch<T>(
    endpoint: string,
    id: string | number,
    body: unknown
  ): Observable<ApiResponse<T>> {
    return this.http
      .patch<ApiResponse<T>>(`${this.baseUrl}/${endpoint}/${id}`, body)
      .pipe(catchError(this.handleError));
  }

  delete<T>(endpoint: string, id: string | number): Observable<ApiResponse<T>> {
    return this.http
      .delete<ApiResponse<T>>(`${this.baseUrl}/${endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  uploadFile<T>(endpoint: string, formData: FormData): Observable<ApiResponse<T>> {
    const headers = new HttpHeaders();
    // Don't set Content-Type; browser sets it with boundary
    return this.http
      .post<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, formData, {
        headers,
        reportProgress: true,
      })
      .pipe(catchError(this.handleError));
  }

  downloadFile(endpoint: string, params?: QueryParams): Observable<Blob> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          httpParams = httpParams.set(key, String(value));
        }
      });
    }
    return this.http
      .get(`${this.baseUrl}/${endpoint}`, {
        params: httpParams,
        responseType: 'blob',
      })
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unexpected error occurred';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else if (error.status) {
      switch (error.status) {
        case 400:
          errorMessage = error.error?.message || 'Bad request';
          break;
        case 401:
          errorMessage = 'Unauthorized. Please log in again.';
          break;
        case 403:
          errorMessage = 'Access denied. Insufficient permissions.';
          break;
        case 404:
          errorMessage = 'The requested resource was not found.';
          break;
        case 409:
          errorMessage = error.error?.message || 'Conflict: resource already exists.';
          break;
        case 422:
          errorMessage = error.error?.message || 'Validation error.';
          break;
        case 500:
          errorMessage = 'Internal server error. Please try again later.';
          break;
        default:
          errorMessage = `Error ${error.status}: ${error.statusText}`;
      }
    }
    return throwError(() => new Error(errorMessage));
  }
}

// Updated: 2023-02-22

// Updated: 2023-03-26

// Updated: 2023-04-19

// Updated: 2023-05-15

// Updated: 2023-05-29

// Updated: 2023-07-07

// Updated: 2023-08-10

// Updated: 2023-09-12

// Updated: 2024-05-31

// Updated: 2024-07-09

// Updated: 2024-07-10

// Updated: 2024-11-19

// Updated: 2025-03-06

// Updated: 2025-04-29
