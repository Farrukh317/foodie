import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Button, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
// Import Firestore functions and your db instance
import { collection, getDocs, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '../../src/services/firebaseConfig.js'; // Adjust path to your Firebase config

// Define a type for menu items (adjust properties as needed)
type MenuItem = {
  id: string; // Firestore document ID
  name: string;
  description: string;
  price: number;
};

export default function ManageItemsScreen() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const [error, setError] = useState<string | null>(null); // Error state

  // Function to fetch menu items
  const fetchMenuItems = useCallback(async () => {
    // Don't reset loading to true if just refreshing, only on initial load or retry
    // setIsLoading(true);
    setError(null);
    try {
      const itemsCollectionRef = collection(db, 'menuItems');
      // Optional: Order items by name
      const q = query(itemsCollectionRef, orderBy('name'));
      const querySnapshot = await getDocs(q);
      const items: MenuItem[] = [];
      querySnapshot.forEach((doc) => {
        // Combine document ID and data
        items.push({ id: doc.id, ...doc.data() } as MenuItem);
      });
      setMenuItems(items);
    } catch (err) {
      console.error("Error fetching menu items:", err);
      setError('Failed to load menu items. Please try again.');
    } finally {
      setIsLoading(false); // Set loading false after fetch attempt
    }
  }, []);

  // Use useFocusEffect to refetch data when the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      setIsLoading(true); // Set loading true when screen focuses
      fetchMenuItems();
    }, [fetchMenuItems]) // Dependency array includes the memoized fetch function
  );

  // Function to handle deleting an item from Firestore
  const handleDeleteItem = (itemId: string) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this menu item?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => { // Make onPress async
            try {
              // Get a reference to the document to delete
              const itemDocRef = doc(db, 'menuItems', itemId);
              // Delete the document from Firestore
              await deleteDoc(itemDocRef);
              console.log(`Item ${itemId} deleted from Firestore`);
              // Refresh the list locally after successful deletion
              setMenuItems(prevItems => prevItems.filter(item => item.id !== itemId));
              // Or optionally call fetchMenuItems() again, but local update is faster UI-wise
            } catch (err) {
              console.error("Error deleting item:", err);
              Alert.alert('Error', 'Failed to delete item. Please try again.');
            }
          },
        },
      ]
    );
  };

  // Render each item in the list
  const renderItem = ({ item }: { item: MenuItem }) => (
    <View style={styles.itemContainer}>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.itemActions}>
         {/* Link to an edit screen (Pass item ID as a parameter) */}
         <Link href={{ pathname: "/(restaurant)/editItem", params: { itemId: item.id } }} asChild>
             <TouchableOpacity style={styles.actionButton}>
                 <Ionicons name="pencil" size={20} color="#007AFF" />
             </TouchableOpacity>
         </Link>
         {/* Delete button */}
         <TouchableOpacity onPress={() => handleDeleteItem(item.id)} style={styles.actionButton}>
             <Ionicons name="trash-bin" size={20} color="#FF3B30" />
         </TouchableOpacity>
      </View>
    </View>
  );

  // Loading and Error states
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Loading Menu Items...</Text>
      </View>
    );
  }

  if (error) {
      return (
          <View style={styles.centered}>
              <Text style={styles.errorText}>{error}</Text>
              <Button title="Retry" onPress={() => { setIsLoading(true); fetchMenuItems(); }} />
          </View>
      );
  }

  return (
    <View style={styles.container}>
      {/* Link to an Add Item screen */}
      <Link href="/(restaurant)/addItem" asChild>
          <Button title="Add New Menu Item" />
      </Link>

      <FlatList
        data={menuItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No menu items found. Add one!</Text>}
        // Optional: Add pull-to-refresh
        // onRefresh={fetchMenuItems} // You might want to set isLoading true here too
        // refreshing={isLoading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  list: {
    marginTop: 20,
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1, // for Android shadow
    shadowColor: '#000', // for iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemDetails: {
      flex: 1, // Take available space
      marginRight: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemDescription: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 4,
  },
  itemActions: {
      flexDirection: 'row',
      alignItems: 'center',
  },
  actionButton: {
      padding: 8,
      marginLeft: 10, // Space between buttons
  },
  emptyText: {
      textAlign: 'center',
      marginTop: 50,
      fontSize: 16,
      color: 'grey',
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
});