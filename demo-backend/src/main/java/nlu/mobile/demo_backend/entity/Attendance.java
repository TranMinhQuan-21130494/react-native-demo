package nlu.mobile.demo_backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@IdClass(AttendanceId.class)
public class Attendance {
    @Id
    private String courseId;
    @Id
    private String studentId;
    @Id
    private int week;
}
