import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

function describeArc(x, y, radius, startAngle, endAngle) {
  const polarToCartesian = (cx, cy, r, angle) => {
    const a = ((angle - 90) * Math.PI) / 180.0;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  };
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

export default function FocusGauge({ percent = 50 }) {
  const size = 180;
  const stroke = 12;
  const cx = size / 2;
  const cy = size / 2 + 20;
  const r = size / 2 - stroke;

  const start = 180;
  const end = 360;
  const angle = start + (end - start) * (percent / 100);

  return (
    <View style={styles.wrap}>
      <Svg width={size} height={size}>
        <Path
          d={describeArc(cx, cy, r, start, end)}
          stroke="#C9CFEA"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d={describeArc(cx, cy, r, start, angle)}
          stroke="#B21E35"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
        />
        <Circle cx={cx} cy={cy} r={0.01} fill="transparent" />
      </Svg>

      {/* Overlay label (must be inside <Text>) */}
      <View style={styles.label}>
        <Text style={styles.percentText}>{`${percent}%`}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  label: { position: 'absolute', top: 56, alignItems: 'center', justifyContent: 'center' },
  percentText: { fontSize: 34, color: '#2C348B', fontWeight: '700', letterSpacing: 0.5 },
});
