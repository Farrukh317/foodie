import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
// Import Firestore functions and your db instance
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../src/services/firebaseConfig.js'; // Adjust path

export default function AddItemScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); // Loading state for submission

  const handleAddItem = async () => { // Make function async
    // Basic validation
    const numericPrice = parseFloat(price);
    if (!name.trim() || !description.trim() || !price.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }
    if (isNaN(numericPrice) || numericPrice <= 0) { // Price should be positive
        Alert.alert('Error', 'Please enter a valid positive price.');
        return;
    }

    setIsSubmitting(true); // Start loading indicator

    // Prepare the new item data for Firestore
    const newItemData = {
      name: name.trim(),
      description: description.trim(),
      price: numericPrice,
      createdAt: serverTimestamp(), // Optional: Add a timestamp
    };

    try {
      // Add the document to the 'menuItems' collection
      const itemsCollectionRef = collection(db, 'menuItems');
      const docRef = await addDoc(itemsCollectionRef, newItemData);
      console.log('Document written with ID: ', docRef.id);

      // Show success and navigate back
      Alert.alert('Success', 'Menu item added successfully!', [
          { text: 'OK', onPress: () => router.back() }
      ]);
      // Clear form (optional, as we navigate back)
      // setName(''); setDescription(''); setPrice('');

    } catch (err) {
      console.error("Error adding document: ", err);
      Alert.alert('Error', 'Failed to add menu item. Please try again.');
    } finally {
      setIsSubmitting(false); // Stop loading indicator
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Item Name:</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="e.g., Pepperoni Pizza"
        autoCapitalize="words"
      />

      <Text style={styles.label}>Description:</Text>
      <TextInput
        style={[styles.input, styles.textArea]} // Use textArea style for multiline
        value={description}
        onChangeText={setDescription}
        placeholder="e.g., Pizza with tomato sauce, mozzarella, and pepperoni"
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Price ($):</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        placeholder="e.g., 14.99"
        keyboardType="numeric"
      />

      {/* Disable button while submitting */}
      <Button title={isSubmitting ? "Adding..." : "Add Item"} onPress={handleAddItem} disabled={isSubmitting} />
      {/* Optional: Show ActivityIndicator while submitting */}
      {isSubmitting && <ActivityIndicator style={{ marginTop: 10 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  textArea: {
    height: 80, // Taller for description
    textAlignVertical: 'top', // Align text to top for multiline
  },
});