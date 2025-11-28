import React, { useState, useEffect, useRef } from 'react';
// Comment out Platform import if only used for map check
import { View, StyleSheet, Text, Button, TextInput, Alert, ActivityIndicator /*, Platform*/ } from 'react-native';
// Comment out MapView and Marker imports
// import MapView, { Marker } from 'react-native-maps';
// Comment out Location import
// import * as Location from 'expo-location';
// Remove or comment out GooglePlacesAutocomplete related code as it won't work without Google API key
// import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
// const GOOGLE_PLACES_API_KEY = 'YOUR_GOOGLE_PLACES_API_KEY';

const ConfirmOrderScreen = () => {
  // Remove map-related state
  // const [location, setLocation] = useState(null);
  // const [region, setRegion] = useState(null);
  // const [marker, setMarker] = useState(null);
  // const [errorMsg, setErrorMsg] = useState(null);
  // const mapRef = useRef(null);

  // Add state for address fields
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState(''); // Optional

  // Remove useEffect related to fetching location
  // useEffect(() => {
  //   (async () => {
  //     let { status } = await Location.requestForegroundPermissionsAsync();
  //     if (status !== 'granted') {
  //       setErrorMsg('Permission to access location was denied');
  //       Alert.alert('Permission Denied', 'Please enable location services to use the map feature.');
  //       // Set a default region if permission denied
  //       setRegion({
  //         latitude: 37.78825,
  //         longitude: -122.4324,
  //         latitudeDelta: 0.0922,
  //         longitudeDelta: 0.0421,
  //       });
  //       setMarker({ latitude: 37.78825, longitude: -122.4324 }); // Default marker
  //       return;
  //     }
  
  //     try {
  //       let currentLocation = await Location.getCurrentPositionAsync({});
  //       const initialRegion = {
  //         latitude: currentLocation.coords.latitude,
  //         longitude: currentLocation.coords.longitude,
  //         latitudeDelta: 0.01, // Zoom level
  //         longitudeDelta: 0.01, // Zoom level
  //       };
  //       setLocation(currentLocation);
  //       setRegion(initialRegion);
  //       setMarker(initialRegion); // Set initial marker to current location
  //       // Fetch initial address (optional)
  //       // reverseGeocode(initialRegion.latitude, initialRegion.longitude);
  //     } catch (error) {
  //        console.error("Error getting location:", error);
  //        setErrorMsg('Could not fetch current location.');
  //        // Set a default region on error
  //        setRegion({ latitude: 37.78825, longitude: -122.4324, latitudeDelta: 0.0922, longitudeDelta: 0.0421 });
  //        setMarker({ latitude: 37.78825, longitude: -122.4324 });
  //     }
  //   })();
  // }, []);

  // Function to handle map press - update marker location
  const handleMapPress = (event) => {
    const coordinate = event.nativeEvent.coordinate;
    setMarker(coordinate);
    // Optional: Fetch address for the new coordinate
    // reverseGeocode(coordinate.latitude, coordinate.longitude);
  };

  // Function to get address from coordinates (requires Geocoding API)
  // const reverseGeocode = async (latitude, longitude) => {
  //   try {
  //     let result = await Location.reverseGeocodeAsync({ latitude, longitude });
  //     if (result.length > 0) {
  //       const firstResult = result[0];
  //       const formattedAddress = `${firstResult.name || ''} ${firstResult.street || ''}, ${firstResult.city || ''}, ${firstResult.postalCode || ''}`;
  //       setAddress(formattedAddress.trim());
  //     }
  //   } catch (e) {
  //     console.error("Reverse geocoding error:", e);
  //     setAddress('Could not fetch address');
  //   }
  // };

  // Function called when map region changes (e.g., user pans/zooms)
  const onRegionChangeComplete = (newRegion) => {
    setRegion(newRegion); // Keep track of the current view
  };

  const handlePlaceOrder = () => {
      // Validate address fields
      if (!streetAddress.trim() || !city.trim() || !postalCode.trim()) {
          Alert.alert("Missing Information", "Please fill in all required address fields (Street, City, Postal Code).");
          return;
      }

      const fullAddress = `${streetAddress}, ${city}, ${postalCode}${deliveryNotes ? ` (Notes: ${deliveryNotes})` : ''}`;

      Alert.alert(
          "Order Placed (Simulation)",
          `Your order will be delivered to: ${fullAddress}`,
          [{ text: "OK" }]
      );
      // Here you would:
      // 1. Clear the cart (useCart hook)
      // 2. Send order details (cartItems, address details, user info) to your backend/Firebase
      // 3. Navigate back or to an order success screen
      // clearCart();
      // router.goBack(); // Or navigate to success screen
  }

  // Remove web platform check as map is removed
  // if (Platform.OS === 'web') {
  //   return ( // Remove this entire block
  //     <View style={styles.container}>
  //       <Text style={styles.webWarningText}>
  //         Map view is not fully supported on the web platform in this app.
  //         Please use the native app (iOS/Android) to confirm the delivery location.
  //       </Text>
  //       {/* You could potentially add a simple text input for address on web as a fallback */}
  //     </View>
  //   );
  // } // End of removed block

  // --- Render Address Input Form ---
  // This is now the only return statement in the function body
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Enter Delivery Address</Text>

        <TextInput
            style={styles.input}
            placeholder="Street Address*"
            value={streetAddress}
            onChangeText={setStreetAddress}
            autoCapitalize="words"
        />
        <TextInput
            style={styles.input}
            placeholder="City*"
            value={city}
            onChangeText={setCity}
            autoCapitalize="words"
        />
        <TextInput
            style={styles.input}
            placeholder="Postal Code*"
            value={postalCode}
            onChangeText={setPostalCode}
            keyboardType="numeric" // Adjust if postal codes can have letters
        />
         <TextInput
            style={[styles.input, styles.notesInput]} // Style differently for multi-line
            placeholder="Delivery Notes (Optional - e.g., Apt #, Buzz Code)"
            value={deliveryNotes}
            onChangeText={setDeliveryNotes}
            multiline={true}
            numberOfLines={3}
        />

      <View style={styles.bottomContainer}>
          <Button title="Confirm Address & Place Order" onPress={handlePlaceOrder} />
      </View>
    </View>
  );
}; // <-- Ensure this closing brace is correct

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15, // Add padding to container
    backgroundColor: '#f8f8f8', // Example background color
  },
  title: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 20,
      textAlign: 'center',
  },
  input: {
      height: 45,
      borderColor: 'gray',
      borderWidth: 1,
      marginBottom: 15,
      paddingHorizontal: 10,
      borderRadius: 5,
      backgroundColor: '#fff',
      fontSize: 16,
  },
  notesInput: {
      height: 80, // Taller for multi-line
      textAlignVertical: 'top', // Align placeholder text to top
      paddingTop: 10, // Add padding top for multi-line
  },
  // Remove map style
  // map: { ... },
  loadingContainer: { // Keep if needed for other loading states
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
  },
  bottomContainer: {
      marginTop: 'auto', // Push button to the bottom
      paddingTop: 15, // Add some space above the button
      // backgroundColor: 'white', // Removed background to blend
      // borderTopWidth: 1, // Removed border
      // borderColor: '#ccc',
  },
  // Remove map-related text styles
  // infoText: { ... },
  // coordsText: { ... },
  // webWarningText: { ... }, // Remove if Platform check is removed
});

export default ConfirmOrderScreen;