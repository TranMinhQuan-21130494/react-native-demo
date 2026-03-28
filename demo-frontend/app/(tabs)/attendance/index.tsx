
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { Button, Platform } from 'react-native';


export default function AttendanceScreen() {
  const router = useRouter();

  return (
    <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {Platform.OS === 'web' && (<ThemedText type="title" style={{ marginBottom: 16 }}>Hello Web</ThemedText>)}
      {Platform.OS !== 'web' && (<ThemedText type="title" style={{ marginBottom: 16 }}>Hello Mobile</ThemedText>)}
      <ThemedText type="title" style={{ marginBottom: 16 }}>Attendance</ThemedText>
      <Button
        title="Start Attendance"
        onPress={() => router.push('/(tabs)/attendance/select')}
      />
    </ThemedView>
  );
}
