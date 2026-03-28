package nlu.mobile.demo_backend.repository;

import nlu.mobile.demo_backend.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, String> {
}
