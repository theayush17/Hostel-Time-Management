
import { Student, Admin, AttendanceRecord, UserRole } from '../types';

// Simulation of a persistent database using localStorage
const STORAGE_KEYS = {
  STUDENTS: 'hostel_students',
  ADMINS: 'hostel_admins',
  ATTENDANCE: 'hostel_attendance',
};

class MockBackend {
  private getStudents(): any[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]');
  }

  private getAdmins(): any[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMINS) || '[]');
  }

  private getAttendance(): AttendanceRecord[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ATTENDANCE) || '[]');
  }

  registerStudent(data: any) {
    const students = this.getStudents();
    if (students.find(s => s.regNo === data.regNo)) throw new Error('Student already registered');
    students.push({ ...data, role: UserRole.STUDENT });
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    return { success: true };
  }

  loginStudent(regNo: string, pass: string) {
    const students = this.getStudents();
    const student = students.find(s => s.regNo === regNo && s.password === pass);
    if (!student) throw new Error('Invalid credentials');
    const { password, ...user } = student;
    return { user, token: 'mock-jwt-token-' + Date.now() };
  }

  registerAdmin(data: any) {
    const admins = this.getAdmins();
    if (admins.find(a => a.id === data.id)) throw new Error('Admin already registered');
    admins.push({ ...data, role: UserRole.ADMIN });
    localStorage.setItem(STORAGE_KEYS.ADMINS, JSON.stringify(admins));
    return { success: true };
  }

  loginAdmin(id: string, pass: string) {
    const admins = this.getAdmins();
    const admin = admins.find(a => a.id === id && a.password === pass);
    if (!admin) throw new Error('Invalid credentials');
    const { password, ...user } = admin;
    return { user, token: 'mock-jwt-admin-token-' + Date.now() };
  }

  scanQR(student: Student) {
    const attendance = this.getAttendance();
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Check if entry exists for today
    let record = attendance.find(r => r.studentRegNo === student.regNo && r.date === today);

    if (!record) {
      // First scan: OUT
      record = {
        id: Math.random().toString(36).substr(2, 9),
        studentRegNo: student.regNo,
        studentName: student.name,
        hostelNo: student.hostelNo,
        date: today,
        outTime: now,
        inTime: null,
      };
      attendance.push(record);
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
      return { type: 'OUT', time: now };
    } else {
      // Second scan: IN
      if (record.inTime) {
        throw new Error('Attendance for today already completed.');
      }
      record.inTime = now;
      localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
      return { type: 'IN', time: now };
    }
  }

  getTodayStats(regNo: string) {
    const attendance = this.getAttendance();
    const today = new Date().toISOString().split('T')[0];
    return attendance.find(r => r.studentRegNo === regNo && r.date === today);
  }

  getAllAttendance(hostelNo?: string, date?: string) {
    let attendance = this.getAttendance();
    if (hostelNo) attendance = attendance.filter(a => a.hostelNo === hostelNo);
    if (date) attendance = attendance.filter(a => a.date === date);
    return attendance;
  }
}

export const backend = new MockBackend();
