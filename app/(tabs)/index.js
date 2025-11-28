// Import useState and useEffect from React
import React, { useState, useEffect } from 'react';
// Import FlatList and TouchableOpacity
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
// We can also import Link from expo-router to handle navigation later
import { Link } from 'expo-router';
// Import Firestore functions and the initialized db instance
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../src/services/firebaseConfig'; // Adjust path as needed

// Remove the MOCK_RESTAURANTS array
// const MOCK_RESTAURANTS = [ ... ];


export default function HomeScreen() {
  // State for storing restaurants fetched from Firestore
  const [restaurants, setRestaurants] = useState([]);
  // State to indicate if data is being loaded
  const [loading, setLoading] = useState(true);

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true); // Start loading
        const restaurantsCol = collection(db, 'restaurants'); // Reference to the 'restaurants' collection
        const restaurantSnapshot = await getDocs(restaurantsCol); // Get all documents
        const restaurantList = restaurantSnapshot.docs.map(doc => ({
          id: doc.id, // Get the document ID
          ...doc.data() // Get the rest of the document data
        }));
        setRestaurants(restaurantList); // Update state with fetched data
      } catch (error) {
        console.error("Error fetching restaurants: ", error);
        // Handle error appropriately, maybe set an error state
      } finally {
        setLoading(false); // Stop loading regardless of success or error
      }
    };

    fetchRestaurants();
  }, []); // Empty dependency array means this runs once on mount

  // Function to render each restaurant item (no changes needed here)
  const renderRestaurantItem = ({ item }) => (
    // Use Link to wrap the item for navigation. We pass the restaurant ID as a parameter.
    // The `href` corresponds to a file structure like app/restaurant/[id].js
    <Link href={`/restaurant/${item.id}`} asChild>
      <TouchableOpacity style={styles.restaurantItem}>
        <Image source={{ uri: item.imageUrl }} style={styles.restaurantImage} />
        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>{item.name}</Text>
          <Text style={styles.restaurantCuisine}>{item.cuisine}</Text>
          <Text style={styles.restaurantRating}>Rating: {item.rating} / 5</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );

  // Show loading indicator while fetching data
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading Restaurants...</Text>
      </View>
    );
  }

  return (
    // Use FlatList instead of just Text
    <View style={styles.container}>
       <Text style={styles.title}>Restaurants Near You</Text>
       <FlatList
         // Use the state variable 'restaurants' for data
         data={restaurants}
         renderItem={renderRestaurantItem}
         keyExtractor={item => item.id}
         style={styles.list}
       />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 10,
    backgroundColor: '#f8f8f8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  list: {
    width: '100%',
  },
  restaurantItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
        width: 0,
        height: 1,
    },
    shadowOpacity: 0.20,
    shadowRadius: 1.41,
    elevation: 2,
  },
  restaurantImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },
  restaurantInfo: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  restaurantCuisine: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  restaurantRating: {
    fontSize: 14,
    color: '#333',
    marginTop: 4,
  },
  // Add style for loading container
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});