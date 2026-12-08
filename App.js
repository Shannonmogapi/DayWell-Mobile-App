
import React, { useState } from 'react';

import {
  StyleSheet,
  Text,
  TextInput,
  Button,
  View,
  ScrollView
} from 'react-native';

import { db } from './firebase';

import {
  collection,
  addDoc,
  getDocs
} from 'firebase/firestore';

export default function App() {

  // Store user input
  const [habit, setHabit] = useState('');
  const [water, setWater] = useState('');
  const [journal, setJournal] = useState('');

  // Store information retrieved from Firebase
  const [savedHabits, setSavedHabits] = useState([]);
  const [savedWater, setSavedWater] = useState([]);
  const [savedJournal, setSavedJournal] = useState([]);

  // Save a habit to Firebase
  const saveHabit = async () => {
    if (habit.trim() === '') {
      alert('Please enter a habit');
    } else {
      try {
        await addDoc(collection(db, 'habits'), {
          name: habit,
          completed: false
        });

        alert('Habit saved successfully!');
        setHabit('');
        loadHabits();

      } catch (error) {
        alert('Error saving habit: ' + error.message);
      }
    }
  };

  // Retrieve habits from Firebase
  const loadHabits = async () => {
    try {
      const result = await getDocs(collection(db, 'habits'));

      const habitList = result.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setSavedHabits(habitList);

    } catch (error) {
      alert('Error loading habits: ' + error.message);
    }
  };

  // Save water amount to Firebase
  const saveWater = async () => {
    if (water.trim() === '' || isNaN(Number(water)) || Number(water) <= 0) {
      alert('Please enter a valid water amount');
    } else {
      try {
        await addDoc(collection(db, 'water'), {
          amount: Number(water)
        });

        alert('Water amount saved!');
        setWater('');
        loadWater();

      } catch (error) {
        alert('Error saving water: ' + error.message);
      }
    }
  };

  // Retrieve water amounts from Firebase
  const loadWater = async () => {
    try {
      const result = await getDocs(collection(db, 'water'));

      const waterList = result.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setSavedWater(waterList);

    } catch (error) {
      alert('Error loading water: ' + error.message);
    }
  };

  // Save journal entry to Firebase
  const saveJournal = async () => {
    if (journal.trim() === '') {
      alert('Please write something first');
    } else {
      try {
        await addDoc(collection(db, 'journal'), {
          entry: journal
        });

        alert('Journal entry saved!');
        setJournal('');
        loadJournal();

      } catch (error) {
        alert('Error saving journal: ' + error.message);
      }
    }
  };

  // Retrieve journal entries from Firebase
  const loadJournal = async () => {
    try {
      const result = await getDocs(collection(db, 'journal'));

      const journalList = result.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setSavedJournal(journalList);

    } catch (error) {
      alert('Error loading journal: ' + error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>DayWell</Text>

      <Text style={styles.subtitle}>
        Small habits. Better days.
      </Text>

      {/* MY HABITS */}

      <Text style={styles.heading}>My Habits</Text>

      <TextInput
        style={styles.input}
        value={habit}
        onChangeText={setHabit}
        placeholder="Enter a daily habit"
      />

      <Button
        title="Save Habit"
        onPress={saveHabit}
      />

      <Button
        title="View Saved Habits"
        onPress={loadHabits}
      />

      {savedHabits.map((item) => (
        <Text key={item.id} style={styles.savedItem}>
          {item.name}
        </Text>
      ))}

      {/* WATER TRACKER */}

      <Text style={styles.heading}>Water Tracker</Text>

      <TextInput
        style={styles.input}
        value={water}
        onChangeText={setWater}
        placeholder="Enter water amount in ml"
        keyboardType="numeric"
      />

      <Button
        title="Save Water"
        onPress={saveWater}
      />

      <Button
        title="View Water Records"
        onPress={loadWater}
      />

      {savedWater.map((item) => (
        <Text key={item.id} style={styles.savedItem}>
          {item.amount} ml
        </Text>
      ))}

      {/* MY JOURNAL */}

      <Text style={styles.heading}>My Journal</Text>

      <TextInput
        style={[styles.input, styles.journalInput]}
        value={journal}
        onChangeText={setJournal}
        placeholder="Write about your day"
        multiline={true}
        textAlignVertical="top"
      />

      <Button
        title="Save Journal Entry"
        onPress={saveJournal}
      />

      <Button
        title="View Journal Entries"
        onPress={loadJournal}
      />

      {savedJournal.map((item) => (
        <Text key={item.id} style={styles.savedItem}>
          {item.entry}
        </Text>
      ))}

    </ScrollView>
  );
}

// Screen styling
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#EAF4EE',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#315C45',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 15,
    color: '#587565',
    textAlign: 'center',
    marginBottom: 20,
  },

  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#315C45',
    marginTop: 20,
    marginBottom: 8,
  },

  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    padding: 12,
    marginBottom: 10,
    borderRadius: 5,
  },

  journalInput: {
    height: 100,
  },

  savedItem: {
    backgroundColor: 'white',
    padding: 12,
    marginTop: 8,
    marginBottom: 5,
    borderRadius: 5,
    color: '#315C45',
  },

});
