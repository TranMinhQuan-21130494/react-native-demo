import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, TextInput } from 'react-native';
import { Course, getCourses } from '../../../api/api';

export default function SelectScreen() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [week, setWeek] = useState(1);
  const router = useRouter();

  useEffect(() => {
    getCourses().then(setCourses);
  }, []);

  return (
    <ThemedView style={{ flex: 1, padding: 20 }}>
      <ThemedText type="title" style={{ marginBottom: 8 }}>Select Course:</ThemedText>
      <Picker
        selectedValue={selectedCourse}
        onValueChange={(itemValue) => setSelectedCourse(itemValue)}
        style={{ marginBottom: 16 }}
      >
        <Picker.Item label="Select a course..." value={null} />
        {courses.map((item) => (
          <Picker.Item key={item.id} label={`${item.id} - ${item.name}`} value={item.id} />
        ))}
      </Picker>
      <ThemedText style={{ marginTop: 16 }}>Week:</ThemedText>
      <ThemedView style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
        <Button title="-" onPress={() => setWeek(Math.max(1, week - 1))} />
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 6,
            paddingHorizontal: 12,
            marginHorizontal: 8,
            width: 60,
            height: 36,
            textAlign: 'center',
            backgroundColor: '#fff',
          }}
          keyboardType="numeric"
          value={week.toString()}
          onChangeText={text => {
            const num = parseInt(text);
            if (!isNaN(num) && num > 0) setWeek(num);
          }}
        />
        <Button title="+" onPress={() => setWeek(week + 1)} />
      </ThemedView>
      <Button
        title="Next: Scan Student ID"
        onPress={() => {
          if (!selectedCourse) return alert('Please select a course');
          router.push({
            pathname: '/(tabs)/attendance/scan',
            params: { courseId: selectedCourse, week: String(week) }
          });
        }}
      />
    </ThemedView>
  );
}
