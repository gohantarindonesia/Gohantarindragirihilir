import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/theme';

type Status = 'Diterima' | 'Disiapkan' | 'Diantar' | 'Selesai';

interface StatusStepsProps {
  currentStatus: Status;
}

const steps: Status[] = ['Diterima', 'Disiapkan', 'Diantar', 'Selesai'];

const StatusSteps = ({ currentStatus }: StatusStepsProps) => {
  const activeIndex = steps.indexOf(currentStatus);

  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isActive = index <= activeIndex;
        const isCompleted = index < activeIndex;
        return (
          <React.Fragment key={step}>
            <View style={styles.stepContainer}>
              <View style={[styles.iconWrapper, isActive && styles.iconWrapperActive]}>
                {isCompleted ? (
                  <Ionicons name="checkmark" size={20} color="#fff" />
                ) : (
                  <Ionicons name="restaurant-outline" size={20} color={isActive ? '#fff' : Colors.mutedForeground} />
                )}
              </View>
              <Text style={[styles.stepText, isActive && styles.stepTextActive]}>{step}</Text>
            </View>
            {index < steps.length - 1 && <View style={[styles.line, isActive && styles.lineActive]} />}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 20 },
  stepContainer: { alignItems: 'center', maxWidth: 60 },
  iconWrapper: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center' },
  iconWrapperActive: { backgroundColor: Colors.primary },
  stepText: { marginTop: 8, fontSize: 11, color: Colors.mutedForeground, textAlign: 'center' },
  stepTextActive: { color: Colors.primary, fontWeight: 'bold' },
  line: { flex: 1, height: 2, backgroundColor: '#eee', top: 18, marginHorizontal: -10 },
  lineActive: { backgroundColor: Colors.primary },
});

export default StatusSteps;