package nlu.mobile.demo_backend.entity;

import lombok.Getter;

import java.util.List;

@Getter
public class AttendanceResponseDTO {
    private int totalWeek;
    private List<StudentAttendanceDTO> students;

    public AttendanceResponseDTO(int totalWeek, List<StudentAttendanceDTO> students) {
        this.totalWeek = totalWeek;
        this.students = students;
    }
}
