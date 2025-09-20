import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function Row({ title, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.row}>
      <Text style={styles.rowText}>{title}</Text>
      <Ionicons name="chevron-forward" size={18} color="#2C348B" />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingTop: 48, paddingBottom: 24 }}>
      <Text style={styles.title}>My Profile</Text>
      <View style={styles.avatar}>
        <Ionicons name="person" size={36} color="#2C348B" />
      </View>

      <View style={styles.panel}>
        <Row title="Settings" />
        <Row title="Privacy Management" />
        <Row title="Help" />
        <Row title="About" />
        <Row title="Device Pairing" />
        <Row title="Medical History" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  title: { textAlign: 'center', color: '#2C348B', fontWeight: '600', fontSize: 18, marginBottom: 16 },
  avatar: { alignSelf: 'center', width: 64, height: 64, borderRadius: 32, borderWidth: 1, borderColor: '#9aa3d6',
            alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  panel: { borderWidth: 1, borderColor: '#9aa3d6', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 4 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 0.6, borderColor: '#d6dbff' },
  rowText: { color: '#2C348B', fontSize: 15, fontWeight: '500' }
});
