import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function DailySalesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ alignItems: 'center' }}>
      {/* Header */}
      <Text style={styles.title}>Daily Sales 💗</Text>
      <Text style={styles.subtitle}>Check your sales today!</Text>

      {/* Main Card */}
      <View style={styles.mainCard}>
        <Text style={styles.mainCardText}>
          Tap the button below to see your daily sales summary!
        </Text>
      </View>

      {/* Decorative Cards */}
      <View style={styles.cardsContainer}>
        <View style={styles.decorCard}>
          <Text style={styles.decorTitle}>Revenue 💸</Text>
          <Text style={styles.decorText}>₱ 12,450</Text>
        </View>

        <View style={styles.decorCard}>
          <Text style={styles.decorTitle}>Orders 🛒</Text>
          <Text style={styles.decorText}>18 Orders</Text>
        </View>

        <View style={styles.decorCard}>
          <Text style={styles.decorTitle}>Customers 👥</Text>
          <Text style={styles.decorText}>10 New</Text>
        </View>
      </View>

      {/* Big Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>View Details</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c2185b',
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#ad1457',
    marginBottom: 25,
    textAlign: 'center',
  },
  mainCard: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 25,
    borderRadius: 20,
    marginBottom: 30,
    borderColor: '#f8bbd0',
    borderWidth: 1,
    shadowColor: '#c2185b',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  mainCardText: {
    fontSize: 16,
    color: '#880e4f',
    textAlign: 'center',
  },
  cardsContainer: {
    width: '100%',
    marginBottom: 30,
  },
  decorCard: {
    backgroundColor: '#f8bbd0',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#c2185b',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  decorTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#880e4f',
    marginBottom: 5,
  },
  decorText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#c2185b',
  },
  button: {
    backgroundColor: '#ec407a',
    paddingVertical: 16,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: '#c2185b',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 7,
    elevation: 5,
    alignSelf: 'center',
    marginBottom: 40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
