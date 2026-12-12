import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

async function ensureLibraryPermission(): Promise<boolean> {
  const current = await ImagePicker.getMediaLibraryPermissionsAsync();
  const next = current.granted || current.accessPrivileges === 'limited' ? current : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (next.granted || next.accessPrivileges === 'limited') return true;
  Alert.alert('Photos access needed', 'Allow photo library access in Settings to choose a profile picture.');
  return false;
}

async function ensureCameraPermission(): Promise<boolean> {
  const current = await ImagePicker.getCameraPermissionsAsync();
  const status = current.granted ? current.status : (await ImagePicker.requestCameraPermissionsAsync()).status;
  if (status === 'granted') return true;
  Alert.alert('Camera access needed', 'Allow camera access in Settings to take a profile picture.');
  return false;
}

const pickerOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.85,
};

export async function pickProfilePhoto(source: 'library' | 'camera'): Promise<string | null> {
  if (source === 'camera') {
    if (Platform.OS === 'web') {
      Alert.alert('Camera unavailable', 'Use Choose from library on web.');
      return null;
    }
    if (!(await ensureCameraPermission())) return null;
    const result = await ImagePicker.launchCameraAsync(pickerOptions);
    if (result.canceled) return null;
    return result.assets[0]?.uri ?? null;
  }

  if (!(await ensureLibraryPermission())) return null;
  const result = await ImagePicker.launchImageLibraryAsync(pickerOptions);
  if (result.canceled) return null;
  return result.assets[0]?.uri ?? null;
}
