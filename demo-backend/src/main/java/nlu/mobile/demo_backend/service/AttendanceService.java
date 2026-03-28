package nlu.mobile.demo_backend.service;

import nlu.mobile.demo_backend.entity.ApiResponse;
import nlu.mobile.demo_backend.entity.Attendance;
import nlu.mobile.demo_backend.entity.AttendanceId;
import nlu.mobile.demo_backend.entity.AttendanceResponseDTO;
import nlu.mobile.demo_backend.entity.Course;
import nlu.mobile.demo_backend.entity.Student;
import nlu.mobile.demo_backend.entity.StudentAttendanceDTO;
import nlu.mobile.demo_backend.repository.AttendanceRepository;
import nlu.mobile.demo_backend.repository.CourseRepository;
import nlu.mobile.demo_backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepo;

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private CourseRepository courseRepo;

    public AttendanceResponseDTO getByCourse(String courseId) {

        Course course = courseRepo.findById(courseId).orElseThrow();

        List<Student> students = studentRepo.findAll(); // đơn giản

        List<Attendance> attendances = attendanceRepo.findByCourseId(courseId);

        // map: studentId -> list week
        Map<String, List<Integer>> map = new HashMap<>();

        for (Attendance a : attendances) {
            map.computeIfAbsent(a.getStudentId(), k -> new ArrayList<>())
                    .add(a.getWeek());
        }

        List<StudentAttendanceDTO> result = new ArrayList<>();

        for (Student s : students) {
            List<Integer> weeks = map.getOrDefault(s.getId(), new ArrayList<>());

            result.add(new StudentAttendanceDTO(
                    s.getId(),
                    s.getName(),
                    weeks
            ));
        }

        return new AttendanceResponseDTO(course.getTotalWeek(), result);
    }

    public ApiResponse check(String courseId, String studentId, int week) {

        // 1. check student tồn tại
        if (!studentRepo.existsById(studentId)) {
            return new ApiResponse("FAIL", "Không tìm thấy sinh viên");
        }

        // 2. check course tồn tại (nên có)
        if (!courseRepo.existsById(courseId)) {
            return new ApiResponse("FAIL", "Lỗi");
        }

        // 3. check đã tồn tại attendance chưa
        AttendanceId id = new AttendanceId();
        id.setCourseId(courseId);
        id.setStudentId(studentId);
        id.setWeek(week);

        boolean exists = attendanceRepo.existsById(id);

        if (!exists) {
            Attendance a = new Attendance();
            a.setCourseId(courseId);
            a.setStudentId(studentId);
            a.setWeek(week);
            attendanceRepo.save(a);
        }
        String studentName = studentRepo.findById(studentId).get().getName();
        return new ApiResponse("OK", studentId + " - " + studentName + " - Tuần " + week + ": OK");
    }
}
