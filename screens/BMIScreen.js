import { useState } from 'react';
import {
  Dimensions, Keyboard,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native';

export default function BMIScreen() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [interpretation, setInterpretation] = useState('');

  const calculateBMI = () => {
    Keyboard.dismiss(); // închide tastatura
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const result = w / (h * h);
      const rounded = result.toFixed(2);
      setBmi(rounded);
      interpretBMI(result);
    }
  };

  const interpretBMI = (value) => {
    if (value < 18.5) {
      setInterpretation('🔵 Subponderal');
    } else if (value < 25) {
      setInterpretation('🟢 Greutate normală');
    } else if (value < 30) {
      setInterpretation('🟡 Supraponderal');
    } else if (value < 35) {
      setInterpretation('🟠 Obezitate grad I');
    } else if (value < 40) {
      setInterpretation('🔴 Obezitate grad II');
    } else {
      setInterpretation('🔴🔴 Obezitate severă (grad III)');
    }
  };

  const getIndicatorPosition = () => {
    const min = 10;
    const max = 45;
    const width = Dimensions.get('window').width - 48;
    const clampedBMI = Math.max(min, Math.min(max, parseFloat(bmi)));
    const percent = (clampedBMI - min) / (max - min);
    return percent * width;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📏 BMI Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Greutate (kg)"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <TextInput
        style={styles.input}
        placeholder="Înălțime (cm)"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
      />

      <TouchableOpacity style={styles.button} onPress={calculateBMI}>
        <Text style={styles.buttonText}>Calculează</Text>
      </TouchableOpacity>

      {bmi && (
        <>
          <Text style={styles.result}>Indice BMI: {bmi}</Text>
          <Text style={styles.interpret}>{interpretation}</Text>

          <View style={styles.barContainer}>
            <View style={[styles.bar, { backgroundColor: '#2196F3' }]} />
            <View style={[styles.bar, { backgroundColor: '#4CAF50' }]} />
            <View style={[styles.bar, { backgroundColor: '#FFEB3B' }]} />
            <View style={[styles.bar, { backgroundColor: '#FF9800' }]} />
            <View style={[styles.bar, { backgroundColor: '#F44336' }]} />
          </View>

          <View style={[styles.indicator, { left: getIndicatorPosition() }]} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#ffe6f0',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#c2185b',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 45,
    borderColor: '#dcdde1',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    fontSize: 16,
    marginTop: 10,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#ff66b2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  result: {
    marginTop: 30,
    fontSize: 20,
    color: '#c2185b',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  interpret: {
    marginTop: 10,
    fontSize: 18,
    color: '#2d3436',
    fontWeight: '600',
    textAlign: 'center',
  },
  barContainer: {
    flexDirection: 'row',
    width: '100%',
    height: 16,
    marginTop: 20,
    borderRadius: 8,
    overflow: 'hidden',
  },
  bar: {
    flex: 1,
  },
  indicator: {
    position: 'absolute',
    bottom: 120,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#000',
  },
});
