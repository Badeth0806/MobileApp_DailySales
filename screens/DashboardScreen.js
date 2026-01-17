import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      {/* Profile Section */}
      <View style={styles.profile}>
        <Image 
          source={{ uri: 'https://i.pravatar.cc/100' }} 
          style={styles.avatar} 
        />
        <Text style={styles.username}>Hi, Jeann Lace! 🌸</Text>
      </View>

      <Text style={styles.title}>Home Dashboard</Text>
      <Text style={styles.subtitle}>Welcome to your dashboard</Text>

      {/* Info Cards */}
      <View style={styles.cardsContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Messages</Text>
          <Text style={styles.cardText}>You have 5 new messages</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Tasks</Text>
          <Text style={styles.cardText}>3 tasks pending today</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Notifications</Text>
          <Text style={styles.cardText}>2 notifications waiting</Text>
        </View>
      </View>

      {/* Gradient Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    alignItems: 'center',
    padding: 20,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
    borderWidth: 2,
    borderColor: '#ec407a',
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#c2185b',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#c2185b',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#ad1457',
    marginBottom: 25,
  },
  cardsContainer: {
    width: '100%',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderColor: '#f8bbd0',
    borderWidth: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#880e4f',
    marginBottom: 5,
  },
  cardText: {
    fontSize: 14,
    color: '#880e4f',
  },
  button: {
    backgroundColor: '#ec407a',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 25,
    shadowColor: '#c2185b',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
