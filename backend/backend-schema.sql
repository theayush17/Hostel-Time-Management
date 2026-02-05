
-- Database Schema for Hostel Attendance System

CREATE TABLE students (
    reg_no VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    hostel_no VARCHAR(20),
    room_no VARCHAR(20),
    year VARCHAR(10)
);

CREATE TABLE admins (
    admin_id VARCHAR(50) PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    hostel_no VARCHAR(20)
);

CREATE TABLE attendance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_reg_no VARCHAR(50),
    date DATE NOT NULL,
    out_time TIME,
    in_time TIME,
    FOREIGN KEY (student_reg_no) REFERENCES students(reg_no)
);

-- Note: Use Spring Security with BCrypt for password hashing
-- Use JWT for stateless authentication
