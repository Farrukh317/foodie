import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
// Import Firestore functions and your db instance
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../src/services/firebaseConfig.js'; // Adjust path

// Define MenuItem type
type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export default function EditItemScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ itemId: string }>();
  const { itemId } = params;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false); // Loading state for submission
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!itemId) {
      setError('Item ID not provided.');
      setIsLoading(false);
      return;
    }

    // Fetch the specific item document from Firestore
    const fetchItem = async () => {
        setIsLoading(true); // Ensure loading is true at the start
        setError(null);
        try {
            const itemDocRef = doc(db, 'menuItems', itemId);
            const docSnap = await getDoc(itemDocRef);

            if (docSnap.exists()) {
                // Explicitly cast data, assuming structure matches Omit<MenuItem, 'id'>
                const itemData = docSnap.data() as { name: string; description: string; price: number; /* other fields */ };
                setName(itemData.name);
                setDescription(itemData.description);
                setPrice(itemData.price.toString());
            } else {
                setError(`Item with ID ${itemId} not found.`);
            }
        } catch (err) {
            console.error("Error fetching item:", err);
            setError('Failed to load item data.');
        } finally {
            setIsLoading(false);
        }
    };

    fetchItem();

  }, [itemId]); // Re-run effect if itemId changes

  const handleSaveChanges = async () => { // Make function async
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

    if (!itemId) { // Should not happen if loaded correctly, but good check
        Alert.alert('Error', 'Item ID is missing.');
        return;
    }

    setIsSubmitting(true); // Start loading

    // Prepare the updated item data for Firestore
    const updatedItemData = {
      name: name.trim(),
      description: description.trim(),
      price: numericPrice,
      updatedAt: serverTimestamp(), // Optional: Add an update timestamp
    };

    try {
        // Get a reference to the document to update
        const itemDocRef = doc(db, 'menuItems', itemId);
        // Update the document in Firestore
        await updateDoc(itemDocRef, updatedItemData);
        console.log(`Item ${itemId} updated in Firestore`);

        // Show success and navigate back
        Alert.alert('Success', 'Menu item updated successfully!', [
            { text: 'OK', onPress: () => router.back() }
        ]);

    } catch (err) {
        console.error("Error updating document: ", err);
        Alert.alert('Error', 'Failed to update menu item. Please try again.');
    } finally {
        setIsSubmitting(false); // Stop loading
    }
  };

  // Loading and Error states rendering
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Loading item data...</Text>
      </View>
    );
  }

  if (error) {
      return (
          <View style={styles.centered}>
              <Text style={styles.errorText}>{error}</Text>
              <Button title="Go Back" onPress={() => router.back()} />
          </View>
      );
  }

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
        style={[styles.input, styles.textArea]}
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
      <Button title={isSubmitting ? "Saving..." : "Save Changes"} onPress={handleSaveChanges} disabled={isSubmitting || isLoading} />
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
  centered: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
  },
  errorText: {
      color: 'red',
      fontSize: 16,
      textAlign: 'center',
      marginBottom: 15,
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
    height: 80,
    textAlignVertical: 'top',
  },
});