const BASE_URL = "http://192.168.2.7:8080/api";

export interface Course {
  id: string;
  name: string;
  totalWeek: number;
}

export interface StudentAttendance {
  studentId: string;
  name: string;
  weeks: number[];
}

export interface AttendanceResponse {
  totalWeek: number;
  students: StudentAttendance[];
}

export const getCourses = async (): Promise<Course[]> => {
  const res = await fetch(`${BASE_URL}/courses`);
  return res.json();
};

export const getAttendance = async (courseId: string): Promise<AttendanceResponse> => {
  const res = await fetch(`${BASE_URL}/attendance/${courseId}`);
  return res.json();
};

export const checkAttendance = async (
  courseId: string,
  studentId: string,
  week: number
) => {
  const res = await fetch(
    `${BASE_URL}/attendance?courseId=${courseId}&studentId=${studentId}&week=${week}`,
    { method: "POST" }
  );
  return res.json();
};