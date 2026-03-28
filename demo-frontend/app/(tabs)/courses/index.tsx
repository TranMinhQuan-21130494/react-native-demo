
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';

import { AttendanceResponse, Course, getAttendance, getCourses } from '../../../api/api';

export default function CoursesScreen() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceResponse | null>>({});
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});
  const [openCourse, setOpenCourse] = useState<string | null>(null);

  useEffect(() => {
    getCourses().then(setCourses);
  }, []);

  const handleToggleCourse = async (courseId: string) => {
    setOpenCourse((prev) => (prev === courseId ? null : courseId));
    // Always fetch attendance when opening
    setLoadingMap((prev) => ({ ...prev, [courseId]: true }));
    try {
      const res = await getAttendance(courseId);
      setAttendanceMap((prev) => ({ ...prev, [courseId]: res }));
    } catch (e) {
      setAttendanceMap((prev) => ({ ...prev, [courseId]: null }));
    } finally {
      setLoadingMap((prev) => ({ ...prev, [courseId]: false }));
    }
  };

  return (
    <ThemedView style={{ flex: 1, padding: 16 }}>
      <ThemedText type="title" style={{ marginBottom: 8 }}>Courses</ThemedText>
      <ScrollView>
        {courses.map((course) => (
          <Collapsible
            key={course.id}
            title={course.name}
            isOpen={openCourse === course.id}
            onToggle={() => handleToggleCourse(course.id)}
          >
            {openCourse === course.id && loadingMap[course.id] && (
              <View style={{ padding: 16, alignItems: 'center' }}>
                <ActivityIndicator size="small" color="#888" />
                <ThemedText style={{ marginTop: 8 }}>Loading attendance...</ThemedText>
              </View>
            )}
            {openCourse === course.id && !loadingMap[course.id] && attendanceMap[course.id] && (
              <AttendanceTable attendance={attendanceMap[course.id]!} />
            )}
          </Collapsible>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

function AttendanceTable({ attendance }: { attendance: AttendanceResponse }) {
  // Table header: StudentID | Name | Week 1 | Week 2 | ...
  const weeks = Array.from({ length: attendance.totalWeek }, (_, i) => i + 1);
  return (
    <ScrollView horizontal style={{ marginBottom: 12 }}>
      <View style={{ minWidth: 400, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, overflow: 'hidden' }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', backgroundColor: '#f0f0f0', padding: 6 }}>
          <ThemedText style={{ width: 80, fontWeight: 'bold' }}>StudentID</ThemedText>
          <ThemedText style={{ flex: 1, fontWeight: 'bold' }}>Name</ThemedText>
          {weeks.map((w) => (
            <ThemedText key={w} style={{ width: 36, textAlign: 'center', fontWeight: 'bold' }}>W{w}</ThemedText>
          ))}
        </View>
        {/* Rows */}
        <ScrollView style={{ maxHeight: 320 }}>
          {attendance.students.map((student) => (
            <View key={student.studentId} style={{ flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#eee', padding: 6, alignItems: 'center' }}>
              <ThemedText style={{ width: 80 }}>{student.studentId}</ThemedText>
              <ThemedText style={{ flex: 1 }}>{student.name}</ThemedText>
              {weeks.map((w) => (
                <View key={w} style={{ width: 36, alignItems: 'center' }}>
                  {student.weeks.includes(w) ? (
                    <IconSymbol name="check" color="#4caf50" size={20} />
                  ) : (
                    <IconSymbol name="close" color="#f44336" size={20} />
                  )}
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}