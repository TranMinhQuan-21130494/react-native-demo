package nlu.mobile.demo_backend.entity;

import lombok.Setter;

import java.io.Serializable;

@Setter
public class AttendanceId implements Serializable {
    private String courseId;
    private String studentId;
    private int week;
}
