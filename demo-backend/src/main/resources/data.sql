-- Student
INSERT INTO student (id, name) VALUES ('21130494', 'Tran Minh Quan');
INSERT INTO student (id, name) VALUES ('21130495', 'Nguyen Thi Quynh');

-- Course
INSERT INTO course (id, name, total_week) VALUES ('C-01', 'Lap trinh Mobile', 10);
INSERT INTO course (id, name, total_week) VALUES ('C-02', 'Chuyen de Java', 15);
INSERT INTO course (id, name, total_week) VALUES ('C-03', 'Chuyen de Web', 15);

-- Attendance
INSERT INTO attendance (course_id, student_id, week) VALUES ('C-01', '21130494', 1);
INSERT INTO attendance (course_id, student_id, week) VALUES ('C-01', '21130494', 2);
INSERT INTO attendance (course_id, student_id, week) VALUES ('C-01', '21130494', 3);
INSERT INTO attendance (course_id, student_id, week) VALUES ('C-01', '21130495', 1);
INSERT INTO attendance (course_id, student_id, week) VALUES ('C-01', '21130495', 3);