import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
    <Text style={styles.title}> Welcome to DayWell!</Text>
    <Text style={styles.subtitle}> Small habits. Better days.</Text>
   </View>
  );
}  

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#EAF4EE',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#315C45',
  },
  subtitle: {
    fontSize: 16,
    color: '#587565',
    marginTop: 10,
  },
});
     