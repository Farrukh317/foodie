import React from 'react';
import { View, Text, StyleSheet, FlatList, Button, TouchableOpacity } from 'react-native';
import { useCart } from '../../src/store/CartContext';
import { Link, useRouter } from 'expo-router'; // Import useRouter

const CartScreen = () => {
  const { cartItems, updateQuantity, totalAmount, restaurantId, clearCart } = useCart();
  const router = useRouter(); // Hook for navigation

  const renderCartItem = ({ item: cartItem }) => (
    <View style={styles.cartItem}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{cartItem.item.name}</Text>
        <Text style={styles.itemPrice}>${cartItem.item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.quantityControl}>
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
        >
          <Text style={styles.quantityButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantityText}>{cartItem.quantity}</Text>
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.itemTotal}>
        ${(cartItem.item.price * cartItem.quantity).toFixed(2)}
      </Text>
    </View>
  );

  const handleConfirmOrder = () => {
      // Navigate to the confirmOrder screen (modal)
      router.push('/confirmOrder');
  };

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your cart is empty.</Text>
        <Link href="/" style={styles.browseButton}>
           <Text style={styles.browseButtonText}>Browse Restaurants</Text>
        </Link>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Optional: Display which restaurant the order is from */}
      {/* <Text style={styles.restaurantInfo}>Order from: Restaurant Name</Text> */}

      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={cartItem => cartItem.item.id}
        style={styles.list}
      />
      <View style={styles.summaryContainer}>
        <Text style={styles.totalText}>Total: ${totalAmount.toFixed(2)}</Text>
        <View style={styles.buttonContainer}>
           <Button title="Clear Cart" onPress={clearCart} color="red" />
           <Button title="Confirm Order" onPress={handleConfirmOrder} disabled={cartItems.length === 0} />
           {/* We don't need an explicit back button here as tab/stack navigation handles it */}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f8f8f8',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  browseButton: {
      backgroundColor: '#007bff',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 5,
  },
  browseButtonText: {
      color: '#fff',
      fontSize: 16,
  },
  list: {
    flex: 1, // Ensure list takes available space above summary
  },
  cartItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1.41,
    elevation: 2,
  },
  itemInfo: {
    flex: 2, // Takes more space
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: 14,
    color: '#666',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1.5, // Adjust flex as needed
  },
  quantityButton: {
    backgroundColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
    marginHorizontal: 8,
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantityText: {
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 20, // Ensure space for number
    textAlign: 'center',
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1, // Adjust flex as needed
    textAlign: 'right',
  },
  summaryContainer: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  totalText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 15,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Space out buttons
  },
  // restaurantInfo: { ... } // Style if needed
});

export default CartScreen;