import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import ThemedText from '../../../components/ThemedText';
import ThemedButton from '../../../components/ThemedButton';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useGoals } from '../../../hooks/useGoals';

const statusOptions = [
  { label: 'Started ✅', value: 'Started' },
  { label: 'In Progress 🔄', value: 'In-Progress' },
  { label: 'Completed 🏁', value: 'Completed' },
  { label: 'Skipped ⏭', value: 'Skipped' },
   { label: 'Deleted ⛔', value: 'delete' },
];
// This screen is landed when user clicks on specific goal to view and update the details
// this screen updates the goal details in Appwrite DB

const GoalDetails = () => {
  const router = useRouter();
  const { id } =  useLocalSearchParams();
  console.log('id passed', id)
  const { Goals, updateGoal, deleteGoal } = useGoals();
  const goal = Goals.find((g) => g.$id === id);
  const [status, setStatus] = useState(goal?.status || 'Started');

  const handleSave = () => {
    if (goal) {
      if(status== 'delete')
      {
      deleteGoal(goal.$id)
      }
      else{ 
      updateGoal(goal.$id, status);
      }
      router.back();
    }
  };

  if (!goal) {
    return (
      <View style={styles.container}>
        <ThemedText style={styles.error}>Goal not found</ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <ThemedText style={styles.title}>{goal.title}</ThemedText>
        <ThemedText style={styles.description}>{goal.description}</ThemedText>

        <ThemedText style={styles.label}>Current Status:</ThemedText>
        <Picker
          selectedValue={status}
          onValueChange={(itemValue) => setStatus(itemValue)}
          style={styles.picker}
        >
          {statusOptions.map((opt) => (
            <Picker.Item key={opt.value} label={opt.label} value={opt.value} />
          ))}
        </Picker>

        <ThemedButton style={styles.saveButton} onPress={handleSave}>
          <ThemedText style={styles.saveButtonText}>Save</ThemedText>
        </ThemedButton>
      </View>
    </View>
  );
}
export default GoalDetails

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#257025da',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  picker: {
    backgroundColor: '#e8f0e8ff',
    borderRadius: 12,
    marginBottom: 30,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 3,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  error: {
    fontSize: 16,
    color: 'red',
  },
});
