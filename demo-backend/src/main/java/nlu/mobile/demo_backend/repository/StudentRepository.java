package nlu.mobile.demo_backend.repository;

import nlu.mobile.demo_backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, String> {
}
