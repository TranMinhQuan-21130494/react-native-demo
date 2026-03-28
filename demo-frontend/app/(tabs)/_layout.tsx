import { Tabs } from 'expo-router';

export default function Layout() {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen
        name="attendance"
        options={{ title: "Attendance" }}
      />
      <Tabs.Screen
        name="courses"
        options={{ title: "Courses" }}
      />
    </Tabs>
  );
}