
/**
 * HOSTEL ATTENDANCE SYSTEM - SPRING BOOT SKELETON
 * 
 * Dependencies required in pom.xml:
 * - spring-boot-starter-web
 * - spring-boot-starter-data-jpa
 * - spring-boot-starter-security
 * - jjwt (for JWT)
 * - mysql-connector-java
 */

@RestController
@RequestMapping("/api/auth")
class AuthController {
    @PostMapping("/student/register")
    public ResponseEntity<?> registerStudent(@RequestBody StudentDTO dto) { 
        // Hash password and save to DB
    }
    
    @PostMapping("/student/login")
    public ResponseEntity<?> loginStudent(@RequestBody LoginRequest req) { 
        // Validate credentials and return JWT
    }
}

@RestController
@RequestMapping("/api/attendance")
class AttendanceController {
    @PostMapping("/scan")
    public ResponseEntity<?> scanQR(@AuthenticationPrincipal User user) {
        // Logic: if no OUT today, mark OUT. 
        // If OUT exists but no IN, mark IN.
    }
    
    @GetMapping("/records")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getRecords(@RequestParam String date, @RequestParam String hostel) {
        // Return attendance list for admin
    }
}
