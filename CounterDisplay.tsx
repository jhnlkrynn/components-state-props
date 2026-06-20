import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';



interface CounterDisplayProps {
  value: number;
  onAdd: () => void;
  onMinus: () => void;
  onReset: () => void;
  theme?: 'game' | 'vaporwave';
}

const CounterDisplay: React.FC<CounterDisplayProps> = ({ value, onAdd, onMinus, onReset, theme = 'game' }) => {
  const styles = counterStylesForTheme(theme);

  return (
    <View style={styles.childBox}>
      <View style={styles.badgeChild}><Text style={styles.badgeText}>HUD</Text></View>

      <Text style={styles.valueLabel}>ENERGY</Text>
      <Text style={styles.value}>{value}</Text>

      <View style={styles.buttonsRow}>
        <TouchableOpacity style={[styles.button, styles.add]} onPress={onAdd} activeOpacity={0.8}>
          <Ionicons name="add" size={20} color={styles.iconColor} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.minus]} onPress={onMinus} activeOpacity={0.8}>
          <Ionicons name="remove" size={20} color={styles.iconColor} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.reset]} onPress={onReset} activeOpacity={0.8}>
          <Ionicons name="refresh" size={20} color={styles.iconColor} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CounterDisplay;

function counterStylesForTheme(theme: 'game' | 'vaporwave') {
  if (theme === 'game') {
    return StyleSheet.create({
      childBox: {
        width: '100%',
        backgroundColor: 'rgba(3,6,12,0.7)',
        borderColor: '#6b7178',
        borderWidth: 2,
        borderRadius: 12,
        padding: 18,
        alignItems: 'center',
      },
      badgeChild: {
        position: 'absolute',
        top: -14,
        right: 16,
        backgroundColor: '#7a8086',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
      },
      badgeText: { color: '#041018', fontWeight: '800', fontSize: 12 },
      valueLabel: { color: '#9fbfcf', fontSize: 12 },
      value: { color: '#d8e0d1', fontSize: 56, fontWeight: '900', marginVertical: 10 },
      buttonsRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 8 },
      button: { flex: 1, marginHorizontal: 6, paddingVertical: 12, borderRadius: 999, alignItems: 'center', justifyContent: 'center', height: 48 },
      add: { backgroundColor: '#7aa18f' },
      minus: { backgroundColor: '#a07f7f' },
      reset: { backgroundColor: '#7b86a0' },
      buttonText: { color: '#041018', fontWeight: '700' },
      iconColor: '#041018',
    });
  }


  return StyleSheet.create({
    childBox: {
      width: '100%',
      backgroundColor: 'rgba(30,18,40,0.6)',
      borderColor: '#b497bd',
      borderWidth: 2,
      borderRadius: 12,
      padding: 18,
      alignItems: 'center',
    },
    badgeChild: {
      position: 'absolute',
      top: -14,
      right: 16,
      backgroundColor: '#9f86b6',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    badgeText: { color: '#2a1626', fontWeight: '800', fontSize: 12 },
    valueLabel: { color: '#e0d7f0', fontSize: 12 },
    value: { color: '#f5e6ff', fontSize: 56, fontWeight: '900', marginVertical: 10 },
    buttonsRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 8 },
    button: { flex: 1, marginHorizontal: 6, paddingVertical: 12, borderRadius: 999, alignItems: 'center', justifyContent: 'center', height: 48 },
    add: { backgroundColor: '#c6a9d6' },
    minus: { backgroundColor: '#b08a8a' },
    reset: { backgroundColor: '#99a0c0' },
    buttonText: { color: '#2a1626', fontWeight: '700' },
    iconColor: '#2a1626',
  });
}
