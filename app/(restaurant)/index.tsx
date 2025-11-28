import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function RestaurantDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Restaurant Dashboard</Text>
      <Text>Welcome, Restaurant Owner!</Text>
      {/* Link to other restaurant management screens */}
      <Link href="/(restaurant)/manageItems" asChild>
        <Button title="Manage Menu Items" />
      </Link>
      {/* Add links to view orders, settings, etc. */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});