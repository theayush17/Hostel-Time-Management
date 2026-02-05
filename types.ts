
export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export interface Student {
  regNo: string;
  name: string;
  hostelNo: string;
  roomNo: string;
  year: string;
  role: UserRole.STUDENT;
}

export interface Admin {
  id: string;
  hostelNo: string;
  role: UserRole.ADMIN;
}

export interface AttendanceRecord {
  id: string;
  studentRegNo: string;
  studentName: string;
  hostelNo: string;
  date: string;
  outTime: string | null;
  inTime: string | null;
}

export interface AuthState {
  user: Student | Admin | null;
  token: string | null;
}
