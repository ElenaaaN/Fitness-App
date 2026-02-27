import { useState } from 'react';
import { Keyboard } from 'react-native';

import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function StepCounterScreen({ navigation }) {
  const [steps, setSteps] = useState(0);
  const [showInput, setShowInput] = useState(false);
  const [time, setTime] = useState('');

  const simulateStep = () => setSteps(steps + 100);

  const handleSendToWorkout = () => {
    if (steps === 0) {
      Alert.alert('Eroare', 'Fă niște pași înainte să trimiți!');
      return;
    }
    setShowInput(true);
  };

  const handleConfirm = () => {
  Keyboard.dismiss(); // închide tastatura
  const parsedTime = parseFloat(time);
  if (isNaN(parsedTime) || parsedTime <= 0) {
    Alert.alert('Eroare', 'Timp invalid');
    return;
  }
  navigation.navigate('StartWorkout', { steps, time: parsedTime });
  setTime('');
  setShowInput(false);
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚶‍♂️ Pedometrul Tău</Text>
      <Text style={styles.steps}>{steps} pași</Text>

      <TouchableOpacity style={styles.button} onPress={simulateStep}>
        <Text style={styles.buttonText}>Adaugă 100 pași</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { marginTop: 20 }]} onPress={handleSendToWorkout}>
        <Text style={styles.buttonText}>Trimite către Workout</Text>
      </TouchableOpacity>

      {showInput && (
        <>
          <TextInput
            style={[styles.input, { marginTop: 20 }]}
            placeholder="Timp (minute)"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={time}
            onChangeText={setTime}
          />
          <TouchableOpacity style={styles.button} onPress={handleConfirm}>
            <Text style={styles.buttonText}>Confirmă</Text>
          </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c2185b',
    marginBottom: 20,
    textAlign: 'center',
  },
  steps: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#ff66b2',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#ff66b2',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  input: {
    width: '80%',
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
});
