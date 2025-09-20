import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FocusGauge from '../components/FocusGauge';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function DashboardScreen() {
  const focus = 50; // mock %; later feed from device/api

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <Ionicons name="menu-outline" size={28} color="#1E2A78" />
      </View>

      {/* Gauge + Legend */}
      <View style={{ alignItems: 'center', marginTop: 8 }}>
        <FocusGauge percent={focus} />
        <View style={{ marginTop: 6 }}>
          <Text style={styles.legendTitle}>Focus Meter</Text>
          <Text style={styles.legendText}>Green: High • Yellow: Moderate • Red: Low</Text>
        </View>
      </View>

      {/* HR / HRV card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Heart Rate & HRV</Text>
        <View style={styles.cardRow}>
          <Text style={styles.metric}>HR: 82 BPM</Text>
          <Text style={styles.metric}>HRV: 40 ms</Text>
        </View>
      </View>

      {/* Attention/Relaxation chart (α/β ratio mock) */}
      <View style={{ alignItems: 'center', marginTop: 8 }}>
        <Text style={styles.smallTitle}>Attention/Relaxation Index{'\n'}α/β ratio</Text>
        <LineChart
          data={{
            labels: ['9:00', '9:15', '9:30', '9:45', '10:00'],
            datasets: [
              { data: [1.0, 1.1, 1.05, 1.2, 1.35] }, // green-ish line (library picks color)
              { data: [0.9, 1.0, 0.98, 1.02, 1.05] }
            ],
            legend: ['α', 'β']
          }}
          width={screenWidth - 48}
          height={180}
          chartConfig={{
            backgroundColor: '#fff',
            backgroundGradientFrom: '#fff',
            backgroundGradientTo: '#fff',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(30, 42, 120, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(30, 42, 120, ${opacity})`,
            propsForDots: { r: '3' }
          }}
          bezier
          style={{ borderRadius: 12 }}
        />
      </View>

      {/* Actions */}
      <View style={styles.buttonRow}>
        <ActionPill title="View History" />
        <ActionPill title="Session Monitor" />
        <ActionPill title="Improve" />
      </View>
    </View>
  );
}

function ActionPill({ title, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.pill}>
      <Text style={styles.pillText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 48 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  headerTitle: { fontSize: 20, color: '#2C348B', fontWeight: '600' },
  legendTitle: { textAlign: 'center', color: '#2C348B', fontWeight: '600', marginBottom: 2 },
  legendText: { textAlign: 'center', color: '#2C348B', opacity: 0.7, fontSize: 12 },
  card: { borderColor: '#9aa3d6', borderWidth: 1, borderRadius: 8, padding: 12, marginTop: 16 },
  cardTitle: { color: '#2C348B', fontWeight: '600', marginBottom: 8, alignSelf: 'center' },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metric: { color: '#2C348B', fontSize: 16 },
  smallTitle: { textAlign: 'center', color: '#2C348B', marginVertical: 8 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  pill: { backgroundColor: '#E7EAFB', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, minWidth: '30%', alignItems: 'center' },
  pillText: { color: '#2C348B', fontWeight: '600' }
});
