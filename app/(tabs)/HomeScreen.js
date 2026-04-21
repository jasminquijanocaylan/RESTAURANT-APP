import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  const handleReservation = () => {
    Alert.alert("Reservation Confirmed", "Your table at The Golden Fork has been booked!");
  };

  const handleContact = () => {
    Alert.alert("Contact Us", "Phone: (555) 123-4567\nEmail: hello@goldenfork.com");
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.restaurantName}>The Golden Fork</Text>
        <Text style={styles.tagline}>Fine Dining & Exquisite Tastes</Text>
      </View>

      {/* Search Bar (TextInput Requirement) */}
      <View style={styles.section}>
        <TextInput
          style={styles.input}
          placeholder="Search menu items..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Info Section */}
      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Opening Hours</Text>
        <Text style={styles.infoText}>Mon - Fri: 11:00 AM - 10:00 PM</Text>
        <Text style={styles.infoText}>Sat - Sun: 09:00 AM - 11:30 PM</Text>
      </View>

      {/* Featured Menu Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Dishes</Text>
        <View style={styles.menuItem}>
          <Text style={styles.foodName}>Truffle Risotto</Text>
          <Text style={styles.foodPrice}>$24.00</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.foodName}>Grilled Salmon</Text>
          <Text style={styles.foodPrice}>$28.00</Text>
        </View>
      </View>

      {/* Action Buttons (TouchableOpacity Requirement) */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleReservation}>
          <Text style={styles.buttonText}>Reserve a Table</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={handleContact}>
          <Text style={styles.secondaryButtonText}>Contact & Location</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDFCF0' },
  header: { padding: 40, backgroundColor: '#2C3E50', alignItems: 'center' },
  restaurantName: { fontSize: 32, fontWeight: 'bold', color: '#D4AF37' },
  tagline: { color: '#BDC3C7', marginTop: 5, fontStyle: 'italic' },
  section: { padding: 20 },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD',
    fontSize: 16,
  },
  infoSection: { padding: 20, backgroundColor: '#F4F4F4', marginHorizontal: 20, borderRadius: 10 },
  infoTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 5, color: '#333' },
  infoText: { color: '#666', lineHeight: 22 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  menuItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingVertical: 10, 
    borderBottomWidth: 1, 
    borderBottomColor: '#EEE' 
  },
  foodName: { fontSize: 18, color: '#444' },
  foodPrice: { fontSize: 18, fontWeight: '600', color: '#27AE60' },
  buttonContainer: { padding: 20, gap: 10 },
  primaryButton: { 
    backgroundColor: '#26a771', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center' 
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  secondaryButton: { 
    padding: 15, 
    alignItems: 'center' 
  },
  secondaryButtonText: { color: '#2C3E50', fontSize: 16, fontWeight: '600' },
});