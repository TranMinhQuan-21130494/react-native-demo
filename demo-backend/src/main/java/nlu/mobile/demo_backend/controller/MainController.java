package nlu.mobile.demo_backend.controller;

import nlu.mobile.demo_backend.entity.ApiResponse;
import nlu.mobile.demo_backend.entity.AttendanceResponseDTO;
import nlu.mobile.demo_backend.entity.Course;
import nlu.mobile.demo_backend.repository.CourseRepository;
import nlu.mobile.demo_backend.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class MainController {

    @Autowired
    private CourseRepository courseRepo;

    @Autowired
    private AttendanceService attendanceService;

    @GetMapping("/checkServer")
    public ApiResponse checkServer() {
        return new ApiResponse("OK", "Im alive");
    }

    // danh sách course
    @GetMapping("/courses")
    public List<Course> getCourses() {
        return courseRepo.findAll();
    }

    // attendance theo course
    @GetMapping("/attendance/{courseId}")
    public AttendanceResponseDTO getAttendance(@PathVariable String courseId) {
        return attendanceService.getByCourse(courseId);
    }

    // điểm danh
    @PostMapping("/attendance")
    public ApiResponse check(
            @RequestParam String courseId,
            @RequestParam String studentId,
            @RequestParam int week
    ) {
        return attendanceService.check(courseId, studentId, week);
    }
}
