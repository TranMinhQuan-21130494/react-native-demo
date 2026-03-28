package nlu.mobile.demo_backend.repository;

import nlu.mobile.demo_backend.entity.Attendance;
import nlu.mobile.demo_backend.entity.AttendanceId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, AttendanceId> {
    List<Attendance> findByCourseId(String courseId);
}
