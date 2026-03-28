package nlu.mobile.demo_backend.entity;

import lombok.Getter;

import java.util.List;

@Getter
public class StudentAttendanceDTO {
    private String studentId;
    private String name;
    private List<Integer> weeks;

    public StudentAttendanceDTO(String studentId, String name, List<Integer> weeks) {
        this.studentId = studentId;
        this.name = name;
        this.weeks = weeks;
    }
}
