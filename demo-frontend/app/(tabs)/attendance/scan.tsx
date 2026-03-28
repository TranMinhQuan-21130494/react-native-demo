import { CameraView, useCameraPermissions } from 'expo-camera';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Button, Linking, StyleSheet, Text, View } from 'react-native';
import { checkAttendance } from '../../../api/api';

export default function ScanScreen() {
  const { courseId, week } = useLocalSearchParams();
  const courseIdStr = Array.isArray(courseId) ? courseId[0] : courseId;
  const weekStr = Array.isArray(week) ? week[0] : week;

  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const router = useRouter();

  // Hỏi quyền cho đến khi được chấp nhận
  // Chỉ gọi một lần, không loop
  const handleRequestPermission = useCallback(async () => {
    const result = await requestPermission();

    // iOS: nếu không thể hỏi nữa thì mở Settings
    if (!result.granted && !result.canAskAgain) {
      Linking.openSettings();
    }
    // Nếu vẫn canAskAgain → component re-render với permission.granted = false
    // → người dùng thấy lại nút "Allow Camera Access" và tự ấn lại
  }, [requestPermission]);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);

    const studentId = data;
    if (!studentId) {
      alert('Invalid code');
      setScanned(false);
      return;
    }

    try {
      const res = await checkAttendance(
        String(courseIdStr),
        String(studentId),
        Number(weekStr)
      );
      alert(res.message || 'Attendance checked');
    } catch {
      alert('Error checking attendance');
    }

    setTimeout(() => setScanned(false), 2000);
  };

  // Đang tải trạng thái quyền
  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  // Chưa có quyền → hiển thị nút
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 12 }}>Camera permission is required to scan QR codes.</Text>
        <Button title="Allow Camera Access" onPress={handleRequestPermission} />
      </View>
    );
  }

  // Đã có quyền → mở camera
  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'ean13', 'code128'],
        }}
        onCameraReady={() => setIsReady(true)}
        onBarcodeScanned={isReady && !scanned ? handleBarCodeScanned : undefined}
      />

      {!isReady && (
        <View style={styles.center}>
          <Text>Camera is starting...</Text>
        </View>
      )}

      <View style={styles.overlay}>
        <Button title="Back" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 40,
    left: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});