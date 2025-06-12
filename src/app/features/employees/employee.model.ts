export type EmployeeStatus = 'active' | 'inactive' | 'on_leave' | 'terminated';
export type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say';
export type EmploymentType = 'full_time' | 'part_time' | 'contract' | 'intern';

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface Employee {
  id: string;
  employeeId: string; // e.g., EMP-0042
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  avatarUrl?: string;

  // Employment details
  department: string;
  departmentId: string;
  jobTitle: string;
  managerId?: string;
  managerName?: string;
  employmentType: EmploymentType;
  status: EmployeeStatus;
  hireDate: string;
  terminationDate?: string;

  // Compensation
  baseSalary: number;
  currency: string;

  // Contact
  address: Address;
  emergencyContact: EmergencyContact;

  // Metadata
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeListItem {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  jobTitle: string;
  status: EmployeeStatus;
  hireDate: string;
  avatarUrl?: string;
}

export interface EmployeeFilterParams {
  search?: string;
  department?: string;
  status?: EmployeeStatus;
  employmentType?: EmploymentType;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface Department {
  id: string;
  name: string;
  headId?: string;
  headName?: string;
  employeeCount: number;
  createdAt: string;
}

export interface CreateEmployeeDto {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  departmentId: string;
  jobTitle: string;
  managerId?: string;
  employmentType: EmploymentType;
  hireDate: string;
  baseSalary: number;
  currency: string;
  address: Address;
  emergencyContact: EmergencyContact;
}

export type UpdateEmployeeDto = Partial<CreateEmployeeDto>;

// Updated: 2023-03-27

// Updated: 2023-08-15

// Updated: 2023-12-03

// Updated: 2023-12-12

// Updated: 2023-12-13

// Updated: 2024-01-25

// Updated: 2024-03-19

// Updated: 2024-03-21

// Updated: 2024-03-25

// Updated: 2024-04-01

// Updated: 2024-09-26

// Updated: 2024-10-06

// Updated: 2024-12-10

// Updated: 2025-01-16

// Updated: 2025-05-15

// Updated: 2025-05-22

// Updated: 2025-06-12
