import { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Tabs'), 1200);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>NEUROFOCUS</Text>
      {/* Optional logo image (drop one in assets and uncomment) */}
      {/* <Image source={require('../../assets/logo.png')} style={{ width: 96, height: 96, marginTop: 24 }} /> */}
      <View style={styles.iconRow}>
        <Text style={styles.bigIcon}>🧠</Text>
        <Text style={[styles.bigIcon, { marginLeft: 16 }]}>👤</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 28, letterSpacing: 2, color: '#2C348B', fontWeight: '600' },
  iconRow: { flexDirection: 'row', marginTop: 32 },
  bigIcon: { fontSize: 56 }
});
