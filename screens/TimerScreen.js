import { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TimerScreen() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLap = () => {
    setLaps((prev) => [seconds, ...prev]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⏱️ Timer</Text>
      <Text style={styles.timerText}>{formatTime(seconds)}</Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={() => setIsRunning(!isRunning)}>
          <Text style={styles.buttonText}>{isRunning ? 'Stop' : 'Start'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleReset}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleLap} disabled={!isRunning}>
          <Text style={styles.buttonText}>Lap</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        style={{ flexGrow: 0 }}
        data={laps}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={{ alignItems: 'center' }}
        renderItem={({ item, index }) => (
          <Text style={styles.lapText}>
            Lap {laps.length - index}: {formatTime(item)}
          </Text>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nicio înregistrare Lap</Text>}
      />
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
  timerText: {
    fontSize: 50,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#c2185b',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#ff66b2',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    minWidth: 90,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  lapText: {
    fontSize: 18,
    color: '#c2185b',
    marginTop: 6,
    textAlign: 'center',
  },
  empty: {
    color: 'gray',
    fontStyle: 'italic',
    marginTop: 10,
    textAlign: 'center',
  },
});
