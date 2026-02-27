import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList, Keyboard, StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function StartWorkout({ route }) {
  const [isWorkoutRunning, setIsWorkoutRunning] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [steps, setSteps] = useState('');
  const [time, setTime] = useState('');
  const [workouts, setWorkouts] = useState([]);
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    if (route.params?.steps && route.params?.time) {
      const newWorkout = {
        id: Date.now().toString(),
        steps: route.params.steps,
        time: route.params.time,
      };
      setWorkouts((prev) => [...prev, newWorkout]);
    }
  }, [route.params]);

  const handleStart = () => {
    setIsWorkoutRunning(true);
    setShowInput(false);
  };

  const handleStop = () => {
    setIsWorkoutRunning(false);
    setShowInput(true);
  };

  const handleSave = () => {
  Keyboard.dismiss(); // închide tastatura
  const s = parseInt(steps);
  const t = parseFloat(time);
  if (isNaN(s) || isNaN(t) || s <= 0 || t <= 0) {
    Alert.alert('Eroare', 'Introduceți date valide.');
    return;
  }
  const newWorkout = {
    id: Date.now().toString(),
    steps: s,
    time: t,
  };
  setWorkouts((prev) => [...prev, newWorkout]);
  setSteps('');
  setTime('');
  setShowInput(false);
};


  const sortedWorkouts = [...workouts].sort((a, b) =>
    sortAsc ? a.time - b.time : b.time - a.time
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏋️‍♂️ Workout Activ</Text>

      {isWorkoutRunning ? (
        <>
          <Text style={styles.label}>⏱️ Sesiune în desfășurare...</Text>
          <TouchableOpacity style={styles.button} onPress={handleStop}>
            <Text style={styles.buttonText}>Stop</Text>
          </TouchableOpacity>
        </>
      ) : (
        <TouchableOpacity style={styles.button} onPress={handleStart}>
          <Text style={styles.buttonText}>Start Workout</Text>
        </TouchableOpacity>
      )}

      {showInput && (
        <>
          <TextInput
            style={styles.input}
            placeholder="Număr pași"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={steps}
            onChangeText={setSteps}
          />
          <TextInput
            style={styles.input}
            placeholder="Timp (minute)"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={time}
            onChangeText={setTime}
          />
          <TouchableOpacity style={styles.button} onPress={handleSave}>
            <Text style={styles.buttonText}>Salvează</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity
        onPress={() => setSortAsc(!sortAsc)}
        style={[styles.button, { backgroundColor: '#c2185b', marginTop: 30 }]}
      >
        <Text style={styles.buttonText}>
          Sortează {sortAsc ? '⬆️ Crescător' : '⬇️ Descrescător'}
        </Text>
      </TouchableOpacity>

      <FlatList
        style={{ marginTop: 20 }}
        data={sortedWorkouts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.entry}>
            <Text style={styles.label}>👣 {item.steps} pași</Text>
            <Text style={styles.label}>⏱️ {item.time} min</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffe6f0',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c2185b',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 18,
    color: '#c2185b',
    marginBottom: 8,
  },
  input: {
    width: '80%',
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#ff66b2',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  entry: {
    backgroundColor: '#ffd6e8',
    padding: 12,
    borderRadius: 8,
    marginVertical: 6,
    alignItems: 'center',
    width: '100%',
  },
});
