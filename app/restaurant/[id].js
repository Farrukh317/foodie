// Import useState, useEffect, collection, getDocs, doc
import React, { useState, useEffect } from 'react';
// Import Button
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Button } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
// Import Firestore functions and db instance
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../../src/services/firebaseConfig'; // Adjust path if needed
// Import useCart hook
import { useCart } from '../../src/store/CartContext';

// Remove MOCK_MENU and getRestaurantDetails function
// const MOCK_MENU = { ... };
// const getRestaurantDetails = (id) => { ... };


const RestaurantDetailScreen = () => {
  const { id } = useLocalSearchParams(); // Get the restaurant document ID from route params
  const [restaurant, setRestaurant] = useState(null); // State for restaurant details
  const [menuItems, setMenuItems] = useState([]); // State for menu items
  const [loading, setLoading] = useState(true); // Loading state
  // Get addToCart function from context
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return; // Exit if id is not available yet

      setLoading(true);
      try {
        // 1. Fetch Restaurant Details
        const restaurantRef = doc(db, 'restaurants', id); // Reference to the specific restaurant document
        const restaurantSnap = await getDoc(restaurantRef);

        if (restaurantSnap.exists()) {
          setRestaurant({ id: restaurantSnap.id, ...restaurantSnap.data() });
        } else {
          console.log("No such restaurant document!");
          // Handle restaurant not found case
          setRestaurant({ name: 'Restaurant Not Found' }); // Set a default/error state
        }

        // 2. Fetch Menu Items from Subcollection
        const menuItemsCol = collection(db, 'restaurants', id, 'menuItems'); // Reference to the subcollection
        const menuSnapshot = await getDocs(menuItemsCol);
        const menuList = menuSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setMenuItems(menuList);

      } catch (error) {
        console.error("Error fetching restaurant data: ", error);
        // Handle error (e.g., set an error state)
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]); // Re-run effect if the id changes

  // Function to render each menu item (no changes needed here)
  const renderMenuItem = ({ item }) => (
    <View style={styles.menuItem}>
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
        {/* Optional: Add description if available */}
        {/* {item.description && <Text style={styles.itemDescription}>{item.description}</Text>} */}
      </View>
      {/* Add to Cart Button */}
      <Button title="Add" onPress={() => addToCart(item, id)} />
    </View>
  );

  // Show loading indicator
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Handle case where restaurant data couldn't be loaded
  if (!restaurant) {
      return (
          <View style={styles.container}>
              <Text>Restaurant details could not be loaded.</Text>
          </View>
      )
  }


  return (
    <View style={styles.container}>
      {/* Configure the header title dynamically using fetched restaurant name */}
      <Stack.Screen options={{ title: restaurant?.name || 'Menu' }} />

      <Text style={styles.menuTitle}>Menu</Text>
      <FlatList
        // Use the state variable 'menuItems'
        data={menuItems}
        renderItem={renderMenuItem}
        keyExtractor={item => item.id}
        style={styles.list}
        // Add a message if the menu is empty
        ListEmptyComponent={<Text style={styles.emptyText}>No menu items available yet.</Text>}
      />
      {/* Maybe add a "View Cart" button here later */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#fff',
  },
  menuTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row', // Keep row direction
    justifyContent: 'space-between', // Space between details and button
    alignItems: 'center', // Align items vertically
  },
  itemDetails: {
    flex: 1, // Allow details to take up available space
    marginRight: 10, // Add margin before the button
  },
  itemName: {
    fontSize: 16,
    // flex: 1, // Removed flex from here
    // marginRight: 10, // Removed margin from here
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4, // Add some spacing
  },
  // Optional style for description
  // itemDescription: {
  //   fontSize: 12,
  //   color: '#666',
  //   marginTop: 4,
  // },
  // Add loading container style if not already present
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: 16,
      color: '#666',
  }
});

export default RestaurantDetailScreen;