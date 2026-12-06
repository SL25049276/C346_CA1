import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
  },
  headerText: {
    fontSize: 20,
    margin: 10,
    padding: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    backgroundColor: 'skyblue',
  },
  percentText: {
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  textStyle: {
    fontSize: 15,
    margin: 10,
    textAlign: 'center',
  },
  progressTrack: {
    height: 20,
    borderWidth: 1,
    margin: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'lightgreen',
  },
  boxRow: {
    flexDirection: 'row',
    margin: 5,
  },
  boxStyle: {
    flex: 1,
    borderWidth: 1,
    margin: 5,
    padding: 10,
    alignItems: 'center',
  },
  numberText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  buttonStyle: {
    margin: 10,
  },
});

const Summary = ({ navigation, route }) => {
  const { total, completed, pending, percent } = route.params;

  let message = 'Keep going, you can do it!';
  if (total === 0) {
    message = 'No tasks yet. Add one to get started.';
  } else if (percent === 100) {
    message = 'All tasks done. Great job!';
  } else if (percent >= 50) {
    message = 'More than halfway there!';
  }

  return (
      <View style={styles.container}>
        <Text style={styles.headerText}>Summary</Text>

        <Text style={styles.percentText}>{percent}%</Text>
        <Text style={styles.textStyle}>of tasks completed</Text>

        {/* Additional feature: progress bar */}
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: percent + '%' }]} />
        </View>

        <View style={styles.boxRow}>
          <View style={[styles.boxStyle, { backgroundColor: 'skyblue' }]}>
            <Text style={styles.numberText}>{total}</Text>
            <Text>Total</Text>
          </View>
          <View style={[styles.boxStyle, { backgroundColor: 'lightgreen' }]}>
            <Text style={styles.numberText}>{completed}</Text>
            <Text>Completed</Text>
          </View>
          <View style={[styles.boxStyle, { backgroundColor: 'khaki' }]}>
            <Text style={styles.numberText}>{pending}</Text>
            <Text>Unfinished</Text>
          </View>
        </View>

        <Text style={styles.textStyle}>{message}</Text>

        <View style={styles.buttonStyle}>
          <Button title="Back to Tasks" onPress={() => navigation.navigate("Home")} />
        </View>
      </View>
  );
};

export default Summary;
