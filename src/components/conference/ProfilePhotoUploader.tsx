import { Alert, View } from 'react-native';

import { Avatar, Pill } from '@/components/ui';
import { pickProfilePhoto } from '@/lib/pickProfilePhoto';
import { space, useThemedStyles } from '@/theme';

type Props = {
  name: string;
  imageUri?: string | null;
  onChange: (uri: string | null) => void;
};

export function ProfilePhotoUploader({ name, imageUri, onChange }: Props) {
  const styles = useThemedStyles(() => ({
    wrap: { alignItems: 'center' as const, gap: space.sm },
    actions: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, justifyContent: 'center' as const, gap: space.sm },
  }));

  const choose = () => {
    Alert.alert('Profile photo', 'Add a picture from your library or camera.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Choose from library',
        onPress: () => {
          void pickProfilePhoto('library').then((uri) => {
            if (uri) onChange(uri);
          });
        },
      },
      {
        text: 'Take photo',
        onPress: () => {
          void pickProfilePhoto('camera').then((uri) => {
            if (uri) onChange(uri);
          });
        },
      },
    ]);
  };

  return (
    <View style={styles.wrap}>
      <Avatar size="hero" name={name} imageUri={imageUri} accessibilityLabel="Profile photo" />
      <View style={styles.actions}>
        <Pill size="sm" variant="outline" label={imageUri ? 'Replace photo' : 'Upload photo'} onPress={choose} />
        {imageUri ? (
          <Pill size="sm" variant="ghostNavy" label="Remove" onPress={() => onChange(null)} />
        ) : null}
      </View>
    </View>
  );
}
