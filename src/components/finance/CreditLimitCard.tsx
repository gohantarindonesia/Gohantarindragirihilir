import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CircularProgress } from 'react-native-circular-progress-indicator';
import { Colors } from '../../constants/theme';

interface CreditLimitCardProps {
  totalLimit: number;
  usedLimit: number;
}

const formatCurrency = (amount: number) => {
  return `Rp${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
};

const CreditLimitCard: React.FC<CreditLimitCardProps> = ({ totalLimit, usedLimit }) => {
  const availableLimit = totalLimit - usedLimit;
  const percentageUsed = (usedLimit / totalLimit) * 100;

  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.label}>Limit Tersedia</Text>
        <Text style={styles.amount}>{formatCurrency(availableLimit)}</Text>
        <Text style={styles.subText}>
          Terpakai: {formatCurrency(usedLimit)} dari {formatCurrency(totalLimit)}
        </Text>
      </View>
      <View style={styles.progressContainer}>
        <CircularProgress
          value={percentageUsed}
          radius={45}
          duration={1000}
          progressValueColor={'#fff'}
          activeStrokeColor={'#fff'}
          inActiveStrokeColor={'rgba(255, 255, 255, 0.3)'}
          maxValue={100}
          title={'%'}
          titleStyle={{ color: 'white', fontSize: 12 }}
          progressValueStyle={{ fontWeight: 'bold', fontSize: 20 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  infoContainer: {
    flex: 1,
  },
  progressContainer: {
    marginLeft: 20,
  },
  label: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginBottom: 4,
  },
  amount: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    marginTop: 8,
  },
});

export default CreditLimitCard;
