import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RestaurantScreen = ({ route }) => {
  // const { restaurantId } = route.params; // Example of getting navigation params

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Restaurant Details</Text>
      {/* Restaurant info, menu items, etc. will go here */}
      {/* <Text>Displaying details for restaurant ID: {restaurantId}</Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default RestaurantScreen;